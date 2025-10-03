<script setup>
import { ref, computed, h } from 'vue'
import {
  NButton, NInput, NSelect, NDataTable, NEmpty,
  NPagination, NTabs, NTabPane, NSwitch, NIcon
} from 'naive-ui'
import { MdSearch } from '@vicons/ionicons4'

const searchQuery = ref('')
const pageSize = ref(5)
const currentPage = ref(1)
const activeTab = ref('all')

const data = ref([])

const pageSizeOptions = [
  { label: '5', value: 5 },
  { label: '10', value: 10 },
  { label: '25', value: 25 }
]

function formatDateTime(date) {
  const d = new Date(date)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')

  return `${day}/${month}/${year} ${hours}:${minutes}`
}

function createColumns() {
  return [
    { type: "selection" },
    {
      title: "Nama Barang",
      key: "name",
      render(row) {
        return h(
          "div",
          { class: "flex items-center gap-3" },
          [
            // Foto
            h("div", { class: "w-10 h-10 rounded bg-gray-200 flex items-center justify-center" }, [
              h("svg", { class: "w-5 h-5 text-gray-400", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor" }, [
                  h("path", { "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "2", d: "M4 16l4.586-4.586a2 2 0 012.828 0L15 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-1-5a1 1 0 11-2 0 1 1 0 012 0z" })
              ])
            ]),
            // Nama + Subtitle
            h("div", { class: "flex flex-col" }, [
              h("div", { class: "flex items-center gap-2" }, [
                // Nama
                h("span", { class: "font-medium text-blue-800" }, row.name),
                // Badge (hanya kalau ada)
                row.badge
                  ? h(
                      "span",
                      {
                        class:
                          "bg-amber-100 text-amber-700 text-xs px-2 py-0.5 rounded-full"
                      },
                      row.badge
                    )
                  : null
              ]),
              // Subtitle (misalnya kategori kecil)
              h("span", { class: "text-xs text-gray-500" }, row.subtitle)
            ])
          ]
        )
      }
    },
    { title: "Harga", key: "harga" },
    { title: "Kategori", key: "kategori" },
    { title: "Tanggal Diperbaharui", key: "tanggal" },
    {
      title: "Tindakan",
      key: "active",
      render(row) {
        return h(NSwitch, {
          value: row.active,
          'onUpdate:value': (val) => {
            row.active = val
          }
        })
      }
    }
  ]
}


const columns = createColumns()

function randomIntInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// dummy data pake random
const subtitleOptions = ["Tea", "Special Edition", "Signature"]
const badgeOptions = [null, "3 Varian", "3 Add On"]

data.value = Array.from({ length: 20 }).map((_, index) => ({
  name: `Barang ${index + 1}`,
  subtitle: subtitleOptions[Math.floor(Math.random() * subtitleOptions.length)],
  badge: badgeOptions[Math.floor(Math.random() * badgeOptions.length)],
  // Ganti `image: https://placehold.co/400x400.png` dengan placeholder agar tidak error
  image: ``,
  harga: `Rp ${randomIntInterval(1000, 100000)}`,
  kategori: ['Makanan', 'Minuman', 'Dessert'][Math.floor(Math.random() * 3)],
  tanggal: formatDateTime(
    new Date(
      2025,
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28),
      Math.floor(Math.random() * 24),
      Math.floor(Math.random() * 60)
    )
  ),
  active: Math.random() > 0.5
}))

const paginatedData = computed(() => {
  // Tambahkan filtering berdasarkan activeTab di sini jika diperlukan.
  // Untuk contoh ini, kita hanya menggunakan data mentah, dan fokus pada seleksi.
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return data.value.slice(start, end)
})

const pageCount = computed(() => {
  return Math.ceil(data.value.length / pageSize.value)
})

const checkedRowKeysRef = ref([])

function rowKey(row) {
  return row.name
}

function handleCheck(rowKeys) {
  checkedRowKeysRef.value = rowKeys
}

// ✅ cek apakah ada data yg diselect
const hasSelection = computed(() => checkedRowKeysRef.value.length > 0)

// TODO: Tambahkan fungsi untuk Nonaktifkan/Aktifkan (opsional)
function handleDeactivate() {
  console.log(`Nonaktifkan produk: ${checkedRowKeysRef.value.join(', ')}`)
  // Di sini Anda akan memanggil API untuk menonaktifkan produk yang dipilih
}

function handleActivate() {
  console.log(`Aktifkan produk: ${checkedRowKeysRef.value.join(', ')}`)
  // Di sini Anda akan memanggil API untuk mengaktifkan produk yang dipilih
}
</script>

<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <div class="flex justify-end items-center mb-4">
      <n-button type="primary" @click="$router.push('/products/add')">
        + Tambah Barang
      </n-button>
    </div>

    <div class="bg-white rounded-lg shadow p-4">
      <div class="flex justify-between items-center">

        <div v-if="hasSelection" class="flex items-center gap-4 text-sm font-medium">
          <span class="text-gray-600">
            {{ checkedRowKeysRef.length }} Produk dipilih
          </span>

          <n-button 
            text 
            type="info" 
            size="medium"
            @click="handleDeactivate"
          >
            Nonaktifkan
          </n-button>

          <n-button 
            text 
            type="info" 
            size="medium"
            @click="handleActivate"
          >
            Aktifkan
          </n-button>
        </div>

        <n-tabs v-else v-model:value="activeTab" type="segment" class="!max-w-100">
          <n-tab-pane name="all" tab="Semua Barang" />
          <n-tab-pane name="active" tab="Aktif" />
          <n-tab-pane name="inactive" tab="Nonaktif" />
        </n-tabs>
        <div class="flex items-center gap-2">
          <div class="flex items-center gap-1.5 mr-2">
            <span class="text-gray-600 text-sm">Tampilkan</span>
            <n-select
              v-model:value="pageSize"
              :options="pageSizeOptions"
              class="!w-20"
              :show-arrow="true"
              placeholder=""
              :consistent-menu-width="false"
            />
          </div>

          <div class="flex items-center">
            <n-input
              v-model:value="searchQuery"
              placeholder="Cari Barang"
              class="!w-64"
              clearable
            >
              <template #prefix>
                <n-icon :component="MdSearch" size="20" :depth="1" color="#1B149CFF" />
              </template>
            </n-input>
          </div>
        </div>
      </div>

      <n-data-table
        :columns="columns"
        :data="paginatedData"
        :pagination="false"
        :row-key="rowKey"
        @update:checked-row-keys="handleCheck"
      >
        <template #empty>
          <div class="py-20">
            <n-empty description="Barang masih kosong">
              <template #extra>
                <p class="text-gray-500 text-sm">Tambah barang untuk mulai berjualan</p>
              </template>
            </n-empty>
          </div>
        </template>
      </n-data-table>

      <div class="flex justify-end mt-4">
        <n-pagination
          v-model:page="currentPage"
          :page-size="pageSize"
          :page-count="pageCount"
        />
      </div>
    </div>
  </div>
</template>