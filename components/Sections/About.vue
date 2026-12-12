<template>
  <section id="about" class="section">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">About</h2>
      </div>

      <div class="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
        <!-- Companies sit beside the story on wide screens -->
        <div class="order-2 lg:order-1">
          <h3 class="sub-title">Where I've worked</h3>
          <ul class="space-y-1">
            <li v-for="company in profile.about.companies" :key="company.name">
              <a :href="company.href" target="_blank" rel="noopener" class="company">
                <img
                  v-if="company.image"
                  :src="company.image"
                  :alt="''"
                  class="w-10 h-10 rounded-full object-cover bg-surface border border-mist"
                  draggable="false"
                />
                <span
                  v-else
                  class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold bg-pine text-paper"
                  aria-hidden="true"
                >
                  {{ company.initials }}
                </span>
                <span class="font-medium text-ink">{{ company.name }}</span>
              </a>
            </li>
          </ul>
        </div>

        <p class="order-1 lg:order-2 text-xl md:text-2xl leading-relaxed text-ink max-w-[38rem]">
          {{ profile.about.blurb }}
        </p>
      </div>

      <!-- What I do -->
      <div class="mt-20">
        <h3 class="sub-title">What I do</h3>
        <div class="grid gap-5 md:grid-cols-2">
          <div v-for="service in profile.about.doing" :key="service.title" class="service">
            <h4 class="font-display text-xl font-medium text-ink mb-2">
              {{ service.title }}
            </h4>
            <p class="text-slate max-w-md">{{ service.text }}</p>
          </div>
        </div>
      </div>

      <!-- How I work -->
      <div class="mt-20">
        <h3 class="sub-title">How I work</h3>
        <ul class="grid gap-x-12 gap-y-4 md:grid-cols-2">
          <li v-for="item in profile.about.responsibilities" :key="item" class="flex gap-3 text-ink">
            <svg class="mt-1 h-5 w-5 flex-shrink-0 text-pine" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 10.5l4 4 8-9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from "~/data/profile";
</script>

<style lang="scss" scoped>
.sub-title {
  @apply font-display text-lg font-semibold text-slate mb-6;
}

.company {
  @apply flex items-center gap-4 py-2 -mx-2 px-2 rounded-xl transition-colors;

  &:hover {
    @apply bg-surface;
  }
}

// Soft tinted panel instead of a hard black rule
.service {
  @apply p-6 rounded-2xl bg-surface;
  border: 1px solid #e6ece8;
  box-shadow: 0 1px 2px rgb(15 58 51 / 0.04), 0 8px 24px -12px rgb(15 58 51 / 0.12);
}
</style>
