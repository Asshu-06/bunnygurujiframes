import { describe, expect, it } from 'vitest';
import { orderMessage, buildWhatsAppUrl } from './whatsapp';
import type { CartLine } from '../state/StoreContext';

const exampleCustomer = { name: 'Asha Rao', mobile: '+91 9876543210', address: '12 Sample Street', city: 'Hyderabad', state: 'Telangana', pin: '500001', requirements: 'Please confirm gold finish.' };

describe('WhatsApp order handoff', () => {
  it('keeps different sizes of the same frame as separate order lines', () => {
    const cart: CartLine[] = [
      { lineId: 'royal-antique-frame::4x6', productId: 'royal-antique-frame', size: '4x6', quantity: 2 },
      { lineId: 'royal-antique-frame::8x10', productId: 'royal-antique-frame', size: '8x10', quantity: 1 },
    ];
    const message = orderMessage(cart, exampleCustomer);
    expect(message.match(/Product Name: Royal Antique Frame/g)).toHaveLength(2);
    expect(message).toContain('Selected Size: 4 × 6 inches');
    expect(message).toContain('Selected Size: 8 × 10 inches');
    expect(message).toContain('Total Quantity: 3');
    expect(message).toContain('Delivery Charges: To be confirmed');
  });

  it('labels unconfigured prices as Price on Request instead of zero', () => {
    const cart: CartLine[] = [{ lineId: 'classic-wooden-frame::5x7', productId: 'classic-wooden-frame', size: '5x7', quantity: 1 }];
    const message = orderMessage(cart, exampleCustomer);
    expect(message).toContain('Unit Price: Price on Request');
    expect(message).toContain('Order Subtotal: Price on Request');
    expect(message).not.toContain('₹0');
  });

  it('encodes the complete WhatsApp message as a URL query value', () => {
    const message = 'Hello Banny Guruji!\nSelected size: 4 × 6';
    const url = buildWhatsAppUrl(message);
    expect(url.startsWith('https://wa.me/916301254169?text=')).toBe(true);
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(message);
  });
});
