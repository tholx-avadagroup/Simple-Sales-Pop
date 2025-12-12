import {initDefaultSetting} from '../repositories/settingRepository';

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
