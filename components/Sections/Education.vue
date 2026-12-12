<template>
  <section id="education" class="section">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Education</h2>
      </div>

      <div class="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div v-for="edu in profile.education" :key="edu.degree">
          <p class="font-display text-lg font-semibold text-slate">{{ edu.start }} – {{ edu.end }}</p>
          <h3 class="font-display text-3xl font-medium text-ink mt-2">{{ edu.degree }}</h3>
          <p class="text-lg text-pine font-medium mt-1">{{ edu.school }}, Mansoura, Egypt</p>
        </div>

        <div>
          <h3 class="font-display text-lg font-semibold text-slate mb-4">Certificates</h3>
          <ul class="border-t border-mist">
            <li v-for="cert in profile.certificates" :key="cert.name" class="flex items-baseline justify-between gap-6 py-4 border-b border-mist">
              <div>
                <p class="font-semibold text-ink">{{ cert.name }}</p>
                <p class="text-sm text-slate">{{ cert.institution }}</p>
              </div>
              <p class="text-sm text-slate whitespace-nowrap">{{ cert.date }}</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from "~/data/profile";
</script>
