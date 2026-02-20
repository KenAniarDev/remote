import { federation } from "@module-federation/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { dependencies } from "./package.json";
import path from "path";

const mfConfig = {
  name: "remote",
  filename: "remoteEntry.js",
  manifest: true,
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
  dts: {
    generateTypes: true, // generate types for consumers
    compilerOptions: {
      noEmit: false, // ← override noEmit
    },
  },
  getPublicPath: 'return "http://localhost:4174/"',
};

export default defineConfig(() => {
  return {
    build: {
      target: "chrome89",
    },
    base: "http://localhost:4174/",
    server: {
      host: "localhost", // ← add this
      port: 4174,
      cors: true,
      strictPort: true,
    },
    preview: {
      host: "localhost", // ← add this
      port: 4174,
      cors: true,
      strictPort: true,
    },
    plugins: [
      federation(mfConfig), // ← shared config object
      react(),
    ],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
