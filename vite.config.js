import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages hosts this project under /products-project/.
// During local development, keep the app at the root path.
export default defineConfig({
  base: process.env.NODE_ENV === "production" ? "/products-project/" : "/",
  plugins: [react()],
});
