import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'

export const useGadgetStore = defineStore('gadget', {
  state: () => ({
    gadgets: [],
    loading: false,
  }),

  getters: {
    totalAssetValue: (state) => {
      return state.gadgets.reduce((sum, item) => sum + Number(item.price), 0)
    },
    enrichedGadgets: (state) => {
      const today = new Date()
      return state.gadgets.map((item) => {
        const purchaseDate = new Date(item.purchase_date)
        const daysUsed = Math.max(1, Math.floor((today - purchaseDate) / (1000 * 60 * 60 * 24)))
        const costPerDay = (Number(item.price) / daysUsed).toFixed(2)

        const expiryDate = new Date(purchaseDate)
        expiryDate.setMonth(expiryDate.getMonth() + Number(item.warranty_months))
        const daysLeft = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24))

        return {
          ...item,
          daysUsed,
          costPerDay,
          expiryDate: expiryDate.toISOString().split('T')[0],
          daysLeft,
          isExpiringSoon: daysLeft > 0 && daysLeft <= 30,
          isExpired: daysLeft <= 0
        }
      })
    }
  },

  actions: {
    async fetchGadgets() {
      this.loading = true
      const { data, error } = await supabase
        .from('gadgets')
        .select('*')
        .order('purchase_date', { ascending: false })
      if (!error) this.gadgets = data
      this.loading = false
    },

    async addGadget(gadgetData) {
      const { data, error } = await supabase
        .from('gadgets')
        .insert([gadgetData])
        .select()
      if (!error && data) this.gadgets.unshift(data[0])
      return { error }
    },

    async updateGadget(id, updatedData) {
      const { data, error } = await supabase
        .from('gadgets')
        .update(updatedData)
        .eq('id', id)
        .select()
      if (!error && data) {
        const index = this.gadgets.findIndex((g) => g.id === Number(id))
        if (index !== -1) this.gadgets[index] = data[0]
      }
      return { error }
    },

    async deleteGadget(id) {
      const { error } = await supabase
        .from('gadgets')
        .delete()
        .eq('id', id)
      if (!error) {
        this.gadgets = this.gadgets.filter((g) => g.id !== id)
      }
    }
  }
})