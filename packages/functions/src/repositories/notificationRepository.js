import {Firestore} from 'firebase-admin/firestore';

const firebase = new Firestore();
/** @type CollectionReference */
const notificationsRef = firebase.collection('notifications');
export const addNotifications = async data => {
  const batch = firebase.batch();

  if (Array.isArray(data))
    for (const item of data) {
      if (!item.orderId) continue;

      const existing = await notificationsRef
        .where('orderId', '==', item.orderId)
        .limit(1)
        .get();

      if (!existing.empty) {
        continue;
      }

      const docRef = notificationsRef.doc();
      batch.set(docRef, item);
    }

  await batch.commit();
};

export const getNotificationsViaShopId = async ctx => {
  try {
    const shopId = ctx.state.shopify.shop;

    const {sort, limit} = ctx.query;

    const snapshot = await notificationsRef
      .where('shopId', '==', shopId)
      .orderBy('timestamp', sort)
      .limit(Number(limit))
      .get();

    if (snapshot.empty) {
      return [];
    }

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return data;
  } catch (e) {
    console.error(`Failed to get notifications for shopId :`, e);
    return [];
  }
};

export const getNotificationsStorefront = async shopId => {
  try {
    const snapshot = await notificationsRef
      .where('shopId', '==', shopId)
      .orderBy('timestamp', 'desc')
      .limit(10)
      .get();

    if (snapshot.empty) {
      return [];
    }

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return data;
  } catch (e) {
    console.error(`Failed to get notifications for shopId :`, e);
    return [];
  }
};
