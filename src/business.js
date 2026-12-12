export const phone = { label: '+383 48 884 220', href: 'tel:+38348884220' };
export const phones = [phone, { label: '+383 45 259 373', href: 'tel:+38345259373' }];
export const whatsapp = 'https://wa.me/38348884220';
export const address = 'Rr. Agim Ramadani, Ferizaj, Kosovë';
export const directions = 'https://maps.app.goo.gl/xc8qwDexQEGodsi78';

export const categories = [
  { id: 'kitchens', label: 'Kuzhina', image: '/img/thumbnails/kuzhina1.png' },
  { id: 'wardrobes', label: 'Garderoba', image: '/img/thumbnails/ormaniVogel.jpg' },
  { id: 'bedrooms', label: 'Dhoma gjumi', image: '/img/thumbnails/rajana.jpg' },
  { id: 'tvstands', label: 'Mobilje për TV', image: '/img/thumbnails/komoda2.jpg' },
];

export function quoteLink(project) {
  const intro = project
    ? `Përshëndetje! Po ju shkruaj për një ofertë për mobilje të ngjashme me projektin „${project}“.`
    : 'Përshëndetje! Do të doja një ofertë për mobilje me porosi.';
  return `${whatsapp}?text=${encodeURIComponent(`${intro}\n\nLloji i mobiljeve: \nQyteti: \nPërmasat e përafërta: \nDetaje të tjera: `)}`;
}
