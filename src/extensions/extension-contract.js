/**
 * @typedef {Object} MangaSummary
 * @property {string} id
 * @property {string} title
 * @property {string} cover
 * @property {string[]} genres
 * @property {number} latestChapter
 * @property {string} status
 * @property {number} rating
 * @property {string} description
 *
 * @typedef {Object} MangaChapter
 * @property {string} id
 * @property {string} title
 * @property {string} releasedAt
 * @property {string[]} pages
 *
 * @typedef {Object} MangaExtension
 * @property {{id:string,name:string,language:string,version:string,author:string,description:string}} manifest
 * @property {() => Promise<MangaSummary[]>} popular
 * @property {(query:string) => Promise<MangaSummary[]>} search
 * @property {(mangaId:string) => Promise<MangaChapter[]>} chapters
 */

export function normalizeQuery(query) {
  return query.trim().toLocaleLowerCase('ar');
}

export function filterByTitle(items, query) {
  const normalizedQuery = normalizeQuery(query);
  if (!normalizedQuery) return items;
  return items.filter((item) => item.title.toLocaleLowerCase('ar').includes(normalizedQuery));
}
