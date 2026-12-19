import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// The shared config handles Tailwind, path aliases, React, TanStack Start and the
// publish build output (dist/client + dist/server) expected by the deployer.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    server: {
      allowedHosts: [".v0.build"],
      watch: { ignored: ["**/.env.development.local"] },
    },
  },
});
