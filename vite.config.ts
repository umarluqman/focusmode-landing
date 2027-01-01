import { createRequire } from "node:module";
import path from "node:path";
import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { workersCacheCdnAdapter } from "@vinext/cloudflare/cache/workers-cache-cdn-adapter";

const require = createRequire(import.meta.url);
// Resolve @prisma/client to its WASM/driver-adapter build for Cloudflare Workers (workerd).
const prismaClientWasm = path.resolve(
  path.dirname(require.resolve("@prisma/client/package.json")),
  "../../.prisma/client/wasm.js"
);

export default defineConfig({
  resolve: {
    alias: [
      { find: /^@prisma\/client$/, replacement: prismaClientWasm },
      { find: ".prisma/client/default", replacement: prismaClientWasm },
    ],
  },
  plugins: [
    vinext({
      cache: { cdn: workersCacheCdnAdapter() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
