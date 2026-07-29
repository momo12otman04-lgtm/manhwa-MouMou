import { getChapters, getPopularFromAllExtensions, listExtensions, searchInExtension } from './extensions/registry.js';

const state = {
  activeExtensionId: listExtensions()[0].id,
  selectedManga: null,
  chapters: [],
  query: ''
};

const app = document.querySelector('#app');

function mangaCard(manga) {
  return `
    <article class="manga-card" data-source-id="${manga.sourceId}" data-manga-id="${manga.id}">
      <img src="${manga.cover}" alt="غلاف ${manga.title}" loading="lazy" />
      <div class="manga-card__content">
        <div class="manga-card__meta">
          <span>${manga.sourceName}</span>
          <strong>★ ${manga.rating}</strong>
        </div>
        <h3>${manga.title}</h3>
        <p>${manga.description}</p>
        <div class="chips">${manga.genres.map((genre) => `<span>${genre}</span>`).join('')}</div>
        <small>${manga.status} · آخر فصل ${manga.latestChapter}</small>
      </div>
    </article>`;
}

function extensionButton(extension) {
  const isActive = extension.id === state.activeExtensionId;
  return `<button class="extension ${isActive ? 'extension--active' : ''}" data-extension-id="${extension.id}">
    <strong>${extension.name}</strong>
    <span>${extension.language.toUpperCase()} · v${extension.version}</span>
    <small>${extension.description}</small>
  </button>`;
}

function chapterList() {
  if (!state.selectedManga) {
    return '<p class="empty">اختر مانجا من المكتبة لعرض الفصول والقراءة التجريبية.</p>';
  }
  return `
    <div class="reader-head">
      <h2>${state.selectedManga.title}</h2>
      <span>${state.selectedManga.sourceName}</span>
    </div>
    <div class="chapters">
      ${state.chapters.map((chapter) => `
        <details>
          <summary>${chapter.title}<small>${chapter.releasedAt}</small></summary>
          <div class="pages">${chapter.pages.map((page) => `<p>${page}</p>`).join('')}</div>
        </details>`).join('')}
    </div>`;
}

async function loadManga() {
  const entries = state.query
    ? await searchInExtension(state.activeExtensionId, state.query)
    : await getPopularFromAllExtensions();
  render(entries);
}

function render(entries = []) {
  app.innerHTML = `
    <header class="hero">
      <nav>
        <div class="brand">MouMou Manga</div>
        <a href="#extensions">الإضافات</a>
        <a href="#library">المكتبة</a>
        <a href="#reader">القارئ</a>
      </nav>
      <section>
        <p class="eyebrow">قارئ مانجا بإضافات مستقلة</p>
        <h1>تطبيق مانجا عربي مستوحى من تجربة Tachiyomi</h1>
        <p>ثبّت مصادر متعددة، ابحث داخل كل إضافة، اعرض الفصول، وابدأ القراءة من واجهة واحدة سريعة ومتجاوبة.</p>
        <form id="search-form" class="search">
          <select id="source-select" aria-label="اختر الإضافة">
            ${listExtensions().map((extension) => `<option value="${extension.id}" ${extension.id === state.activeExtensionId ? 'selected' : ''}>${extension.name}</option>`).join('')}
          </select>
          <input id="search-input" value="${state.query}" placeholder="ابحث عن عنوان داخل الإضافة..." />
          <button>بحث</button>
        </form>
      </section>
    </header>
    <main>
      <section id="extensions" class="panel">
        <div class="section-title"><p>Extensions</p><h2>الإضافات المثبتة</h2></div>
        <div class="extension-grid">${listExtensions().map(extensionButton).join('')}</div>
      </section>
      <section id="library" class="panel">
        <div class="section-title"><p>Library</p><h2>${state.query ? 'نتائج البحث' : 'الأعمال الشائعة'}</h2></div>
        <div class="manga-grid">${entries.map(mangaCard).join('') || '<p class="empty">لا توجد نتائج مطابقة.</p>'}</div>
      </section>
      <section id="reader" class="panel reader">${chapterList()}</section>
    </main>`;
}

app.addEventListener('submit', async (event) => {
  if (event.target.id !== 'search-form') return;
  event.preventDefault();
  state.query = document.querySelector('#search-input').value;
  state.activeExtensionId = document.querySelector('#source-select').value;
  await loadManga();
});

app.addEventListener('click', async (event) => {
  const extensionButtonElement = event.target.closest('[data-extension-id]');
  const mangaCardElement = event.target.closest('[data-manga-id]');
  if (extensionButtonElement) {
    state.activeExtensionId = extensionButtonElement.dataset.extensionId;
    state.query = '';
    await loadManga();
  }
  if (mangaCardElement) {
    state.selectedManga = {
      id: mangaCardElement.dataset.mangaId,
      sourceId: mangaCardElement.dataset.sourceId,
      title: mangaCardElement.querySelector('h3').textContent,
      sourceName: mangaCardElement.querySelector('.manga-card__meta span').textContent
    };
    state.chapters = await getChapters(state.selectedManga.sourceId, state.selectedManga.id);
    await loadManga();
    document.querySelector('#reader').scrollIntoView({ behavior: 'smooth' });
  }
});

loadManga();
