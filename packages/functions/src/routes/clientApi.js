import Router from 'koa-router';
import * as notificationsController from '@functions/controllers/notificationController';

export default function clientApiRouter() {
  const router = new Router({prefix: '/clientApi'});

  router.get('/', ctx => {
    console.log('🚀 ~ clientApi.js:9 ~ clientApiRouter ~ ctx:', ctx);

    ctx.body = {ok: true};
  });

  router.get('/notification-configs', notificationsController.getNotificationConfig);

  return router;
}
