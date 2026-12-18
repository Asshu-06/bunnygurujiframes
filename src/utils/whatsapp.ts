import { BUSINESS } from '../config/business';
import { getPrice, getPriceLabel, getProduct } from '../data/products';
import type { CartLine } from '../state/StoreContext';

export function buildWhatsAppUrl(message: string) {
  return `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string) {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function productInquiry(productId: string, size?: string) {
  const product = getProduct(productId);
  if (!product) return;
  const message = `Hello Banny Guruji!\n\nI would like to know more about this photo frame.\n\nProduct: ${product.name}\nProduct ID: ${product.id}\nSelected Size: ${size || 'Please advise'}\nColour: ${product.color}\nPrice: ${getPriceLabel(getPrice(product, size))}\n\nPlease confirm availability, price and delivery charges.\n\nThank you!`;
  openWhatsApp(message);
}

export function orderMessage(lines: CartLine[], customer: {
  name: string; mobile: string; address: string; city: string; state: string; pin: string; requirements: string;
}) {
  const entries = lines.map((line) => {
    const product = getProduct(line.productId);
    if (!product) return '';
    const unitPrice = getPrice(product, line.size);
    const lineTotal = unitPrice === undefined ? 'Price on Request' : `₹${(unitPrice * line.quantity).toLocaleString('en-IN')}`;
    return [
      `Product Name: ${product.name}`,
      `Product ID: ${product.id}`,
      `Selected Size: ${line.size.replace('x', ' × ')} inches`,
      `Colour: ${product.color}`,
      `Quantity: ${line.quantity}`,
      `Unit Price: ${getPriceLabel(unitPrice)}`,
      `Subtotal: ${lineTotal}`,
    ].join('\n');
  }).filter(Boolean);
  const totalQuantity = lines.reduce((sum, line) => sum + line.quantity, 0);
  const numericLines = lines.map((line) => {
    const product = getProduct(line.productId);
    const price = product ? getPrice(product, line.size) : undefined;
    return price === undefined ? undefined : price * line.quantity;
  });
  const subtotal = numericLines.some((value) => value === undefined)
    ? 'Price on Request'
    : `₹${numericLines.reduce<number>((sum, value) => sum + (value || 0), 0).toLocaleString('en-IN')}`;

  return [
    'Hello Banny Guruji!', '', 'I would like to place an order.', '', 'ORDER DETAILS', '',
    entries.join('\n\n'), '', 'ORDER SUMMARY', '',
    `Total Quantity: ${totalQuantity}`,
    `Order Subtotal: ${subtotal}`,
    'Delivery Charges: To be confirmed', '',
    'CUSTOMER DETAILS', '',
    `Name: ${customer.name}`,
    `Mobile Number: ${customer.mobile}`,
    `Delivery Address: ${customer.address}`,
    `City: ${customer.city}`,
    `State: ${customer.state}`,
    `PIN Code: ${customer.pin}`,
    `Additional Requirements: ${customer.requirements || 'None'}`, '',
    'Please confirm availability, payment details and delivery charges.', '', 'Thank you!',
  ].join('\n');
}
