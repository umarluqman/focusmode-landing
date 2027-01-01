import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
    ...cache,
    name: "focusmode-landing",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-31",
    compatibilityFlags: ["nodejs_compat", "nodejs_compat_populate_process_env"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      DATABASE_URL: bindings.secret(),
      STRIPE_SECRET_KEY: bindings.secret(),
      STRIPE_WEBHOOK_SECRET: bindings.secret(),
      STRIPE_PRICE_PERSONAL: bindings.secret(),
      STRIPE_PRICE_PLUS: bindings.secret(),
      STRIPE_PRICE_UNLIMITED: bindings.secret(),
      RESEND_API_KEY: bindings.secret(),
      RESEND_FROM_EMAIL: bindings.secret(),
      NEXT_PUBLIC_WEBSITE_URL: bindings.text("https://focusmode.app"),
    },
  }),
});
