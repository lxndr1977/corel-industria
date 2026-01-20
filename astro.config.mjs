import { defineConfig } from 'astro/config';

import tailwind from "@astrojs/tailwind";

import icon from "astro-icon";


import sitemap from "@astrojs/sitemap";


// https://astro.build/config
export default defineConfig({
  site: 'https://industria.corelresinas.com.br',
  integrations: [tailwind(), icon({
    include: {
      mdi: ["*"], // (Default) Loads entire Material Design Icon set
      mdi: ["account"], // Loads only Material Design Icon's "account" SVG
    },
  }), sitemap()]
});