const key = new URLSearchParams(location.search).get('id');
const entry = Object.hasOwn(entries, key) && entries[key];
const main = document.querySelector('main.entry');

const projectDestinations = {
  'store.steampowered.com': 'Steam 상점',
  'store.onstove.com': '스토브 상점',
  'play.google.com': 'Google Play',
  'apps.apple.com': 'App Store',
  'wadiz.kr': '와디즈 펀딩',
  'tumblbug.com': '텀블벅 펀딩',
};
const destinations = {
  ...projectDestinations,
  'youtube.com': 'YouTube 영상',
  'youtu.be': 'YouTube 영상',
  'github.com': 'GitHub',
};

function youtubeEmbed(link) {
  if (!['http:', 'https:'].includes(link.protocol)) return;
  const host = link.hostname.replace(/^www\./, '');
  const params = new URLSearchParams(link.search);
  let id;
  if (host === 'youtu.be') {
    id = link.pathname.slice(1);
  } else if (['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'].includes(host)) {
    id = link.pathname === '/watch' ? params.get('v') :
      link.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)\/?$/)?.[1];
  }
  if (!id || !/^[\w-]{11}$/.test(id)) return;
  const time = params.get('start') || params.get('t') || '';
  const parts = time.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  const start = parts && (Number(parts[1] || 0) * 3600 + Number(parts[2] || 0) * 60 + Number(parts[3] || 0));
  return 'https://www.youtube-nocookie.com/embed/' + id + (start ? '?start=' + start : '');
}

function embedBodyVideos(root) {
  const body = root.matches('.body') ? root : root.querySelector('.body');
  if (!body) return;
  const trailer = root.querySelector('iframe[data-youtube]')?.dataset.youtube;
  const seen = new Set();
  for (const paragraph of body.querySelectorAll('p')) {
    const text = paragraph.textContent.trim();
    if (!paragraph.children.length && /^https?:\/\/\S+$/.test(text)) {
      const link = document.createElement('a');
      link.href = link.textContent = text;
      if (youtubeEmbed(link)) paragraph.replaceChildren(link);
    }
    for (const link of paragraph.querySelectorAll('a[href]')) {
      const src = youtubeEmbed(link);
      if (!src || link.closest('code')) continue;
      const label = link.textContent.trim();
      if (trailer?.includes(new URL(src).pathname) ||
          (label === '영상 보기' && root.querySelector('video.entry-media'))) continue;
      if (seen.has(src)) {
        if (text === label && label === '원본 콘텐츠 보기' && paragraph.childElementCount === 1) paragraph.remove();
        continue;
      }
      seen.add(src);
      const frame = document.createElement('iframe');
      frame.title = label && label !== link.href ? label : 'YouTube 영상';
      frame.loading = 'lazy';
      frame.allowFullscreen = true;
      frame.style.cssText = 'display:block;width:100%;aspect-ratio:16/9;border:0;margin:1em auto';
      frame.src = src;
      paragraph.append(frame);
    }
  }
}

function prepareContentLinks(root) {
  embedBodyVideos(root);
  const toc = root.querySelector('.toc');
  if (toc) {
    toc.id = 'article-toc';
    toc.tabIndex = -1;
    for (const item of toc.querySelectorAll('a[href^="#"]')) {
      const heading = document.getElementById(decodeURIComponent(item.hash.slice(1)));
      if (!heading || !root.contains(heading) || heading.querySelector('a')) continue;
      const back = document.createElement('a');
      back.href = '#' + toc.id;
      back.className = 'toc-return';
      back.title = '목차로 돌아가기';
      back.addEventListener('click', event => {
        if (getComputedStyle(toc).position !== 'fixed') return;
        event.preventDefault();
        item.focus({preventScroll: true});
        item.scrollIntoView({block: 'nearest'});
      });
      back.append(...heading.childNodes);
      heading.append(back);
    }
  }
  for (const link of root.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      // Embedded headings disappear when readers switch articles.
      if (root.closest('.related-reader')) {
        link.addEventListener('click', event => {
          if (event.defaultPrevented) return;
          const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
          if (!heading || !root.contains(heading)) return;
          event.preventDefault();
          heading.tabIndex = -1;
          heading.focus({preventScroll: true});
          heading.scrollIntoView();
        });
      }
      continue;
    }
    if (!['http:', 'https:', 'file:'].includes(link.protocol)) continue;
    const service = destinations[link.hostname.replace(/^www\./, '')];
    const text = link.textContent.trim();
    if (service && !link.children.length && link.closest('.body')) {
      const generic = ['공식 페이지', '영상 보기', href, link.href].includes(text);
      if (generic) link.textContent = service;
      if (generic || text === service || link.parentElement.textContent.trim() === text) {
        link.classList.add('destination');
      }
    }
    link.target = '_blank';
    link.relList.add('noopener', 'noreferrer');
    link.title = service ? service + ' · 새 창에서 열기' : '새 창에서 열기';
  }
}

