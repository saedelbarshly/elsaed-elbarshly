<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
// Global SEO configuration
useHead({
  title: 'Elsaed Elbarshly — Software Engineer',
  meta: [
    { name: 'description', content: 'Software engineer with 3+ years building scalable backend systems in production, now focused on AI-heavy applications: document intelligence, retrieval and AI agents.' },
    { name: 'keywords', content: 'Software Engineer, Scalable Systems, System Design, API Development, AI Applications, AI Agents, Document Intelligence, Cloud, CI/CD, Egypt' },
    { name: 'author', content: 'Elsaed Elbarshly' },
    { property: 'og:title', content: 'Elsaed Elbarshly — Software Engineer' },
    { property: 'og:description', content: 'Software engineer with 3+ years building scalable backend systems in production, now focused on AI-heavy applications: document intelligence, retrieval and AI agents.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://saedelbarshly.github.io/' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Elsaed Elbarshly — Software Engineer' },
    { name: 'twitter:description', content: 'Software engineer with 3+ years building scalable backend systems in production, now focused on AI-heavy applications: document intelligence, retrieval and AI agents.' },
    { name: 'robots', content: 'index, follow' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: '#0F3A33' }
  ],
  htmlAttrs: { lang: 'en' },
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&display=swap' },
    { rel: 'canonical', href: 'https://saedelbarshly.github.io/' },
    // Request-trace icon: SVG for modern browsers, ICO fallback, PNG for iOS home screens
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
  ]
})
</script>
