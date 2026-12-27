import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function subSiteRoutesPlugin() {
  const rewriteSubSites = (req, _res, next) => {
    if (req.url === '/claude' || req.url === '/claude/') {
      req.url = '/claude/index.html';
    } else if (req.url === '/alt' || req.url === '/alt/') {
      req.url = '/alt/index.html';
    } else if (req.url === '/plana' || req.url === '/plana/') {
      req.url = '/plana/index.html';
    }
    next();
  };

  return {
    name: 'subsite-route-rewrite',
    configureServer(server) {
      server.middlewares.use(rewriteSubSites);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteSubSites);
    },
  };
}

export default defineConfig({
  plugins: [react(), subSiteRoutesPlugin()],
})
