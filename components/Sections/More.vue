<template>
  <section id="more" class="section bg-surface">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Beyond the code</h2>
        <p class="section-intro">How I lead, and how I keep getting better.</p>
      </div>

      <div class="grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 class="font-display text-2xl font-medium text-ink pb-4 mb-6 border-b border-mist">
            Leadership &amp; ownership
          </h3>
          <div class="space-y-4">
            <p v-for="item in profile.leadership" :key="item.lead" class="story">
              <strong>{{ item.lead }}</strong> {{ item.detail }}
            </p>
          </div>
        </div>

        <div>
          <h3 class="font-display text-2xl font-medium text-ink pb-4 mb-6 border-b border-mist">
            Always learning
          </h3>
          <div class="space-y-4">
            <p v-for="item in profile.growth" :key="item.lead" class="story">
              <strong>{{ item.lead }}</strong> {{ item.detail }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from "~/data/profile";
</script>
