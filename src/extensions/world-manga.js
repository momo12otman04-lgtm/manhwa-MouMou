import { filterByTitle } from './extension-contract.js';

const catalog = [
  {
    id: 'neon-shogun',
    title: 'Neon Shogun',
    cover: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=700&q=80',
    genres: ['Sci-Fi', 'Action'],
    latestChapter: 102,
    status: 'Ongoing',
    rating: 4.9,
    description: 'A cyber samurai protects a vertical city from rogue clans.'
  },
  {
    id: 'library-of-stars',
    title: 'Library of Stars',
    cover: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=80',
    genres: ['Fantasy', 'Slice of Life'],
    latestChapter: 22,
    status: 'Ongoing',
    rating: 4.5,
    description: 'A quiet librarian catalogs books that rewrite constellations.'
  }
];

export default {
  manifest: {
    id: 'world-manga',
    name: 'World Manga',
    language: 'en',
    version: '1.0.0',
    author: 'MouMou Team',
    description: 'Demo extension for international manga entries.'
  },
  async popular() {
    return catalog;
  },
  async search(query) {
    return filterByTitle(catalog, query);
  },
  async chapters(mangaId) {
    const manga = catalog.find((item) => item.id === mangaId);
    if (!manga) return [];
    return Array.from({ length: 6 }, (_, index) => ({
      id: `${mangaId}-${index + 1}`,
      title: `Chapter ${manga.latestChapter - index}`,
      releasedAt: `2026-07-${String(27 - index).padStart(2, '0')}`,
      pages: ['Cover page', 'Main story page', 'Cliffhanger page']
    }));
  }
};
