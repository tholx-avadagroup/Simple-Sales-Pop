import App from 'koa';
import createErrorHandler from '@functions/middleware/errorHandler';
import * as errorService from '@functions/services/errorService';
import apiRouter from '@functions/routes/api';
import render from 'koa-ejs';
import path from 'path';
import {getShopByShopifyDomain, verifyEmbedRequest} from '@avada/core';
import shopifyConfig from '@functions/config/shopify';
import appConfig from '@functions/config/app';
import shopifyOptionalScopes from '@functions/config/shopifyOptionalScopes';
import {initialSetting} from '../controllers/settingController';
import {initShopify, syncOrders} from '@functions/services/shopifyService';
import {registerWebhooks} from '../services/webhookService';

// Initialize all demand configuration for an application
const api = new App();
api.proxy = true;

render(api, {
  cache: true,
  debug: false,
  layout: false,
  root: path.resolve(__dirname, '../../views'),
  viewExt: 'html'
});
api.use(createErrorHandler());
api.use(
  verifyEmbedRequest({
    returnHeader: true,
    apiKey: shopifyConfig.apiKey,
    scopes: shopifyConfig.scopes,
    secret: shopifyConfig.secret,
    hostName: appConfig.baseUrl,
    isEmbeddedApp: true,
    optionalScopes: shopifyOptionalScopes,
    accessTokenKey: shopifyConfig.accessTokenKey,
    afterLogin: ctx => {},
    afterInstall: async ctx => {
      try {
        const {shopifySession} = ctx.state;

        const shopData = await getShopByShopifyDomain(shopifySession.shop);

        const shopify = await initShopify(shopData);

        await Promise.allSettled(
          [initialSetting(shopifySession.shop), syncOrders(shopify)],
          registerWebhooks(shopify)
        );
      } catch (error) {
        console.log('🚀 ~ api.js:48 ~ error:', error);
      }
    },
    afterUninstall: ctx => {},
    initialPlan: {
      id: 'free',
      name: 'Free',
      price: 0,
      trialDays: 0,
      features: {}
    }
  })
);
const router = apiRouter(true);
// Register all routes for the application
api.use(router.allowedMethods());
api.use(router.routes());

// Handling all errors
api.on('error', errorService.handleError);

export default api;
