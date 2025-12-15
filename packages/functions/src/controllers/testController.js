// import {syncOrers} from '../services/shopifyService';
// import {initialSetting} from './settingController';

export async function afterInstall(ctx) {
  console.log('🚀 ~ testController.js:6 ~ afterInstall ~ ctx:', ctx.state.shopifySession);
  return {success: true};
  //   await Promise.all(initialSetting(shop), syncOrers(shopify));
}
