// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig, fontProviders } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";

export default defineConfig({
  redirects: { "/": "/en/" },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Onest",
      cssVariable: "--font-onest",
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      provider: fontProviders.fontshare(),
      name: "Chillax",
      cssVariable: "--font-chillax",
      weights: [600],
      styles: ["normal"],
    },
  ],
  integrations: [
    starlight({
      title: {
        en: "Theatron Docs",
        it: "Documentazione Theatron",
        de: "Theatron-Dokumentation",
        fr: "Documentation Theatron",
        es: "Documentación de Theatron",
      },
      description: "Documentation for creating and running Minecraft worlds with Theatron.",
      logo: { src: "./src/assets/theatron-mark.png", alt: "Theatron" },
      favicon: "/favicon.png",
      customCss: ["./src/styles/tokens.css", "./src/styles/chrome.css", "./src/styles/content.css"],
      components: {
        Head: "./src/components/Head.astro",
        PageTitle: "./src/components/PageTitle.astro",
        ThemeProvider: "./src/components/ThemeProvider.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      expressiveCode: {
        themes: ["github-dark-default"],
        styleOverrides: {
          borderRadius: "1rem",
          borderColor: "#303746",
          codeBackground: "#0b0c10",
        },
      },
      defaultLocale: "en",
      locales: {
        en: { label: "English", lang: "en" },
        it: { label: "Italiano", lang: "it" },
        de: { label: "Deutsch", lang: "de" },
        fr: { label: "Français", lang: "fr" },
        es: { label: "Español", lang: "es" },
      },
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/theatronmc" },
        { icon: "discord", label: "Discord", href: "https://discord.gg/theatronmc" },
      ],
      editLink: { baseUrl: "https://github.com/theatronmc/docs/edit/main/" },
      plugins: [
        starlightLinksValidator({
          errorOnFallbackPages: false,
          errorOnInconsistentLocale: true,
          exclude: ["http://127.0.0.1:*/**"],
        }),
      ],
      sidebar: [
        {
          label: "Overview",
          translations: { it: "Panoramica", de: "Überblick", fr: "Aperçu", es: "Resumen" },
          items: [{ slug: "project-status" }, { slug: "how-it-works" }],
        },
        {
          label: "Getting started",
          translations: {
            it: "Per iniziare",
            de: "Erste Schritte",
            fr: "Premiers pas",
            es: "Primeros pasos",
          },
          items: [{ autogenerate: { directory: "getting-started" } }],
        },
        {
          label: "Creating worlds",
          translations: {
            it: "Creare mondi",
            de: "Welten erstellen",
            fr: "Créer des mondes",
            es: "Crear mundos",
          },
          items: [{ autogenerate: { directory: "creating-worlds" } }],
        },
        {
          label: "Managing servers",
          translations: {
            it: "Gestire i server",
            de: "Server verwalten",
            fr: "Gérer les serveurs",
            es: "Gestionar servidores",
          },
          items: [{ autogenerate: { directory: "managing-servers" } }],
        },
        {
          label: "Concepts",
          translations: { it: "Concetti", de: "Konzepte", fr: "Concepts", es: "Conceptos" },
          items: [{ autogenerate: { directory: "concepts" } }],
        },
        {
          label: "Self-hosting",
          translations: {
            it: "Self-hosting",
            de: "Selbst hosten",
            fr: "Auto-hébergement",
            es: "Autoalojamiento",
          },
          items: [{ autogenerate: { directory: "self-hosting" } }],
        },
        {
          label: "Extensions",
          translations: {
            it: "Estensioni",
            de: "Erweiterungen",
            fr: "Extensions",
            es: "Extensiones",
          },
          items: [{ autogenerate: { directory: "extensions" } }],
        },
        {
          slug: "troubleshooting",
          translations: {
            it: "Risoluzione dei problemi",
            de: "Fehlerbehebung",
            fr: "Dépannage",
            es: "Solución de problemas",
          },
        },
      ],
    }),
  ],
});
