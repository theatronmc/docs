// @ts-check
import starlight from "@astrojs/starlight";
import process from "node:process";
import { defineConfig, fontProviders } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";
import { LOCALES } from "./src/lib/locales.ts";

export default defineConfig({
  site: process.env.SITE_URL,
  redirects: { "/": "/en/" },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-inter",
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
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
      logo: { src: "./src/assets/theatron-wordmark.webp", alt: "Theatron", replacesTitle: true },
      favicon: "/favicon.png",
      lastUpdated: true,
      customCss: ["./src/styles/tokens.css", "./src/styles/chrome.css", "./src/styles/content.css"],
      components: {
        Head: "./src/components/Head.astro",
        Hero: "./src/components/Hero.astro",
        LanguageSelect: "./src/components/LanguageSelect.astro",
        PageFrame: "./src/components/PageFrame.astro",
        PageTitle: "./src/components/PageTitle.astro",
        Sidebar: "./src/components/Sidebar.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
        ThemeProvider: "./src/components/ThemeProvider.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
      },
      expressiveCode: {
        themes: ["github-dark"],
        styleOverrides: {
          borderWidth: "0",
          borderRadius: "0.75rem",
          codeBackground: "#171a22",
        },
      },
      routeMiddleware: "./src/route-data.ts",
      defaultLocale: "en",
      locales: Object.fromEntries(LOCALES.map(({ code, label }) => [code, { label, lang: code }])),
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/theatronmc" },
        { icon: "discord", label: "Discord", href: "https://discord.gg/theatronmc" },
      ],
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
          items: [
            { slug: "what-is-theatron" },
            { slug: "project-status" },
            { slug: "how-it-works" },
          ],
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
