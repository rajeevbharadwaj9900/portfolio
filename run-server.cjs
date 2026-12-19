
const { createServer } = require('./node_modules/vite');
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
    console.log('VITE SERVER LISTENING ON 5173');
    setInterval(() => {}, 10000);
  } catch (err) {
    console.error('Vite Server Error:', err);
  }
})();
