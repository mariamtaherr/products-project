import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves the app from /products-project/.
  // Vercel and local development serve it from the root.
  base: process.env.GITHUB_ACTIONS ? "/products-project/" : "/",
  plugins: [react()],
});
