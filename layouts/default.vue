<template>
  <div class="min-h-screen flex flex-col">
    <a href="#main" class="skip-link">Skip to content</a>
    <UIHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <footer class="bg-pine-deep text-mint/80 text-sm">
      <div class="container py-6 flex flex-col sm:flex-row gap-2 sm:justify-between">
        <span>© {{ year }} {{ profile.hero.name }}</span>
        <span>Built with Nuxt and Tailwind</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { profile } from "~/data/profile";

const year = new Date().getFullYear();
</script>

<style lang="scss" scoped>
.skip-link {
  @apply absolute left-4 -top-20 z-[60] bg-amber text-ink px-4 py-2 rounded-full font-semibold;

  &:focus {
    @apply top-4;
  }
}
</style>
