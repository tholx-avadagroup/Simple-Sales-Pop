import appConfig from '../config/app';

export const WEBHOOK_TOPICS = {
  ORDER_CREATE: 'orders/create',
  APP_UNINSTALLED: 'app/uninstalled'
};

export const registerWebhooks = async shopify => {
  try {
    const existingWebhooks = await shopify.webhook.list();
    const unregisteredWebhooks = Object.values(WEBHOOK_TOPICS).filter(
      topic => !existingWebhooks.some(hook => hook.topic === topic)
    );

    const webhookAddress = `https://${appConfig.baseUrl}/webhooks`;

    for (const topic of unregisteredWebhooks) {
      try {
        const response = await shopify.webhook.create({
          topic,
          address: webhookAddress,
          format: 'json'
        });
        console.log('Registered webhook:', response);
      } catch (error) {
        console.log('🚀 ~ webhookService.js:27 ~ registerWebhooks ~ error:', error);
      }
    }
  } catch (e) {
    console.error('Error when register webhooks', e);
  }
};
