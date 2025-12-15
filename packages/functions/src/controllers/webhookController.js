export async function handleWebhook(ctx) {
  console.log('🚀 ~ webhookController.js:3 ~ handleWebhook ~ ctx:', ctx);
  const topic = ctx.request.header['x-shopify-topic'];
  const shopifyDomain = ctx.request.header['x-shopify-shop-domain'];
  const data = ctx.request.body;

  const shopData = await getShopByShopDomain(shopifyDomain);
  const shopify = await initShopify(shopData);

  switch (topic) {
    case WEBHOOK_TOPICS.ORDER_CREATE:
      const preparedData = await prepareNotificationData(shopify, [data]);
      await addNotifications(preparedData);
      break;
    case WEBHOOK_TOPICS.APP_UNINSTALLED:
      await removeAllNotifications(shopData.id);
      await removeSetting(shopData.id);
      console.log(`App uninstalled for shop: ${shopifyDomain}`);
      break;
    default:
      console.log('Webhook topic:', topic);
  }

  return (ctx.body = {message: 'Webhook received'});
}
export function initWebhook() {}
