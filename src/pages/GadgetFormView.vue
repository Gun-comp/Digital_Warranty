<template>
  <q-page class="q-pa-md q-pa-md-xl" style="max-width: 720px; margin: 0 auto;">
    <div class="row items-center q-mb-lg">
      <q-btn
        flat
        round
        dense
        icon="arrow_back"
        color="grey-8"
        class="q-mr-sm"
        @click="$router.back()"
      />
      <div>
        <div class="text-h5 text-weight-bold text-grey-9">
          {{ isEdit ? 'แก้ไขข้อมูลอุปกรณ์' : 'เพิ่มอุปกรณ์ใหม่' }}
        </div>
        <div class="text-caption text-grey-6">
          กรอกรายละเอียดสินค้าและระยะเวลารับประกันเพื่อติดตามสถานะ
        </div>
      </div>
    </div>

    <q-card flat bordered class="bg-white q-pa-md q-pa-sm-lg" style="border-radius: 16px;">
      <q-form @submit.prevent="handleSubmit" class="q-gutter-y-md">
        <div class="text-subtitle2 text-primary text-weight-bold row items-center">
          <q-icon name="devices" size="20px" class="q-mr-xs" />
          ข้อมูลทั่วไปของอุปกรณ์
        </div>

        <q-input
          v-model="form.name"
          label="ชื่ออุปกรณ์ *"
          placeholder="เช่น iPhone 15 Pro, MacBook Air M3"
          outlined
          dense
          :rules="[val => !!val || 'กรุณาระบุชื่ออุปกรณ์']"
        />

        <div class="row q-col-gutter-md">
          <div class="col-12 col-sm-6">
            <q-input
              v-model="form.brand"
              label="ยี่ห้อ / แบรนด์"
              placeholder="เช่น Apple, Sony, Dyson"
              outlined
              dense
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-select
              v-model="form.category"
              :options="categoryOptions"
              label="หมวดหมู่"
              outlined
              dense
              emit-value
              map-options
            />
          </div>
        </div>

        <q-input
          v-model="form.serial_number"
          label="Serial Number (S/N)"
          placeholder="ระบุหมายเลขเครื่องสำหรับใช้เคลมประกัน"
          outlined
          dense
        >
          <template v-slot:prepend>
            <q-icon name="qr_code" />
          </template>
        </q-input>

        <q-separator class="q-my-md" />

        <div class="text-subtitle2 text-primary text-weight-bold row items-center">
          <q-icon name="verified_user" size="20px" class="q-mr-xs" />
          ราคาและการรับประกัน
        </div>

        <q-input
          v-model.number="form.purchase_price"
          type="number"
          label="ราคาซื้อ (บาท) *"
          placeholder="0"
          outlined
          dense
          min="0"
          step="any"
          :rules="[val => val !== null && val !== '' || 'กรุณาระบุราคาซื้อ']"
        >
          <template v-slot:prepend>
            <q-icon name="payments" />
          </template>
        </q-input>

        <div class="row q-col-gutter-md">
          <div class="col-12 col-sm-6">
            <q-input
              v-model="form.purchase_date"
              type="date"
              label="วันที่ซื้อ *"
              outlined
              dense
              stack-label
              :rules="[val => !!val || 'กรุณาระบุวันที่ซื้อ']"
            />
          </div>
          <div class="col-12 col-sm-6">
            <q-input
              v-model="form.warranty_expiry_date"
              type="date"
              label="วันหมดประกัน *"
              outlined
              dense
              stack-label
              :rules="[val => !!val || 'กรุณาระบุวันหมดประกัน']"
            />
          </div>
        </div>

        <div class="row items-center q-gutter-xs">
          <span class="text-caption text-grey-6 q-mr-xs">ตั้งวันหมดประกันด่วน:</span>
          <q-btn size="xs" outline rounded color="primary" label="+1 ปี" @click="setWarrantyYears(1)" />
          <q-btn size="xs" outline rounded color="primary" label="+2 ปี" @click="setWarrantyYears(2)" />
          <q-btn size="xs" outline rounded color="primary" label="+3 ปี" @click="setWarrantyYears(3)" />
        </div>

        <q-input
          v-model="form.notes"
          type="textarea"
          label="บันทึกเพิ่มเติม / ร้านค้าที่ซื้อ"
          placeholder="เช่น ซื้อจาก Apple Store, เก็บใบเสร็จไว้ใน Google Drive"
          outlined
          dense
          rows="3"
        />

        <div class="row justify-end q-gutter-sm q-pt-md">
          <q-btn
            flat
            rounded
            label="ยกเลิก"
            color="grey-7"
            @click="$router.back()"
          />
          <q-btn
            type="submit"
            rounded
            unelevated
            color="primary"
            icon="save"
            :label="isEdit ? 'บันทึกการแก้ไข' : 'บันทึกอุปกรณ์'"
            :loading="loading"
          />
        </div>
      </q-form>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGadgetStore } from '@/stores/gadgetStore'
import { useQuasar } from 'quasar'

const route = useRoute()
const router = useRouter()
const gadgetStore = useGadgetStore()
const $q = useQuasar()

const isEdit = computed(() => Boolean(route.params.id))
const loading = ref(false)

const categoryOptions = [
  'สมาร์ทโฟน / แท็บเล็ต',
  'คอมพิวเตอร์ / โน้ตบุ๊ก',
  'เครื่องใช้ไฟฟ้า',
  'อุปกรณ์เสริม / แกดเจ็ต',
  'กล้อง / เครื่องเสียง',
  'อื่นๆ'
]

const todayStr = new Date().toISOString().split('T')[0]
const nextYearStr = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0]

const form = ref({
  name: '',
  brand: '',
  category: 'สมาร์ทโฟน / แท็บเล็ต',
  serial_number: '',
  purchase_price: null,
  purchase_date: todayStr,
  warranty_expiry_date: nextYearStr,
  notes: ''
})

onMounted(async () => {
  if (isEdit.value) {
    if (gadgetStore.gadgets.length === 0) {
      await gadgetStore.fetchGadgets()
    }
    const existing = gadgetStore.gadgets.find(g => String(g.id) === String(route.params.id))
    if (existing) {
      form.value = {
        name: existing.name || '',
        brand: existing.brand || '',
        category: existing.category || 'สมาร์ทโฟน / แท็บเล็ต',
        serial_number: existing.serial_number || '',
        purchase_price: existing.purchase_price ?? null,
        purchase_date: existing.purchase_date || todayStr,
        warranty_expiry_date: existing.warranty_expiry_date || nextYearStr,
        notes: existing.notes || ''
      }
    }
  }
})

const setWarrantyYears = (years) => {
  const baseDate = form.value.purchase_date ? new Date(form.value.purchase_date) : new Date()
  baseDate.setFullYear(baseDate.getFullYear() + years)
  form.value.warranty_expiry_date = baseDate.toISOString().split('T')[0]
}

const handleSubmit = async () => {
  loading.value = true
  try {
    if (isEdit.value) {
      await gadgetStore.updateGadget(route.params.id, form.value)
      $q.notify({ type: 'positive', message: 'อัปเดตข้อมูลอุปกรณ์เรียบร้อยแล้ว' })
    } else {
      await gadgetStore.addGadget(form.value)
      $q.notify({ type: 'positive', message: 'เพิ่มอุปกรณ์ใหม่เรียบร้อยแล้ว' })
    }
    router.push('/gadgets')
  } catch (err) {
    $q.notify({ type: 'negative', message: err.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' })
  } finally {
    loading.value = false
  }
}
</script>