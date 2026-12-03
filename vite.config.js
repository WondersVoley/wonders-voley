
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/",

  input: {
    home: resolve(import.meta.dirname, "index.html"),
    club: resolve(import.meta.dirname, "club/index.html"),
    centros: resolve(import.meta.dirname, "centros/index.html"),
  },
});
