import {getNotificationsViaShopId} from '../repositories/notificationRepository';

export const getNotifications = async ctx => {
  try {
    const notiData = await getNotificationsViaShopId(ctx);

    ctx.body = {data: notiData};
  } catch (error) {
    console.log('🚀 ~ notificationController.js:10 ~ getNotifications ~ error:', error);
  }
};
