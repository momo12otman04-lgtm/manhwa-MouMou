import arabicManhwa from './arabic-manhwa.js';
import worldManga from './world-manga.js';

const installedExtensions = [arabicManhwa, worldManga];

export function listExtensions() {
  return installedExtensions.map((extension) => extension.manifest);
}

export function getExtension(extensionId) {
  return installedExtensions.find((extension) => extension.manifest.id === extensionId) ?? installedExtensions[0];
}

export async function getPopularFromAllExtensions() {
  const groups = await Promise.all(
    installedExtensions.map(async (extension) => {
      const entries = await extension.popular();
      return entries.map((entry) => ({ ...entry, sourceId: extension.manifest.id, sourceName: extension.manifest.name }));
    })
  );
  return groups.flat().sort((first, second) => second.rating - first.rating);
}

export async function searchInExtension(extensionId, query) {
  const extension = getExtension(extensionId);
  const entries = await extension.search(query);
  return entries.map((entry) => ({ ...entry, sourceId: extension.manifest.id, sourceName: extension.manifest.name }));
}

export async function getChapters(extensionId, mangaId) {
  return getExtension(extensionId).chapters(mangaId);
}
