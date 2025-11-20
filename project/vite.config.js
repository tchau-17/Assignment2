import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@lib": path.resolve(__dirname, "lib"), // alias cho thư mục nằm cùng cấp
    },
  },
  build: {
    manifest: true,
    rollupOptions: {
      input: "./index.html",
    },
  },
});
