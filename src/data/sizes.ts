export type FrameSize = { id: string; label: string; widthIn: number; heightIn: number; displayWidth: number; displayHeight: number };

// Demonstration sizes only; replace this central list with confirmed sizes before production orders.
export const sizes: FrameSize[] = [
  { id: '4x6', label: '4 × 6 inches', widthIn: 4, heightIn: 6, displayWidth: 56, displayHeight: 84 },
  { id: '5x7', label: '5 × 7 inches', widthIn: 5, heightIn: 7, displayWidth: 61, displayHeight: 86 },
  { id: '8x10', label: '8 × 10 inches', widthIn: 8, heightIn: 10, displayWidth: 68, displayHeight: 85 },
  { id: '12x16', label: '12 × 16 inches', widthIn: 12, heightIn: 16, displayWidth: 76, displayHeight: 101 },
  { id: '16x20', label: '16 × 20 inches', widthIn: 16, heightIn: 20, displayWidth: 82, displayHeight: 103 },
  { id: '20x30', label: '20 × 30 inches', widthIn: 20, heightIn: 30, displayWidth: 86, displayHeight: 129 },
];

export const getSize = (id?: string) => sizes.find((size) => size.id === id);
