const functions = require('firebase-functions');
const path = require('path');

// Usa dynamic import para cargar ESM
exports.ssr = functions.https.onRequest(async (req: any, res: any) => {
  const { app } = await import(path.resolve(__dirname, './dist/server/server.mjs'));
  app(req, res); // El `app` exportado es un handler de Express
});