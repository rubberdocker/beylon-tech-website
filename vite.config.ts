import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

const PRODUCTION_CSP =
  "default-src 'self'; script-src 'self' https://cloud.umami.is https://sc.lfeeder.com https://*.leadfeeder.com; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: https://*.lfeeder.com https://*.leadfeeder.com; connect-src 'self' https://api.web3forms.com https://*.umami.is https://*.leadfeeder.com; object-src 'none'; base-uri 'self'; form-action 'none'"

function productionCspPlugin(): Plugin {
  return {
    name: "production-csp",
    apply: "build",
    transformIndexHtml() {
      return [
        {
          tag: "meta",
          attrs: {
            "http-equiv": "Content-Security-Policy",
            content: PRODUCTION_CSP,
          },
          injectTo: "head",
        },
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), productionCspPlugin()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
})
