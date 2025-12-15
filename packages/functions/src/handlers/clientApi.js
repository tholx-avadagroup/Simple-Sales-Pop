import App from 'koa';
import apiRouter from '@functions/routes/clientApi';

const api = new App();
api.proxy = true;

// Do not use below line because it requires frontend dependencies
// Meanwhile, we just need to parse raw body as JSON and process data at the backend
// api.use(createErrorHandler());
const router = apiRouter();
api.use(router.allowedMethods());
api.use(router.routes());

api.on('error', error => {
  console.error('Error when run clientApi:', error);

  console.log('🚀 ~ clientApi.js:30 ~ error:', error);
});

export default api;
