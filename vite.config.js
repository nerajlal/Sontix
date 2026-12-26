import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function claudeRoutePlugin() {
  const rewriteClaude = (req, _res, next) => {
    if (req.url === '/claude' || req.url === '/claude/') {
      req.url = '/claude/index.html';
    }
    next();
  };

  return {
    name: 'claude-route-rewrite',
    configureServer(server) {
      server.middlewares.use(rewriteClaude);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteClaude);
    },
  };
}

export default defineConfig({
  plugins: [react(), claudeRoutePlugin()],
})
