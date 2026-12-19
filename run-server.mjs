
import { createServer } from './node_modules/vite/dist/node/index.js';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async () => {
  try {
    const server = await createServer({
      configFile: './vite.config.ts',
      root: __dirname,
      server: {
        port: 5173,
        host: '0.0.0.0'
      }
    });
    await server.listen();
    console.log('VITE SERVER LISTENING PERMANENTLY ON PORT 5173');
    setInterval(() => {}, 3600000);
  } catch (err) {
    console.error('Vite Server Error:', err);
  }
})();
