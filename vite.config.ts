import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { dependencies } from "./package.json";
import path from "path";

export default defineConfig(({ mode }) => {
  return {
    build: {
      target: "chrome89",
    },
    base: "http://localhost:4174/",
    server: {
      port: 4174,
      cors: true,
      strictPort: true,
    },
    preview: {
      port: 4174,
      cors: true,
      strictPort: true,
    },
    plugins: [
      federation({
        filename: "remoteEntry.js",
        name: "remote",
        exposes: {
          "./Receive": "./src/modules/receive-module.tsx",
          "./Send": "./src/modules/send-module.tsx",
        },
        shared: {
          react: {
            requiredVersion: dependencies.react,
            singleton: true,
          },
        },
        dts: false,
      }),
      react(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
