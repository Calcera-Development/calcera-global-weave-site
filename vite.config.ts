import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command, isSsrBuild }) => ({
  base: "/",

  // draft service and industry pages (src/content/pages.ts) build in `vite dev` and on Vercel preview deploys only, never for www
  define: {
    __SHOW_DRAFTS__: JSON.stringify(command === "serve" || process.env.VERCEL_ENV === "preview" || process.env.SHOW_DRAFTS === "1"),
  },

  server: {
    host: "localhost",
    port: 8080,
  },

  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    rollupOptions: {
      // the prerender's server bundle (vite build --ssr) keeps react external, so it takes no manual chunks
      output: isSsrBuild ? {} : {
        manualChunks: {
          vendor: ["react", "react-dom"],
          ui: ["@radix-ui/react-dialog", "@radix-ui/react-slot"],
          icons: ["lucide-react"],
        },
      },
    },
    reportCompressedSize: true,
    chunkSizeWarningLimit: 1000,
  },

  optimizeDeps: {
    include: ["react", "react-dom", "lucide-react"],
  },
}));
