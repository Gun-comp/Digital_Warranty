<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGadgetStore } from '../stores/gadgetStore'

const route = useRoute()
const router = useRouter()
const gadgetStore = useGadgetStore()

onMounted(async () => {
  if (gadgetStore.gadgets.length === 0) {
    await gadgetStore.fetchGadgets()
  }
})

const gadget = computed(() => {
  return gadgetStore.enrichedGadgets.find(g => g.id === Number(route.params.id))
})
</script>

<template>
  <div class="detail-container" v-if="gadget">
    <button @click="router.push('/gadgets')">← กลับหน้ารวม</button>
    <h1>{{ gadget.name }}</h1>
    <p><strong>หมวดหมู่:</strong> {{ gadget.category }}</p>
    <p><strong>ราคาซื้อ:</strong> {{ Number(gadget.price).toLocaleString() }} บาท</p>
    <p><strong>วันที่ซื้อ:</strong> {{ gadget.purchase_date }} (ใช้งานมาแล้ว {{ gadget.daysUsed }} วัน)</p>
    <p><strong>ค่าเสื่อมเฉลี่ยปัจจุบัน:</strong> {{ gadget.costPerDay }} บาท / วัน</p>
    <p><strong>ระยะประกัน:</strong> {{ gadget.warranty_months }} เดือน (หมดอายุ {{ gadget.expiryDate }})</p>
    <p><strong>บันทึกการบำรุงรักษา:</strong> {{ gadget.maintenance_note || 'ไม่มีบันทึก' }}</p>

    <hr />
    <h3>จำลองความคุ้มค่าในอนาคต</h3>
    <ul>
      <li>หากใช้งานครบ 1 ปี (365 วัน) จะตกวันละ: <strong>{{ (gadget.price / 365).toFixed(2) }} บาท</strong></li>
      <li>หากใช้งานครบ 2 ปี (730 วัน) จะตกวันละ: <strong>{{ (gadget.price / 730).toFixed(2) }} บาท</strong></li>
      <li>หากใช้งานครบ 3 ปี (1,095 วัน) จะตกวันละ: <strong>{{ (gadget.price / 1095).toFixed(2) }} บาท</strong></li>
    </ul>

    <button @click="router.push(`/gadget/edit/${gadget.id}`)" class="edit-btn">แก้ไขข้อมูลนี้</button>
  </div>
</template>

<style scoped>
.detail-container { max-width: 600px; margin: 40px auto; padding: 24px; border: 1px solid #ddd; border-radius: 8px; }
.edit-btn { margin-top: 20px; padding: 10px 16px; }
</style>