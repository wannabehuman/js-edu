import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const crossOriginIsolation = {
  name: 'cross-origin-isolation',
  configureServer(server: {
    middlewares: { use: (fn: (req: unknown, res: { setHeader: (k: string, v: string) => void }, next: () => void) => void) => void };
  }) {
    server.middlewares.use((_req, res, next) => {
      res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
      res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
      next();
    });
  },
  configurePreviewServer(server: {
    middlewares: { use: (fn: (req: unknown, res: { setHeader: (k: string, v: string) => void }, next: () => void) => void) => void };
  }) {
    server.middlewares.use((_req, res, next) => {
      res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
      res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
      next();
    });
  }
};

export default defineConfig({
  plugins: [sveltekit(), crossOriginIsolation]
});
