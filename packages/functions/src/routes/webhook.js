import Router from 'koa-router';
import * as webhookController from '@functions/controllers/webhookController';

export default function webhookRouter() {
  const router = new Router();

  router.post('/', webhookController.handleWebhook);

  router.post('/webhooks', webhookController.handleWebhook);

  return router;
}
