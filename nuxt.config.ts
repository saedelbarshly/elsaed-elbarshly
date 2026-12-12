// https://nuxt.com/docs/api/configuration/nuxt-config
import svgLoader from "vite-svg-loader";

export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: false },
  css: ["~/assets/styles/main.scss"],
  modules: [
    "@nuxt/eslint",
    "@nuxtjs/tailwindcss",
    [
      "@vee-validate/nuxt",
      {
        autoImports: true,
        componentNames: {
          Form: "VeeForm",
          Field: "VeeField",
          FieldArray: "VeeFieldArray",
          ErrorMessage: "VeeErrorMessage",
        },
      },
    ],
  ],
  // The old tab pages now live as sections on one scrolling page
  routeRules: {
    "/education": { redirect: "/#education" },
    "/experience": { redirect: "/#experience" },
    "/projects": { redirect: "/#projects" },
    "/skills": { redirect: "/#skills" },
    "/additional-information": { redirect: "/#more" },
  },
  vite: {
    plugins: [svgLoader()],
    // Pre-bundle jsPDF at startup. Otherwise the first "Download CV" click makes Vite
    // discover it, re-optimize dependencies and reload the dev server mid-session.
    optimizeDeps: {
      include: ["jspdf"],
    },
  },
});
