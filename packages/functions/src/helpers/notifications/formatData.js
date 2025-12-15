import {getShopByShopifyDomain} from '@avada/core';

export const prepareNotificationData = async (shopify, orders) => {
  const shopInfo = await shopify.shop.get();
  const domain = shopInfo.myshopify_domain || shopInfo.domain;
  const shopData = await getShopByShopifyDomain(domain);

  const data = await Promise.all(
    orders.map(async order => {
      const firstItem = order.line_items?.[0];

      let product = null;
      if (firstItem?.product_id) {
        try {
          product = await shopify.product.get(firstItem.product_id);
        } catch (err) {
          console.error('Failed to fetch product:', err);
        }
      }

      return {
        shopId: shopData.shopifyDomain,
        orderId: order.id,
        firstName: order.customer?.first_name || '',
        city: order.billing_address?.city || '',
        productName: firstItem?.title || '',
        country: order.billing_address?.country || '',
        productId: firstItem?.product_id || '',
        timestamp: order.processed_at,
        productImage:
          firstItem?.image?.src || product?.image?.src || product?.images?.[0]?.src || ''
      };
    })
  );

  return data;
};
