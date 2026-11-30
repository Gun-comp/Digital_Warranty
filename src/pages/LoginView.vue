<template>
  <div class="fullscreen bg-grey-2 flex flex-center q-pa-md">
    <q-card class="q-pa-lg shadow-4" style="width: 100%; max-width: 400px; border-radius: 16px;">
      <q-card-section class="text-center">
        <q-avatar size="64px" color="primary" text-color="white" icon="verified_user" class="q-mb-md" />
        <div class="text-h5 text-weight-bold text-grey-9">Digital Warranty</div>
        <div class="text-caption text-grey-6">ระบบจัดการการรับประกันและอายุการใช้งานอุปกรณ์</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="handleSubmit" class="q-gutter-md">
          <q-input
            v-model="email"
            type="email"
            label="อีเมล"
            outlined
            dense
            required
          >
            <template v-slot:prepend>
              <q-icon name="email" />
            </template>
          </q-input>

          <q-input
            v-model="password"
            type="password"
            label="รหัสผ่าน"
            outlined
            dense
            required
          >
            <template v-slot:prepend>
              <q-icon name="lock" />
            </template>
          </q-input>

          <q-banner v-if="errorMsg" dense rounded class="bg-red-1 text-negative text-caption">
            {{ errorMsg }}
          </q-banner>

          <q-btn
            type="submit"
            color="primary"
            class="full-width text-weight-bold"
            size="md"
            :label="isRegister ? 'สมัครสมาชิก' : 'เข้าสู่ระบบ'"
            :loading="loading"
            unelevated
            rounded
          />
        </q-form>
      </q-card-section>

      <q-card-section class="text-center q-pt-none">
        <q-btn
          flat
          dense
          no-caps
          color="primary"
          :label="isRegister ? 'มีบัญชีอยู่แล้ว? เข้าสู่ระบบ' : 'ยังไม่มีบัญชี? สมัครสมาชิกใหม่'"
          @click="isRegister = !isRegister"
        />
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useQuasar } from 'quasar'

const router = useRouter()
const authStore = useAuthStore()
const $q = useQuasar()

const email = ref('')
const password = ref('')
const isRegister = ref(false)
const loading = ref(false)
const errorMsg = ref('')

const handleSubmit = async () => {
  loading.value = true
  errorMsg.value = ''
  try {
    if (isRegister.value) {
      await authStore.signUp(email.value, password.value)
      $q.notify({ type: 'positive', message: 'สมัครสมาชิกสำเร็จ กรุณาเข้าสู่ระบบ' })
      isRegister.value = false
    } else {
      await authStore.signIn(email.value, password.value)
      router.push('/gadgets')
    }
  } catch (err) {
    errorMsg.value = err.message
  } finally {
    loading.value = false
  }
}
</script>