import App from 'koa';
import webhookRouter from '@functions/routes/webhook';

const api = new App();
api.proxy = true;

// Do not use below line because it requires frontend dependencies
// Meanwhile, we just need to parse raw body as JSON and process data at the backend
// api.use(createErrorHandler());
const router = webhookRouter();
api.use(router.allowedMethods());
api.use(router.routes());

api.on('error', error => {
  console.log('🚀 ~ webhook.js:16 ~ error:', error);
});

export default api;
