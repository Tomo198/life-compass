import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  // Preserve the supported browser targets from Vite 7.
  build: {
    target: ["chrome107", "edge107", "firefox104", "safari16"]
  }
});
