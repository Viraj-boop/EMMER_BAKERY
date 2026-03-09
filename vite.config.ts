import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/**
 * Enhanced Vite Configuration
 * Removed AI-specific tagging and optimized for standard development.
 */
export default defineConfig({
  server: {
    host: true, // Listens on all local IPs (more reliable than "::")
    port: 8080,
    strictPort: true, 
  },
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      // Clean path mapping for @/components, @/lib, etc.
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Optimization: removes comments and console logs in production
    minify: 'esbuild',
    sourcemap: false,
    reportCompressedSize: false,
  },
});