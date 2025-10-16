// Convex configuration for Windows ESM support
import { defineConfig } from "convex/server";

export default defineConfig({
  // Add any specific configuration for Windows here
  // This might help with the ESM path issues on Windows
  experimental: {
    // Enable experimental features that might help with Windows compatibility
    additionalPaths: ["./src/**/*"],
  },
});