if (entry) {
  document.title = entry.title + ' — Doublsb';
  main.innerHTML = entry.html;
  prepareContentLinks(main);
  const propertiesPanel = main.querySelector('.entry-properties');
  const group = key.split('/')[0];
  if (['projects', 'personal'].includes(group) && propertiesPanel) {
    const shortcuts = document.createElement('div');
    shortcuts.className = 'project-shortcuts';
    const standalone = new Set();
    for (const paragraph of main.querySelectorAll(':scope > .body > p')) {
      const links = Array.from(paragraph.querySelectorAll('a[href]'));
      if (!links.length || links.some(link => link.target !== '_blank' || !link.textContent.trim())) continue;
      if (paragraph.querySelector('img, video, iframe')) continue;
      const context = paragraph.cloneNode(true);
      context.querySelectorAll('a[href]').forEach(link => link.remove());
      if (/^[\s·|]*$/.test(context.textContent)) standalone.add(paragraph);
    }
    const seen = new Set();
    const hasPlayer = main.querySelector('video.entry-media, .entry-video');
    for (const link of main.querySelectorAll('.body a[href]')) {
      const host = link.hostname.replace(/^www\./, '');
      if (hasPlayer && standalone.has(link.closest('p')) &&
          ['youtube.com', 'm.youtube.com', 'youtu.be'].includes(host)) continue;
      const label = projectDestinations[host] ||
        (standalone.has(link.closest('p')) && link.textContent.trim());
      if (!label || seen.has(link.href)) continue;
      seen.add(link.href);
      const shortcut = link.cloneNode(false);
      shortcut.textContent = label;
      shortcut.className = 'destination';
      shortcuts.append(shortcut);
    }
    standalone.forEach(paragraph => paragraph.remove());
    if (shortcuts.childElementCount) {
      propertiesPanel.append(shortcuts);
      for (const link of main.querySelectorAll('.body a[href]')) {
        if (seen.has(link.href)) link.replaceWith(...link.childNodes);
      }
    }
  }
  const properties = main.querySelector('.entry-properties details');
  if (properties) {
    const wide = matchMedia('(min-width:1100px)');
    properties.open = wide.matches;
    wide.addEventListener('change', event => { properties.open = event.matches; });
  }
  const frame = main.querySelector('iframe[data-youtube]');
  if (frame) {
    const video = new URL(frame.dataset.youtube);
    const poster = frame.parentElement.querySelector('.entry-poster');
    if (location.protocol === 'file:') {
      const localPlayer = new URL('http://127.0.0.1:8732/youtube-preview.html');
      localPlayer.search = video.search;
      localPlayer.searchParams.set('detail', '1');
      localPlayer.hash = video.pathname.split('/').pop();
      function ready(event) {
        if (event.source !== frame.contentWindow || event.origin !== localPlayer.origin || event.data !== 'detail-ready') return;
        poster?.remove();
        window.removeEventListener('message', ready);
      }
      window.addEventListener('message', ready);
      frame.src = localPlayer.href;
    } else {
      frame.addEventListener('load', () => poster?.remove(), {once:true});
      video.searchParams.set('autoplay', '1');
      video.searchParams.set('mute', '1');
      video.searchParams.set('playsinline', '1');
      frame.src = video.href;
    }
  }
  const back = document.createElement('a');
  back.className = 'entry-back';
  back.href = '../index.html#' + group;
  back.setAttribute('aria-label', '뒤로가기');
  back.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6-6-6 6 6 6"/></svg>';
  const identity = document.createElement('div');
  identity.className = 'entry-navigation';
  main.prepend(identity);
  identity.append(back);
  let fromPortfolio = history.state?.fromPortfolio === true ||
    Boolean(document.referrer && new URL(document.referrer).origin === location.origin);
  try {
    if (sessionStorage.getItem('portfolio-next-entry') === location.href) {
      fromPortfolio = true;
      sessionStorage.removeItem('portfolio-next-entry');
      history.replaceState({...history.state, fromPortfolio}, '');
    }
  } catch {}
  back.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !fromPortfolio || history.length <= 1) return;
    event.preventDefault();
    history.back();
  });
} else {
  document.title = '글을 찾을 수 없습니다 — Doublsb';
  main.innerHTML = '<h1>글을 찾을 수 없습니다</h1><a href="../index.html">홈으로 돌아가기</a>';
}

