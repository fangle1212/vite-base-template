<script setup lang="ts" name="change-theme">
import { ref } from "vue";

const isDark = ref(false);

function toggleTheme() {
  isDark.value = !isDark.value;
  document.documentElement.setAttribute(
    "data-theme",
    isDark.value ? "dark" : "",
  );
}
</script>

<template>
  <button @click="toggleTheme">切换主题</button>
</template>

<style scoped></style>
