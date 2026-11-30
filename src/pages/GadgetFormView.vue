<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGadgetStore } from '../stores/gadgetStore'

const route = useRoute()
const router = useRouter()
const gadgetStore = useGadgetStore()

const isEdit = computed(() => !!route.params.id)
const form = ref({
  name: '',
  category: 'Smartphone',
  price: 0,
  purchase_date: new Date().toISOString().split('T')[0],
  warranty_months: 12,
  maintenance_note: ''
})

onMounted(async () => {
  if (isEdit.value) {
    if (gadgetStore.gadgets.length === 0) {
      await gadgetStore.fetchGadgets()
    }
    const existing = gadgetStore.gadgets.find(g => g.id === Number(route.params.id))
    if (existing) {
      form.value = {
        name: existing.name,
        category: existing.category,
        price: existing.price,
        purchase_date: existing.purchase_date,
        warranty_months: existing.warranty_months,
        maintenance_note: existing.maintenance_note || ''
      }
    }
  }
})

const handleSubmit = async () => {
  if (isEdit.value) {
    await gadgetStore.updateGadget(route.params.id, form.value)
  } else {
    await gadgetStore.addGadget(form.value)
  }
  router.push('/gadgets')
}
</script>

<template>
  <div class="form-container">
    <h2>{{ isEdit ? 'แก้ไขข้อมูลอุปกรณ์' : 'เพิ่มอุปกรณ์ใหม่' }}</h2>
    <form @submit.prevent="handleSubmit">
      <label>ชื่ออุปกรณ์</label>
      <input v-model="form.name" type="text" required />

      <label>หมวดหมู่</label>
      <select v-model="form.category">
        <option value="Smartphone">Smartphone</option>
        <option value="Laptop">Laptop</option>
        <option value="Audio">Audio</option>
        <option value="Home Appliance">Home Appliance</option>
        <option value="Other">Other</option>
      </select>

      <label>ราคาซื้อ (บาท)</label>
      <input v-model.number="form.price" type="number" min="0" required />

      <label>วันที่ซื้อ</label>
      <input v-model="form.purchase_date" type="date" required />

      <label>ระยะเวลารับประกัน (เดือน)</label>
      <input v-model.number="form.warranty_months" type="number" min="0" required />

      <label>รอบการบำรุงรักษา / หมายเหตุ</label>
      <textarea v-model="form.maintenance_note" rows="3"></textarea>

      <div class="btn-group">
        <button type="submit">บันทึกข้อมูล</button>
        <button type="button" @click="router.push('/gadgets')">ยกเลิก</button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form-container { max-width: 500px; margin: 40px auto; padding: 24px; border: 1px solid #ddd; border-radius: 8px; }
form { display: flex; flex-direction: column; gap: 12px; }
input, select, textarea, button { padding: 8px; font-size: 16px; }
.btn-group { display: flex; gap: 10px; margin-top: 12px; }
</style>