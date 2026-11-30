import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'

export const useGadgetStore = defineStore('gadget', () => {
  const gadgets = ref([])
  const loading = ref(false)

  const fetchGadgets = async () => {
    loading.value = true
    try {
      const { data, error } = await supabase
        .from('gadgets')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      gadgets.value = data || []
    } catch (err) {
      console.error('Fetch error:', err.message)
    } finally {
      loading.value = false
    }
  }

  const addGadget = async (gadgetData) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) throw new Error('กรุณาเข้าสู่ระบบก่อนเพิ่มข้อมูล')

    const payload = {
      ...gadgetData,
      user_id: user.id
    }

    const { data, error } = await supabase
      .from('gadgets')
      .insert([payload])
      .select()

    if (error) throw error
    if (data && data.length > 0) {
      gadgets.value.unshift(data[0])
    } else {
      await fetchGadgets()
    }
  }

  const updateGadget = async (id, gadgetData) => {
    const { data, error } = await supabase
      .from('gadgets')
      .update(gadgetData)
      .eq('id', id)
      .select()

    if (error) throw error
    if (data && data.length > 0) {
      const index = gadgets.value.findIndex(item => String(item.id) === String(id))
      if (index !== -1) {
        gadgets.value[index] = data[0]
      }
    } else {
      await fetchGadgets()
    }
  }

  const deleteGadget = async (id) => {
    const { error } = await supabase
      .from('gadgets')
      .delete()
      .eq('id', id)

    if (error) throw error
    gadgets.value = gadgets.value.filter(item => String(item.id) !== String(id))
  }

  return {
    gadgets,
    loading,
    fetchGadgets,
    addGadget,
    updateGadget,
    deleteGadget
  }
})