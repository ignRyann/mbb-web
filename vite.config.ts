import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH is set by the GitHub Pages workflow ("/mbb-web/"); locally the site runs at "/".
export default defineConfig({
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
});
