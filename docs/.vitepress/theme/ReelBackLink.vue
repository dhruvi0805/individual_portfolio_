<script setup lang="ts">
import { withBase } from 'vitepress'
</script>

<template>
  <a :href="withBase('/')" class="dm-return-to-reel" data-no-router>← Back to reel</a>
</template>

<style scoped>
.dm-return-to-reel {
  font-size: .9rem;
  font-weight: 650;
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
