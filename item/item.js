const key = new URLSearchParams(location.search).get('id');
const entry = Object.hasOwn(entries, key) && entries[key];
const main = document.querySelector('main.entry');

if (entry) {
  document.title = entry.title + ' — Doublsb';
  main.innerHTML = entry.html;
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
  const group = key.split('/')[0];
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
