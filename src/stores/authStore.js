import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
  }),

  actions: {
    async fetchUser() {
      const { data: { session } } = await supabase.auth.getSession()
      this.user = session?.user || null
    },

    async signUp(email, password) {
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (!error) this.user = data.user
      return { error }
    },

    async signIn(email, password) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (!error) this.user = data.user
      return { error }
    },

    async signOut() {
      await supabase.auth.signOut()
      this.user = null
    }
  }
})