export type Category = { id: string; name: string; short: string; image: string; alt: string };
const asset = (id: string) => `/images/${id}`;

export const categories: Category[] = [
  { id: 'royal-photo-frames', name: 'Royal Photo Frames', short: 'Ornate & heirloom', image: asset('Ambedkar Death Anniversary 01.jpg.jpeg'), alt: 'Ornate antique gold photo frame' },
  { id: 'wooden-photo-frames', name: 'Wooden Photo Frames', short: 'Warm natural grain', image: asset('childrens day.jpg.jpeg'), alt: 'Classic wooden photo frame' },
  { id: 'golden-photo-frames', name: 'Golden Photo Frames', short: 'A touch of gold', image: asset('christmas design copy.jpg.jpeg'), alt: 'Refined gold photo frame' },
  { id: 'modern-photo-frames', name: 'Modern Photo Frames', short: 'Clean contemporary lines', image: asset('demi god copy.jpg.jpeg'), alt: 'Modern black photo frame' },
  { id: 'wall-photo-frames', name: 'Wall Photo Frames', short: 'Compose your own gallery', image: asset('independent day.jpg.jpeg'), alt: 'Gallery of frames on a wall' },
  { id: 'tabletop-photo-frames', name: 'Tabletop Photo Frames', short: 'Keep memories close', image: asset('Raksha Bandhan.jpg.jpeg'), alt: 'Gold tabletop photo frame' },
  { id: 'customized-photo-frames', name: 'Customized Photo Frames', short: 'Made personal', image: asset('engineers day copy.jpg.jpeg'), alt: 'Personalized keepsake photo frame' },
  { id: 'gift-collections', name: 'Gift Collections', short: 'For meaningful moments', image: asset('vinayaka chavithi 01.jpg.jpeg'), alt: 'Keepsake frame for a gift' },
];

export const getCategory = (id?: string) => categories.find((category) => category.id === id);