const player = main.querySelector('video.entry-media, .entry-video');
if (player) {
  const slot = document.createElement('div');
  slot.className = 'entry-player-slot';
  player.before(slot);
  slot.append(player);
  const close = document.createElement('button');
  close.className = 'entry-player-close';
  close.type = 'button';
  close.setAttribute('aria-label', '작은 플레이어 닫기');
  close.textContent = '×';
  slot.append(close);

  let dismissed = false;
  close.addEventListener('click', () => {
    dismissed = true;
    slot.classList.remove('floating');
  });
  const header = document.querySelector('header');
  let observer;
  function observeSlot() {
    observer?.disconnect();
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) dismissed = false;
      slot.classList.toggle('floating', !dismissed && !entry.isIntersecting &&
        entry.boundingClientRect.bottom <= header.getBoundingClientRect().bottom);
    }, {rootMargin:'-' + header.offsetHeight + 'px 0px 0px 0px'});
    observer.observe(slot);
  }
  new ResizeObserver(observeSlot).observe(header);
}

const viewer = document.createElement('dialog');
viewer.className = 'photo-viewer';
viewer.setAttribute('aria-label', '사진 원본 보기');
viewer.innerHTML = `
  <div class="photo-toolbar">
    <span></span>
    <button type="button" aria-pressed="false">화면에 맞추기</button>
    <button type="button" aria-label="사진 닫기" autofocus>×</button>
  </div>
  <div class="photo-canvas" tabindex="0"><img alt=""></div>`;
document.body.append(viewer);
const canvas = viewer.querySelector('.photo-canvas');
const original = canvas.querySelector('img');
const [fit, closeViewer] = viewer.querySelectorAll('button');
function setFit(enabled) {
  canvas.classList.toggle('fit', enabled);
  fit.setAttribute('aria-pressed', String(enabled));
  fit.textContent = enabled ? '원본 크기' : '화면에 맞추기';
  if (document.documentElement.lang === 'en') localize(fit);
  canvas.scrollTo(0, 0);
}
fit.addEventListener('click', () => setFit(!canvas.classList.contains('fit')));
closeViewer.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer || event.target === canvas) viewer.close();
});
viewer.addEventListener('close', () => {
  if (!viewer.open) original.removeAttribute('src');
});

function enablePhotoViewer(photo) {
  if (photo.closest('a,button')) return;
  photo.tabIndex = 0;
  photo.setAttribute('role', 'button');
  photo.setAttribute('aria-haspopup', 'dialog');
  photo.setAttribute('aria-label', (photo.alt || '사진') + ' 원본 보기');
  photo.addEventListener('click', () => {
    if (!photo.naturalWidth) return;
    original.src = photo.currentSrc;
    original.alt = photo.alt;
    viewer.querySelector('span').textContent = photo.naturalWidth + ' × ' + photo.naturalHeight;
    viewer.showModal();
    setFit(false);
    fit.hidden = photo.naturalWidth <= canvas.clientWidth && photo.naturalHeight <= canvas.clientHeight;
  });
  photo.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      photo.click();
    }
  });
}
main.querySelectorAll('img.entry-header-image, img.entry-media').forEach(enablePhotoViewer);

