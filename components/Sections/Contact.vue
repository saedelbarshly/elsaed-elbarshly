<template>
  <section id="contact" class="bg-pine-deep text-paper">
    <div class="container py-20 md:py-28">
      <h2 class="section-title !text-paper">Get in touch</h2>
      <p class="mt-4 text-lg text-paper/80 max-w-xl">
        Hiring, or have a system that needs building? Email is the fastest way to reach me.
      </p>

      <a :href="`mailto:${profile.contact.email}`" class="email">
        {{ profile.contact.email }}
      </a>

      <dl class="mt-12 grid gap-8 sm:grid-cols-3 max-w-3xl">
        <div class="flex flex-col-reverse gap-1">
          <dt class="text-sm text-mint">Phone</dt>
          <dd>
            <a :href="`tel:${profile.contact.phone.replace(/\s/g, '')}`" class="contact-link">
              {{ profile.contact.phone }}
            </a>
          </dd>
        </div>
        <div v-for="link in profile.contact.links" :key="link.label" class="flex flex-col-reverse gap-1">
          <dt class="text-sm text-mint">{{ link.label }}</dt>
          <dd>
            <a :href="link.href" target="_blank" rel="noopener" class="contact-link">elsaeed-elbarshly</a>
          </dd>
        </div>
        <div class="flex flex-col-reverse gap-1">
          <dt class="text-sm text-mint">Location</dt>
          <dd class="text-lg font-medium">{{ profile.contact.location }}</dd>
        </div>
      </dl>

      <a :href="cvHref" download class="btn-amber mt-12" @click="onDownloadCv">Download CV</a>
    </div>
  </section>
</template>

<script setup>
import { profile } from "~/data/profile";
import { onDownloadCv } from "~/utils/cv-pdf";

const cvHref = profile.hero.ctas.find((c) => c.label === "Download CV")?.href;
</script>

<style lang="scss" scoped>
.email {
  @apply inline-block mt-10 font-display font-medium text-paper break-all;
  font-size: clamp(1.75rem, 5vw, 3.25rem);
  letter-spacing: -0.015em;
  line-height: 1.05;
  text-decoration: underline;
  text-decoration-color: #e9a23b;
  text-decoration-thickness: 0.08em;
  text-underline-offset: 0.18em;
  transition: color 0.2s;

  &:hover {
    @apply text-amber;
  }
}

.contact-link {
  @apply text-lg font-medium text-paper underline decoration-transparent underline-offset-4 transition-colors;

  &:hover {
    text-decoration-color: #e9a23b;
  }
}
</style>
