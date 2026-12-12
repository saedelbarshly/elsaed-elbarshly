<template>
  <section id="projects" class="section">
    <div class="container">
      <div class="section-head">
        <h2 class="section-title">Selected projects</h2>
        <p class="section-intro">
          Products that are live today, and what it took to build them.
        </p>
      </div>

      <!-- Every project uses the same card: facts on the left, stories on the right, link always last -->
      <div class="grid gap-6">
        <article v-for="project in profile.projects" :key="project.name" class="project">
          <div class="facts">
            <header class="flex items-start gap-4 mb-6">
              <img
                v-if="project.image"
                :src="project.image"
                :alt="''"
                class="logo object-contain bg-surface"
                draggable="false"
              />
              <span v-else class="logo flex items-center justify-center font-semibold bg-pine text-paper" aria-hidden="true">
                {{ project.initials }}
              </span>
              <div class="min-w-0">
                <h3 class="font-display text-3xl font-semibold tracking-tight text-ink leading-tight">
                  {{ project.name }}
                </h3>
                <p class="text-sm text-slate">{{ project.role }}, {{ project.date }}</p>
              </div>
            </header>

            <p class="text-lg text-ink mb-6">{{ project.tagline }}</p>

            <dl class="metrics">
              <div v-for="metric in project.metrics" :key="metric.label" class="flex flex-col-reverse">
                <dt class="text-xs text-slate">{{ metric.label }}</dt>
                <dd class="font-display text-2xl font-semibold text-pine leading-tight">{{ metric.value }}</dd>
              </div>
            </dl>
          </div>

          <div class="stories">
            <p v-for="story in project.stories" :key="story.lead" class="story">
              <strong>{{ story.lead }}</strong> {{ story.detail }}
            </p>
          </div>

          <footer class="card-footer">
            <ul class="flex flex-wrap gap-1.5 mb-5" aria-label="Stack">
              <li v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</li>
            </ul>
            <a
              v-for="link in project.links"
              :key="link.label"
              :href="link.href"
              target="_blank"
              rel="noopener"
              class="btn-pine w-full sm:w-auto"
            >
              Open {{ link.label }}
              <svg class="h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M7 13l6-6M8 7h5v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from "~/data/profile";
</script>

<style lang="scss" scoped>
.project {
  @apply grid gap-8 bg-surface rounded-3xl p-6 md:p-8 transition-colors;
  border: 1.5px solid #dde4e0;

  &:hover {
    @apply border-pine;
  }
}

.logo {
  @apply w-14 h-14 rounded-2xl border border-mist flex-shrink-0;
}

.metrics {
  @apply grid grid-cols-3 gap-3 py-4 border-y border-mist;
}

.stories {
  @apply space-y-4;
}

.card-footer {
  @apply pt-5 border-t border-mist;
}

// Wide screens: facts and footer stack on the left, stories fill the right
@media (min-width: 992px) {
  .project {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "facts stories"
      "footer stories";
    column-gap: 3rem;
  }

  .facts {
    grid-area: facts;
  }

  .stories {
    grid-area: stories;
    @apply pl-12 border-l border-mist;
  }

  .card-footer {
    grid-area: footer;
    align-self: end;
  }
}
</style>
