<template>
  <section id="top" class="hero">
    <div class="container relative pt-16 pb-14 md:pt-24 md:pb-20">
      <div class="grid gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <h1 class="hero-name">
            <span class="reveal" style="--d: 0ms">{{ firstName }}</span>
            <span class="reveal" style="--d: 120ms">{{ lastName }}</span>
          </h1>

          <p class="mt-6 font-display text-2xl md:text-3xl font-medium text-mint">
            {{ profile.hero.title }}
          </p>

          <p class="mt-4 max-w-xl text-lg text-paper/80">
            {{ tagline }}
          </p>

          <div class="mt-8 flex flex-wrap gap-3">
            <a
              v-for="cta in profile.hero.ctas"
              :key="cta.label"
              :href="cta.href"
              :download="cta.label === 'Download CV' ? '' : undefined"
              @click="cta.label === 'Download CV' && onDownloadCv($event)"
              :class="cta.label === 'Download CV' ? 'btn-amber' : 'btn-outline-light'"
            >
              {{ cta.label }}
            </a>
          </div>
        </div>

        <figure class="portrait">
          <img
            src="~/assets/images/avatar.jpeg"
            :alt="`Portrait of ${profile.hero.name}`"
            class="w-full h-full object-cover"
            draggable="false"
          />
        </figure>
      </div>

      <!-- The request trace: what a request passes through in the systems I build -->
      <div class="trace mt-16" aria-label="A request moving from client to API, queue, database and AI agent">
        <div class="trace-line" aria-hidden="true">
          <span class="trace-pulse" />
        </div>
        <ol class="trace-nodes">
          <li v-for="(node, i) in trace" :key="node" class="trace-node" :style="{ '--i': i }">
            <span class="trace-dot" aria-hidden="true" />
            <span class="trace-label">{{ node }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script setup>
import { profile } from "~/data/profile";
import { onDownloadCv } from "~/utils/cv-pdf";

const [firstName, ...rest] = profile.hero.name.split(" ");
const lastName = rest.join(" ");

const tagline =
  "Software engineer with 3+ years building scalable backend systems in production, now focused on AI-heavy applications: document intelligence, retrieval and AI agents.";

const trace = ["Client", "API", "Queue", "Database", "AI agent"];
</script>

<style lang="scss" scoped>
.hero {
  @apply bg-pine-deep text-paper overflow-hidden;
  // A quiet grid, like graph paper for system diagrams
  background-image: linear-gradient(rgb(168 213 194 / 0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgb(168 213 194 / 0.07) 1px, transparent 1px);
  background-size: 48px 48px;
}

// Softer name: medium-semibold weight, gentler tracking, smaller ceiling
.hero-name {
  @apply font-display text-paper flex flex-col;
  font-weight: 560;
  font-size: clamp(2.75rem, 7vw, 5.25rem);
  line-height: 1.02;
  letter-spacing: -0.02em;
  font-variation-settings: "opsz" 48;
}

// Page-load reveal: each line of the name slides up from a mask
.reveal {
  display: block;
  animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.1, 1) both;
  animation-delay: var(--d);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(0.35em);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.portrait {
  @apply relative mx-auto lg:mx-0 w-56 h-64 md:w-72 md:h-80 rounded-[28px] overflow-hidden;
  box-shadow: 14px 14px 0 0 #e9a23b;
}

// --- Trace -------------------------------------------------------------
.trace {
  @apply relative;
}

.trace-line {
  @apply absolute left-2 right-2 top-[7px] h-0.5;
  background: rgb(168 213 194 / 0.25);
}

.trace-pulse {
  @apply absolute top-1/2 w-24 h-1 -translate-y-1/2 rounded-full;
  background: linear-gradient(90deg, transparent, #e9a23b);
  animation: travel 2.6s cubic-bezier(0.45, 0, 0.2, 1) 0.6s both;
}

@keyframes travel {
  from {
    left: 0;
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  to {
    left: calc(100% - 6rem);
    opacity: 0;
  }
}

.trace-nodes {
  @apply relative flex justify-between;
}

.trace-node {
  @apply flex flex-col items-center gap-3 first:items-start last:items-end;
}

.trace-dot {
  @apply block w-4 h-4 rounded-full border-2 bg-pine-deep;
  border-color: #a8d5c2;
  // Each node lights up as the pulse reaches it
  animation: light 0.4s ease-out both;
  animation-delay: calc(0.6s + var(--i) * 0.55s);
}

@keyframes light {
  to {
    background: #e9a23b;
    border-color: #e9a23b;
    box-shadow: 0 0 0 6px rgb(233 162 59 / 0.18);
  }
}

.trace-label {
  @apply text-xs sm:text-sm text-mint whitespace-nowrap;
}
</style>
