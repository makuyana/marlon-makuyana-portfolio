import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH is set by the GitHub Pages workflow. Vercel and Netlify leave it unset.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || "/",
});
