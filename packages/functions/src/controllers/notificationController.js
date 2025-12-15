import {getShopByShopifyDomain} from '@avada/core';
import {
  getNotificationsStorefront,
  getNotificationsViaShopId
} from '../repositories/notificationRepository';
import {getSettingViaShopId} from '../repositories/settingRepository';

export const getNotifications = async ctx => {
  try {
    const notiData = await getNotificationsViaShopId(ctx);

    ctx.body = {data: notiData};
  } catch (error) {}
};

export const getNotificationConfig = async ctx => {
  try {
    const shop = ctx.query.shop;
    const shopData = await getShopByShopifyDomain(shop);

    const [settings, notifications] = await Promise.all([
      getSettingViaShopId(shopData.shopifyDomain),
      getNotificationsStorefront(shopData.shopifyDomain)
    ]);

    return (ctx.body = {settings, notifications});
  } catch (e) {
    console.error(e);
    return (ctx.body = {
      error: e.message,
      settings: defaultSettingValues,
      notifications: []
    });
  }
};
