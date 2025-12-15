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
  const snapshot = await collection.where('shopId', '==', shopId).get();

  if (snapshot.size != 0) {
    return;
  }
  return await collection.add({...defaultSetting, shopId});
}

export async function getSettingViaShopId(shopId) {
  const snapshot = await collection
    .where('shopId', '==', shopId)
    .limit(1)
    .get();

  if (snapshot.empty) {
    const createdRef = await collection.add({
      ...defaultSetting,
      shopId
    });

    const createdDoc = await createdRef.get();

    return {
      id: createdDoc.id,
      ...createdDoc.data()
    };
  }

  const doc = snapshot.docs[0];

  return {
    id: doc.id,
    ...doc.data()
  };
}

export async function updateSetting(shopId, data) {
  const snapshot = await collection
    .where('shopId', '==', shopId)
    .limit(1)
    .get();

  if (snapshot.empty) return;

  const docRef = snapshot.docs[0].ref;
  return await docRef.update(data);
}