function arrangePhotos(body) {
  body.querySelectorAll('img').forEach(enablePhotoViewer);
  for (const paragraph of body.querySelectorAll(':scope > p')) {
    if (paragraph.textContent.trim() || !paragraph.querySelector('img') ||
        paragraph.querySelector(':not(img,br)')) continue;
    paragraph.querySelectorAll('br').forEach(br => br.remove());
    const previous = paragraph.previousElementSibling;
    if (previous?.classList.contains('photo-row')) {
      previous.append(...paragraph.children);
      paragraph.remove();
    } else {
      paragraph.classList.add('photo-row');
    }
  }
  // Enlarge small captures without stretching icons to the full article width.
  for (const img of body.querySelectorAll('.photo-row > img')) {
    const sizePhoto = () => {
      if (!img.naturalWidth) return;
      if (img.naturalWidth < 480) {
        img.style.setProperty('--photo-preferred', Math.min(480, Math.round(img.naturalWidth * 1.6)) + 'px');
      }
      const ratio = img.naturalWidth / img.naturalHeight;
      if (Math.abs(ratio - 16 / 9) < 0.05 || Math.abs(ratio - 16 / 10) < 0.05) {
        img.classList.add('wide-photo');
      }
    };
    if (img.complete) sizePhoto();
    else img.addEventListener('load', sizePhoto, {once:true});
  }
}

if (entry?.related) {
  const summary = main.querySelector(':scope > .body');
  const reader = document.createElement('article');
  reader.className = 'related-reader';
  reader.hidden = true;
  const pages = [['', '요약'], ...Object.entries(entry.related)];

  function createMenu(label) {
    const menu = document.createElement('div');
    menu.className = 'related-menu';
    menu.setAttribute('role', 'group');
    menu.setAttribute('aria-label', label);
    pages.forEach(([, title], index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = title;
      button.setAttribute('aria-pressed', index === 0);
      button.addEventListener('click', () => selectPage(index));
      menu.append(button);
    });
    return menu;
  }

  const side = createMenu('프로젝트 목차');
  const bottom = createMenu('관련 아티클');
  main.querySelector('.entry-properties').append(side);
  main.append(bottom, reader);

  function selectPage(index) {
    for (const menu of [side, bottom]) {
      Array.from(menu.children).forEach((button, i) => {
        button.setAttribute('aria-pressed', i === index);
      });
    }
    summary.hidden = index !== 0;
    reader.hidden = index === 0;
    reader.replaceChildren();
    if (!index) {
      window.scrollTo(0, 0);
      return;
    }

    const [slug, label] = pages[index];
    const template = document.createElement('template');
    template.innerHTML = entries['articles/' + slug].html;
    const body = template.content.querySelector('.body');
    body.querySelectorAll('img').forEach(image => image.loading = 'lazy');
    const title = document.createElement('h2');
    title.textContent = label;
    reader.append(title, body);
    prepareContentLinks(body);
    prepareArticle(body, 'articles/' + slug);
    localize(reader);
    if (bottom.offsetHeight) {
      bottom.scrollIntoView();
    } else {
      side.children[index].focus({preventScroll: true});
      reader.scrollIntoView();
    }
  }
}

const initialBody = main.querySelector(':scope > .body');
function prepareArticle(body, id) {
  // These articles use preformatted blocks for prose and prompts.
  if (['articles/devlog-191', 'articles/devlog-190', 'articles/devlog-186'].includes(id)) {
    body.querySelectorAll('pre').forEach(block => block.classList.add('translated-notes'));
  }
  arrangePhotos(body);
}
if (initialBody) prepareArticle(initialBody, key);
