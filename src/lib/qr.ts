/**
 * A shop QR code only says WHICH shop it is: stampmate://shop/<uuid>
 * It is public and is never proof of a purchase.
 */
const SHOP_QR = /^stampmate:\/\/shop\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

export function parseShopQr(data: string): string | null {
  const match = SHOP_QR.exec(data.trim());
  return match ? match[1].toLowerCase() : null;
}
