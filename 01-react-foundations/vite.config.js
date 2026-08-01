import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite keeps the React dev loop fast and simple for learning.
export default defineConfig({
  plugins: [react()],
});
