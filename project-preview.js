let youtubeReady;
function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeReady) {
    youtubeReady = new Promise((resolve, reject) => {
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = () => {
        youtubeReady = null;
        script.remove();
        reject(new Error('YouTube player unavailable'));
      };
      document.head.append(script);
    });
  }
  return youtubeReady;
}

if (location.protocol !== 'file:' && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
  const nearby = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      nearby.disconnect();
      loadYouTube().catch(() => {});
    }
  }, {rootMargin:'250px'});
  for (const card of document.querySelectorAll('.project-work[data-video^="https://www.youtube.com/"]')) nearby.observe(card);
}

for (const card of document.querySelectorAll('.project-work')) {
  card.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try { sessionStorage.setItem('portfolio-next-entry', card.href); } catch {}
  });
  const cover = card.querySelector('.project-cover');
  let surface = cover;
  function positionPreview() {
    const rect = cover.getBoundingClientRect();
    const width = Math.min(rect.width * 1.65, innerWidth - 24, (innerHeight - 60) * 16 / 9);
    const height = width * 9 / 16 + 34;
    surface.style.width = width + 'px';
    surface.style.height = height + 'px';
    surface.style.left = Math.max(12, Math.min(innerWidth - width - 12, rect.left + (rect.width - width) / 2)) + 'px';
    surface.style.top = Math.max(12, Math.min(innerHeight - height - 12, rect.top + (rect.height - height) / 2)) + 'px';
  }
  function closePreview() {
    if (surface === cover) return;
    window.removeEventListener('scroll', positionPreview, true);
    window.removeEventListener('resize', positionPreview);
    surface.remove();
    surface = cover;
  }
  let cleanup;
  let active = false;

  function stop() {
    active = false;
    closePreview();
    cleanup?.();
    cleanup = null;
    card.classList.remove('show-description');
  }

  function start() {
    if (active) return;
    active = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      card.classList.add('show-description');
      return;
    }
    if (!card.classList.contains('featured-work')) {
      surface = document.createElement('div');
      surface.className = 'project-cover expanded-preview';
      surface.setAttribute('aria-hidden', 'true');
      for (const element of cover.querySelectorAll('img,h3')) surface.append(element.cloneNode(true));
      const count = card.querySelector('.article-count');
      if (count) surface.append(count.cloneNode(true));
      document.body.append(surface);
      positionPreview();
      window.addEventListener('scroll', positionPreview, true);
      window.addEventListener('resize', positionPreview);
    }
    if (!card.dataset.gif && !card.dataset.video) {
      if (surface === cover) card.classList.add('show-description');
      return;
    }
    function reveal(media) {
      if (!active || !media.isConnected) return;
      media.classList.add('playing');
      card.classList.remove('show-description');
    }
    function showVideo() {
      cleanup?.();
      cleanup = null;
      if (!card.dataset.video) {
        closePreview();
        card.classList.add('show-description');
        return;
      }
      const url = new URL(card.dataset.video, document.baseURI);
      const embedded = url.hostname === 'www.youtube.com';
      if (embedded && card.dataset.loadingGif && surface !== cover) {
        const poster = surface.querySelector('img');
        if (poster) poster.src = card.dataset.loadingGif;
      }
      const media = document.createElement(embedded ? 'iframe' : 'video');
      media.className = 'preview-media';
      media.tabIndex = -1;
      media.setAttribute('aria-hidden', 'true');
      function fallback() {
        if (!media.isConnected) return;
        cleanup();
        cleanup = null;
        if (surface === cover) card.classList.add('show-description');
      }
      // A file document has no HTTP referrer for the YouTube embed.
      if (embedded && location.protocol === 'file:') {
        const preview = new URL('http://127.0.0.1:8732/youtube-preview.html');
        preview.search = url.search;
        preview.hash = url.pathname.split('/').pop();
        function onPlayback(event) {
          if (event.origin === preview.origin && event.source === media.contentWindow &&
              event.data === 'preview-playing') reveal(media);
        }
        window.addEventListener('message', onPlayback);
        cleanup = () => {
          window.removeEventListener('message', onPlayback);
          media.remove();
        };
        media.allow = 'autoplay; encrypted-media';
        media.src = preview.href;
        surface.append(media);
        return;
      }
      let player;
      if (embedded) {
        for (const [key, value] of new URLSearchParams('autoplay=1&mute=1&playsinline=1&controls=0&enablejsapi=1')) {
          url.searchParams.set(key, value);
        }
        if (location.protocol !== 'file:') url.searchParams.set('origin', location.origin);
        media.allow = 'autoplay; encrypted-media';
        media.referrerPolicy = 'strict-origin-when-cross-origin';
        loadYouTube().then(api => {
          if (!media.isConnected) return;
          player = new api.Player(media, {events:{
            onReady: event => {
              if (!media.isConnected) return;
              event.target.mute();
              event.target.playVideo();
            },
            onStateChange: event => {
              if (event.data === api.PlayerState.PLAYING) reveal(media);
            },
            onError: fallback,
            onAutoplayBlocked: fallback
          }});
        }).catch(fallback);
      } else {
        media.muted = true;
        media.loop = true;
        media.playsInline = true;
        media.onplaying = () => reveal(media);
      }
      cleanup = () => {
        media.onerror = media.onplaying = null;
        player?.destroy();
        if (!embedded) media.pause();
        media.remove();
      };
      media.onerror = fallback;
      media.src = url.href;
      surface.append(media);
      if (!embedded) media.play().catch(fallback);
    }
    if (card.dataset.gif) {
      const image = new Image();
      image.alt = '';
      image.className = 'preview-media';
      cleanup = () => { image.onload = image.onerror = null; image.remove(); };
      image.onload = () => reveal(image);
      image.onerror = showVideo;
      surface.append(image);
      image.src = card.dataset.gif;
    } else {
      showVideo();
    }
  }

  card.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') start(); });
  card.addEventListener('pointerleave', () => { if (!card.matches(':focus-visible')) stop(); });
  card.addEventListener('focus', () => { if (card.matches(':focus-visible')) start(); });
  card.addEventListener('blur', stop);
}

