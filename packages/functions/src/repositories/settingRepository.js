import {Firestore} from '@google-cloud/firestore';

const defaultSetting = {
  position: 'bottom-left',
  hideTimeAgo: false,
  truncateProductName: false,
  displayDuration: 3,
  firstDelay: 5,
  popsInterval: 2,
  maxPopsDisplay: 10,
  includedUrls: '',
  excludedUrls: '',
  allowShow: 'all'
};

const firestore = new Firestore();
/** @type CollectionReference */
const collection = firestore.collection('settings');

/**
 * @param id
 * @returns {Promise<{Shop}>}
 */
export async function initDefaultSetting(shopId) {
  const snapshot = collection.where('shopId', '==', shopId).get();
  if (!snapshot.isEmpty) {
    return;
  }
  return await collection.add({...defaultSetting, shopId});
}
