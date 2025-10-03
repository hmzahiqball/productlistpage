<script setup>
import 'vfonts/Lato.css'
import 'vfonts/FiraCode.css'
import { NConfigProvider } from 'naive-ui'

// warna custom global
const themeOverrides = {
  common: {
    primaryColor: '#1B149CFF',
    primaryColorHover: '#3437DBFF',
    primaryColorPressed: '#4338ca',
    primaryColorSuppl: '#818cf8'
  }
}
</script>

<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <router-view />
  </n-config-provider>
</template>