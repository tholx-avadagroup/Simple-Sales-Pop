import {
  getSettingViaShopId,
  initDefaultSetting,
  updateSetting
} from '../repositories/settingRepository';

/**
 * @param ctx
 * @returns {Promise<{shop, shopInfo: *}>}
 */
export const initialSetting = async shopId => {
  try {
    await initDefaultSetting(shopId);
  } catch (e) {
    console.error(e);
  }
};

export const getSettings = async ctx => {
  try {
    const {shop: shopId} = ctx.state.shopifySession;

    const settingValue = await getSettingViaShopId(shopId);

    ctx.body = {data: settingValue};
  } catch (error) {
    ctx.body = {};
  }
};

export async function updateOne(ctx) {
  try {
    const data = ctx.req.body;
    const {shop} = ctx.state.shopify;

    await updateSetting(shop, data);
    return (ctx.body = {success: true, message: 'Updated successfully!'});
  } catch (e) {
    console.error(e);
    return (ctx.body = {error: e.message});
  }
}
