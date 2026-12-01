import { defineConfig } from "astro/config";

// Fail on a taken port instead of moving to the next one, so a dev or preview
// server never lands in another workspace's port block.
export default defineConfig({
  vite: {
    server: { strictPort: true },
    preview: { strictPort: true },
  },
});
