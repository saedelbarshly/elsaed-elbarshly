<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <div class="container h-16 flex items-center justify-between gap-6">
      <a href="#top" class="font-display font-semibold text-lg text-ink whitespace-nowrap">
        {{ profile.hero.name }}
      </a>

      <!-- Desktop: section links with the current section highlighted -->
      <nav class="hidden lg:block" aria-label="Sections">
        <ul class="flex items-center gap-1">
          <li v-for="link in links" :key="link.id">
            <a
              :href="`#${link.id}`"
              class="nav-link"
              :class="{ 'is-active': active === link.id }"
              :aria-current="active === link.id ? 'true' : undefined"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="hidden lg:flex items-center gap-3">
        <a
          :href="`https://www.linkedin.com/in/elsaeed-elbarshly/`"
          target="_blank"
          rel="noopener"
          class="icon-link"
          aria-label="LinkedIn"
        >
          <SvgIcon name="linkedin" />
        </a>
        <a href="https://github.com/saedelbarshly" target="_blank" rel="noopener" class="icon-link" aria-label="GitHub">
          <SvgIcon name="github" />
        </a>
        <a :href="cvHref" download class="btn-pine !h-9 whitespace-nowrap" @click="onDownloadCv">Download CV</a>
      </div>

      <!-- Mobile menu button -->
      <button
        type="button"
        class="icon-link menu-button"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span class="sr-only">{{ isMenuOpen ? "Close menu" : "Open menu" }}</span>
        <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-width="2" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-width="2" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <!-- Mobile menu -->
    <div v-show="isMenuOpen" id="mobile-menu" class="lg:hidden border-t border-mist bg-paper">
      <nav class="container py-4" aria-label="Sections">
        <ul class="flex flex-col">
          <li v-for="link in links" :key="link.id">
            <a
              :href="`#${link.id}`"
              class="block py-3 font-display text-2xl font-semibold"
              :class="active === link.id ? 'text-pine' : 'text-ink'"
              @click="isMenuOpen = false"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
        <div class="flex items-center gap-3 pt-4 mt-2 border-t border-mist">
          <a :href="cvHref" download class="btn-pine flex-1" @click="onDownloadCv">Download CV</a>
          <a href="https://www.linkedin.com/in/elsaeed-elbarshly/" target="_blank" rel="noopener" class="icon-link" aria-label="LinkedIn">
            <SvgIcon name="linkedin" />
          </a>
          <a href="https://github.com/saedelbarshly" target="_blank" rel="noopener" class="icon-link" aria-label="GitHub">
            <SvgIcon name="github" />
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { profile } from "~/data/profile";
import { onDownloadCv } from "~/utils/cv-pdf";

const cvHref = profile.hero.ctas.find((c) => c.label === "Download CV")?.href;

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "more", label: "More" },
  { id: "contact", label: "Contact" },
];

const isMenuOpen = ref(false);
const scrolled = ref(false);
const active = ref("");

let observer;
const onScroll = () => {
  scrolled.value = window.scrollY > 8;
};

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Highlight the section that crosses the upper third of the viewport
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active.value = entry.target.id;
      });
    },
    { rootMargin: "-30% 0px -65% 0px" }
  );
  links.forEach(({ id }) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  observer?.disconnect();
});
</script>

<style lang="scss" scoped>
.site-header {
  @apply sticky top-0 z-50 bg-paper/90 transition-colors;
  backdrop-filter: saturate(1.4) blur(10px);
  border-bottom: 1px solid transparent;

  &.is-scrolled {
    @apply border-mist;
  }
}

.nav-link {
  @apply relative block px-2.5 py-2 text-sm font-medium text-slate rounded-full transition-colors whitespace-nowrap;

  &:hover {
    @apply text-ink;
  }

  &.is-active {
    @apply text-ink;

    &::after {
      content: "";
      @apply absolute left-2.5 right-2.5 bottom-0.5 h-0.5 bg-amber rounded-full;
    }
  }
}

.icon-link {
  @apply inline-flex items-center justify-center w-9 h-9 rounded-full text-ink transition-colors;

  &:hover {
    @apply bg-mist;
  }
}

// Scoped styles beat utilities, so the breakpoint lives here too
@media (min-width: 992px) {
  .menu-button {
    display: none;
  }
}
</style>
