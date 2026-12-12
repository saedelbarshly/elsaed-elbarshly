<template>
  <section id="skills" class="section bg-surface">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Skills</h2>
        <p class="section-intro">
          I've built across several stacks, so I think in concepts first and
          tools second. These are the tools and ideas I've used in production.
        </p>
      </div>

      <dl class="border-t border-mist">
        <div v-for="category in profile.skills" :key="category.title" class="skill-row">
          <dt>
            <h3 class="font-display text-xl font-semibold text-ink tracking-tight">{{ category.title }}</h3>
            <p class="text-sm text-slate mt-1 max-w-xs">{{ category.summary }}</p>
          </dt>

          <dd>
            <ul v-if="category.items" class="flex flex-wrap gap-2">
              <li v-for="skill in category.items" :key="skill" class="tag">{{ skill }}</li>
            </ul>

            <!-- Labelled groups, e.g. SQL / NoSQL / Vector -->
            <div v-else class="space-y-3">
              <div v-for="group in category.groups" :key="group.label" class="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 items-start">
                <span class="text-sm font-semibold text-pine pt-1">{{ group.label }}</span>
                <ul class="flex flex-wrap gap-2">
                  <li v-for="skill in group.items" :key="skill" class="tag">{{ skill }}</li>
                </ul>
              </div>
            </div>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup>
import { profile } from "~/data/profile";
</script>

<style lang="scss" scoped>
.skill-row {
  @apply grid gap-4 py-7 border-b border-mist md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-10;
}
</style>
