export const featuredProject = { id: 'rajana', category: 'bedrooms', title: 'Dhomë gjumi Rajana', cover: '/img/thumbnails/rajana.jpg', photos: ['/img/web/rajana.jpg', '/img/web/rajana2.jpg'] };

export const projects = [
  { id: 'kuzhine-tone-te-celeta', category: 'kitchens', title: 'Në tone të çelëta', photos: ['/img/concept/kitchen.jpg'] },
  { id: 'kuzhine-dru-i-erret', category: 'kitchens', title: 'Në dru të errët', photos: ['/img/concept/hero.jpg'] },
  { id: 'kuzhine-e-bardhe', category: 'kitchens', title: 'Kuzhinë e bardhë minimaliste', cover: '/img/thumbnails/kuzhina1.png', photos: ['/img/web/kuzhina1.jpg'] },
  { id: 'dhome-gjumi-me-ndricim', category: 'bedrooms', title: 'Dhomë gjumi me garderobë të integruar', cover: '/img/thumbnails/bg.jpg', width: 2048, photos: ['/img/bg.jpg', '/img/thumbnails/culi4.jpg'] },
  { id: 'komode-me-panele', category: 'tvstands', title: 'Komodë për TV me panele vertikale', cover: '/img/thumbnails/komoda2.jpg', width: 1600, photos: ['/img/komoda2.jpg'] },
  { id: 'garderobe-me-vitrine', category: 'wardrobes', title: 'Garderobë e bardhë me vitrinë', photos: ['/img/thumbnails/ormaniVogel.jpg'] },
  { id: 'kuzhine-me-dru', category: 'kitchens', title: 'Kuzhinë me dekor druri', photos: ['/img/thumbnails/kuzhina2.jpg'] },
  featuredProject,
  { id: 'garderobe-bezhe', category: 'wardrobes', title: 'Garderobë bezhë me dyer të plota', photos: ['/img/thumbnails/ormani.jpg'] },
  { id: 'kuzhine-me-fronte-bezhe', category: 'kitchens', title: 'Kuzhinë me fronte bezhë', photos: ['/img/thumbnails/kuzhina3.jpg'] },
  { id: 'dhome-me-dy-krevate', category: 'bedrooms', title: 'Dhomë gjumi me dy krevate', cover: '/img/thumbnails/omeri.jpg', photos: ['/img/web/omeri.jpg', '/img/thumbnails/omeri2.jpg'] },
];

export function projectHref({ id, category }) {
  return `/gallery?cat=${category}&project=${id}`;
}
