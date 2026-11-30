<template>
  <q-layout view="lHh Lpr lFf" class="bg-grey-2">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar class="q-px-lg">
        <q-icon name="verified_user" size="28px" class="q-mr-sm" />
        <q-toolbar-title class="text-weight-bold cursor-pointer" @click="$router.push('/gadgets')">
          Digital Warranty
        </q-toolbar-title>
        <q-btn
          flat
          round
          dense
          icon="logout"
          label="ออกจากระบบ"
          @click="handleLogout"
        />
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = async () => {
  await authStore.signOut()
  router.push('/login')
}
</script>