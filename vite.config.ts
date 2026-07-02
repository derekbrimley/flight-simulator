import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base './' so the built site works from any path — Vercel/Netlify root,
// GitHub Pages subpath, or opening dist/index.html straight from disk.
export default defineConfig({
  plugins: [react()],
  base: "./",
});