for (const row of document.querySelectorAll('.company-row')) {
  const rail = row.querySelector('.rail');
  if (!rail) continue;
  const duration = rail.querySelector('.duration-badge');
  const segment = rail.firstElementChild;
  const [start, end] = row.querySelectorAll('.readout span');
  let hovered, focused, lastCard;
  function draw() {
    const card = hovered || focused;
    start.textContent = end.textContent = duration.textContent = '';
    segment.removeAttribute('style');
    const changed = card !== lastCard;
    lastCard = card;
    if (!card?.dataset.start) return;
    segment.style.left = card.dataset.offset;
    segment.style.width = card.dataset.length;
    if (changed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const animation of segment.getAnimations()) animation.cancel();
      segment.animate([{clipPath:'inset(-10px 100% -2px 0)', opacity:0.4},
                       {clipPath:'inset(-10px 0% -2px 0)', opacity:1}],
                      {duration:230, easing:'ease-out'});
    }
    const width = rail.getBoundingClientRect().width;
    const x = width * parseFloat(card.dataset.offset) / 100;
    const y = x + width * parseFloat(card.dataset.length) / 100;
    function place(label, center) {
      const left = Math.max(0, Math.min(width - label.offsetWidth, center - label.offsetWidth / 2));
      label.style.left = left + 'px';
      return left;
    }
    duration.textContent = card.dataset.duration;
    place(duration, (x + y) / 2);
    if (matchMedia('(min-width:651px)').matches) {
      start.style.left = '0px';
      start.textContent = card.dataset.start + ' – ' + card.dataset.end;
      return;
    }
    start.textContent = card.dataset.start;
    end.textContent = card.dataset.end;
    const left = place(start, x);
    if (place(end, y) < left + start.offsetWidth + 5) {
      end.textContent = '';
      start.textContent += ' – ' + card.dataset.end;
      place(start, (x + y) / 2);
    }
  }
  for (const card of row.querySelectorAll('.project-work')) {
    card.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { hovered = card; draw(); } });
    card.addEventListener('pointerleave', () => { hovered = null; draw(); });
    card.addEventListener('focus', () => { if (card.matches(':focus-visible')) { focused = card; draw(); } });
    card.addEventListener('blur', () => { focused = null; draw(); });
  }
  new ResizeObserver(draw).observe(rail);
}
