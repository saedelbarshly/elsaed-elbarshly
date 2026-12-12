<template>
  <section id="experience" class="section bg-surface">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Experience</h2>
        <p class="section-intro">
          Each line starts with what changed, then how I got there.
        </p>
      </div>

      <ol class="roles">
        <li v-for="exp in profile.experience" :key="exp.company" class="role">
          <!-- When and where -->
          <div class="role-meta">
            <p class="font-display text-base font-semibold text-ink whitespace-nowrap">{{ exp.start }} – {{ exp.end }}</p>
            <p class="text-sm text-slate">{{ exp.location }}</p>
          </div>

          <!-- What -->
          <div class="role-body">
            <div class="flex items-center gap-4 mb-4">
              <img
                :src="exp.image"
                :alt="''"
                class="w-12 h-12 rounded-full object-cover bg-surface border border-mist flex-shrink-0"
                draggable="false"
              />
              <div>
                <h3 class="font-display text-2xl font-semibold text-ink tracking-tight leading-tight">
                  {{ exp.role }}
                </h3>
                <p class="text-pine font-medium">{{ exp.company }}</p>
              </div>
            </div>

            <p v-if="exp.context" class="text-ink mb-5 max-w-2xl">{{ exp.context }}</p>

            <div class="space-y-3 max-w-2xl">
              <p v-for="story in exp.stories" :key="story.lead" class="story">
                <strong>{{ story.lead }}</strong> {{ story.detail }}
              </p>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { profile } from "~/data/profile";
</script>

<style lang="scss" scoped>
.roles {
  @apply relative;
}

// A real sequence, so it gets a timeline: dates on the left, a rail, the story on the right
.role {
  @apply relative grid gap-4 pb-14 last:pb-0 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10;
}

.role-meta {
  @apply pl-8 md:pl-0 md:text-right md:pt-1;
}

.role-body {
  @apply relative pl-8 md:pl-10;

  // Rail
  &::before {
    content: "";
    @apply absolute left-[7px] md:left-0 top-0 -bottom-14 w-0.5 bg-mist;
  }

  // Marker
  &::after {
    content: "";
    @apply absolute left-0 md:-left-[7px] top-4 w-4 h-4 rounded-full bg-surface border-2 border-pine;
  }
}

.role:last-child .role-body::before {
  @apply bottom-0;
}

.role:first-child .role-body::after {
  @apply bg-amber border-amber;
}

// On mobile the marker and rail also run alongside the dates
@media (max-width: 767px) {
  .role-meta {
    @apply relative;

    &::before {
      content: "";
      @apply absolute left-[7px] top-0 -bottom-4 w-0.5 bg-mist;
    }
  }

  .role-body::after {
    @apply -top-12;
  }
}
</style>
