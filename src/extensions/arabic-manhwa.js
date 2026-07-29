import { filterByTitle } from './extension-contract.js';

const catalog = [
  {
    id: 'desert-blade',
    title: 'نصل الصحراء',
    cover: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=80',
    genres: ['أكشن', 'فانتازيا', 'مغامرة'],
    latestChapter: 48,
    status: 'مستمر',
    rating: 4.8,
    description: 'صياد شاب يكتشف بوابة قديمة تمنحه قوة حراس الرمال.'
  },
  {
    id: 'moon-apothecary',
    title: 'صيدلية القمر',
    cover: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=700&q=80',
    genres: ['دراما', 'غموض', 'تاريخي'],
    latestChapter: 31,
    status: 'مستمر',
    rating: 4.6,
    description: 'طبيبة موهوبة تحل ألغاز البلاط باستخدام وصفات نادرة.'
  },
  {
    id: 'steel-academy',
    title: 'أكاديمية الفولاذ',
    cover: 'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=700&q=80',
    genres: ['مدرسي', 'قتال', 'كوميديا'],
    latestChapter: 76,
    status: 'مستمر',
    rating: 4.4,
    description: 'طلاب مدرسة قتالية يتنافسون لصناعة أقوى نقابة أبطال.'
  }
];

export default {
  manifest: {
    id: 'arabic-manhwa',
    name: 'مانهوا عربي',
    language: 'ar',
    version: '1.0.0',
    author: 'MouMou Team',
    description: 'إضافة تجريبية تعرض كتالوج مانهوا عربي منسق.'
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
    return Array.from({ length: Math.min(manga.latestChapter, 8) }, (_, index) => {
      const chapterNumber = manga.latestChapter - index;
      return {
        id: `${mangaId}-${chapterNumber}`,
        title: `الفصل ${chapterNumber}`,
        releasedAt: `2026-07-${String(28 - index).padStart(2, '0')}`,
        pages: [
          `صفحة افتتاحية من ${manga.title}`,
          'لوحة أحداث رئيسية بجودة قراءة عالية',
          'نهاية الفصل مع زر الانتقال للفصل التالي'
        ]
      };
    });
  }
};
