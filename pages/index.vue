<template>
  <div>
    <SectionsHero />
    <SectionsAbout />
    <SectionsExperience />
    <SectionsProjects />
    <SectionsSkills />
    <SectionsEducation />
    <SectionsMore />
    <SectionsContact />
  </div>
</template>

<script setup>
const description =
  "Software engineer with 3+ years building scalable backend systems in production, now focused on AI-heavy applications: document intelligence, retrieval and AI agents.";

useHead({
  title: "Elsaed Elbarshly — Software Engineer",
  meta: [
    { name: "description", content: description },
    { property: "og:title", content: "Elsaed Elbarshly — Software Engineer" },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Elsaed Elbarshly — Software Engineer" },
    { name: "twitter:description", content: description },
  ],
});
</script>
