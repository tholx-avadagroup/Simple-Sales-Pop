import Router from 'koa-router';
import * as notificationsController from '@functions/controllers/notificationController';

export default function clientApiRouter() {
  const router = new Router({prefix: '/clientApi'});

  router.get('/', ctx => {
    ctx.body = {ok: true};
  });

  router.get('/notification-configs', notificationsController.getNotificationConfig);

  return router;
}
