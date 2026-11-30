<template>
  <q-page class="q-pa-md q-pa-md-xl" style="max-width: 1100px; margin: 0 auto;">
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <div class="text-h5 text-weight-bold text-grey-9">อุปกรณ์ของฉัน</div>
        <div class="text-caption text-grey-6">ติดตามวันหมดประกันและความคุ้มค่าต่อวัน</div>
      </div>
      <q-btn
        color="primary"
        icon="add"
        label="เพิ่มอุปกรณ์"
        rounded
        unelevated
        @click="$router.push('/gadget/new')"
      />
    </div>

    <div class="row q-col-gutter-md q-mb-lg">
      <div class="col-12 col-sm-6">
        <q-card flat bordered class="bg-white" style="border-radius: 12px;">
          <q-card-section class="row items-center">
            <q-avatar color="blue-1" text-color="primary" icon="devices" size="48px" class="q-mr-md" />
            <div>
              <div class="text-caption text-grey-6">จำนวนอุปกรณ์ทั้งหมด</div>
              <div class="text-h5 text-weight-bold">{{ gadgetStore.gadgets.length }} รายการ</div>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-12 col-sm-6">
        <q-card flat bordered class="bg-white" style="border-radius: 12px;">
          <q-card-section class="row items-center">
            <q-avatar color="green-1" text-color="positive" icon="payments" size="48px" class="q-mr-md" />
            <div>
              <div class="text-caption text-grey-6">มูลค่าทรัพย์สินรวม</div>
              <div class="text-h5 text-weight-bold">฿{{ totalAssetValue.toLocaleString() }}</div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <div v-if="gadgetStore.loading" class="flex flex-center q-pa-xl">
      <q-spinner-dots color="primary" size="40px" />
    </div>

    <div v-else-if="gadgetStore.gadgets.length === 0" class="text-center q-pa-xl bg-white" style="border-radius: 12px;">
      <q-icon name="inventory_2" size="64px" color="grey-4" />
      <div class="text-h6 text-grey-7 q-mt-md">ยังไม่มีรายการอุปกรณ์</div>
      <div class="text-caption text-grey-5 q-mb-md">เริ่มต้นบันทึกอุปกรณ์ชิ้นแรกของคุณเพื่อติดตามการรับประกัน</div>
      <q-btn color="primary" label="เพิ่มอุปกรณ์เลย" outline rounded @click="$router.push('/gadget/new')" />
    </div>

    <div v-else class="row q-col-gutter-md">
      <div v-for="item in gadgetStore.gadgets" :key="item.id" class="col-12 col-sm-6 col-md-4">
        <q-card
          flat
          bordered
          class="bg-white cursor-pointer hover-card full-height column justify-between"
          style="border-radius: 12px;"
          @click="$router.push(`/gadget/${item.id}`)"
        >
          <q-card-section>
            <div class="row items-center justify-between q-mb-xs">
              <q-badge outline color="grey-7" :label="item.category || 'ทั่วไป'" />
              <q-badge
                :color="getWarrantyStatus(item.warranty_expiry_date).color"
                :label="getWarrantyStatus(item.warranty_expiry_date).label"
              />
            </div>
            <div class="text-h6 text-weight-bold text-grey-9 ellipsis q-mt-xs">{{ item.name }}</div>
            <div class="text-caption text-grey-6">{{ item.brand || 'ไม่ระบุแบรนด์' }}</div>
          </q-card-section>

          <q-card-section class="q-pt-none">
            <div class="row justify-between text-caption text-grey-7 q-mb-xs">
              <span>หมดประกัน: {{ formatDate(item.warranty_expiry_date) }}</span>
              <span class="text-weight-medium">{{ getRemainingDays(item.warranty_expiry_date) }}</span>
            </div>
            <q-linear-progress
              :value="getWarrantyProgress(item.purchase_date, item.warranty_expiry_date)"
              :color="getWarrantyStatus(item.warranty_expiry_date).color"
              rounded
              size="6px"
            />
          </q-card-section>

          <q-separator />

          <q-card-section class="row justify-between items-center q-py-sm bg-grey-1">
            <div>
              <div class="text-caption text-grey-6" style="font-size: 11px;">ราคาซื้อ</div>
              <div class="text-subtitle2 text-weight-bold">฿{{ Number(item.purchase_price || 0).toLocaleString() }}</div>
            </div>
            <div class="text-right">
              <div class="text-caption text-grey-6" style="font-size: 11px;">ความคุ้มค่าเฉลี่ย</div>
              <div class="text-subtitle2 text-primary text-weight-bold">
                ฿{{ calculateCostPerDay(item.purchase_price, item.purchase_date) }} / วัน
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useGadgetStore } from '@/stores/gadgetStore'

const gadgetStore = useGadgetStore()

onMounted(() => {
  gadgetStore.fetchGadgets()
})

const totalAssetValue = computed(() => {
  return gadgetStore.gadgets.reduce((sum, item) => sum + Number(item.purchase_price || 0), 0)
})

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' })
}

const getRemainingDays = (expiryStr) => {
  if (!expiryStr) return ''
  const diff = Math.ceil((new Date(expiryStr) - new Date()) / (1000 * 60 * 60 * 24))
  if (diff < 0) return `เกินมา ${Math.abs(diff)} วัน`
  return `เหลือ ${diff} วัน`
}

const getWarrantyStatus = (expiryStr) => {
  if (!expiryStr) return { label: 'ไม่มีข้อมูล', color: 'grey' }
  const diff = Math.ceil((new Date(expiryStr) - new Date()) / (1000 * 60 * 60 * 24))
  if (diff < 0) return { label: 'หมดประกัน', color: 'negative' }
  if (diff <= 30) return { label: 'ใกล้หมดประกัน', color: 'warning' }
  return { label: 'อยู่ในประกัน', color: 'positive' }
}

const getWarrantyProgress = (startStr, endStr) => {
  if (!startStr || !endStr) return 0
  const start = new Date(startStr).getTime()
  const end = new Date(endStr).getTime()
  const now = Date.now()
  if (now >= end) return 0
  if (now <= start) return 1
  return Math.max(0, Math.min(1, (end - now) / (end - start)))
}

const calculateCostPerDay = (price, purchaseDate) => {
  if (!price || !purchaseDate) return '0.00'
  const days = Math.max(1, Math.ceil((Date.now() - new Date(purchaseDate).getTime()) / (1000 * 60 * 60 * 24)))
  return (Number(price) / days).toFixed(2)
}
</script>

<style scoped>
.hover-card {
  transition: transform 0.2s, box-shadow 0.2s;
}
.hover-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}
</style>