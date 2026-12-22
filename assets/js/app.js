(() => {
  'use strict';

  const config = window.INVITATION_CONFIG;
  if (!config) {
    console.error('INVITATION_CONFIG missing: load config.js before app.js');
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const EVENT_ICONS = {
    ganesh:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20h16l-2 15a6 6 0 0 1-12 0l-2-15Z"/><path d="M15 20c0-2.2 1.8-4 4-4h10c2.2 0 4 1.8 4 4"/><path d="M24 16c-3-4.5-2-9 0-11 2 2 3 6.5 0 11Z"/><path d="M20 16c-4-2-6.5-5-6.5-8 3 0 5.5 2 6.5 8Z"/><path d="M28 16c4-2 6.5-5 6.5-8-3 0-5.5 2-6.5 8Z"/><path d="M19 41h10"/></svg>',
    havan:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 9c3.5 4.2 5 7.4 5 10.5a5 5 0 0 1-10 0C19 16.4 20.5 13.2 24 9Z"/><path d="M12 27h24l-3 9H15l-3-9Z"/><path d="M10 27h28"/><path d="M14 40h20"/></svg>',
    dinner:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="25" r="12"/><circle cx="24" cy="25" r="7.5"/><path d="M9 13v22"/><path d="M7 13v6a2 2 0 0 0 4 0v-6"/><path d="M39 13v22"/><path d="M39 13c2.5 2 2.5 7 0 9"/></svg>',
    garba:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 8v6"/><path d="M17 15c2.5-2 11.5-2 14 0l3 14c-6 3-14 3-20 0l3-14Z"/><path d="M17 22c4.5 2 9.5 2 14 0"/><path d="M14 36c3-2 17-2 20 0"/><circle cx="14" cy="14" r="1.5"/><circle cx="34" cy="14" r="1.5"/></svg>',
    haldi:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 24h24a12 12 0 0 1-24 0Z"/><path d="M15 24c1-4 4.5-6.5 9-6.5s8 2.5 9 6.5"/><path d="M24 11c2.5 2 3.2 4.3 0 6.5-3.2-2.2-2.5-4.5 0-6.5Z"/><path d="M18 13c2 .6 3.3 2.2 3.5 4.2-2.1-.2-3.5-1.6-3.5-4.2Z"/><path d="M30 13c-2 .6-3.3 2.2-3.5 4.2 2.1-.2 3.5-1.6 3.5-4.2Z"/><path d="M18 39h12"/></svg>',
    baarat:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 10v30"/><path d="M9 24a15 12 0 0 1 30 0"/><path d="M9 24c2.5 2.2 5 2.2 7.5 0 2.5 2.2 5 2.2 7.5 0 2.5 2.2 5 2.2 7.5 0 2.5 2.2 5 2.2 7.5 0"/><path d="M16 14.5l8 9.5 8-9.5"/><circle cx="24" cy="9" r="1.8"/></svg>',
    rings:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="19" cy="29" r="10"/><circle cx="29" cy="29" r="10"/><path d="M29 15.5l-3-3.5 3-3 3 3z"/></svg>',
    valima:
      '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 33h26"/><path d="M13 33a11 11 0 0 1 22 0"/><path d="M24 18v4"/><circle cx="24" cy="15.5" r="2.5"/><path d="M9 37h30"/></svg>',
  };

  const CALENDAR_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17"/><path d="M8 3.2v3.6M16 3.2v3.6"/></svg>';

  function applyTheme() {
    if (!config.theme) return;
    const rootStyle = document.documentElement.style;
    for (const [key, value] of Object.entries(config.theme)) {
      if (typeof value === 'string') {
        rootStyle.setProperty(`--${key}`, value);
      }
    }
  }

  function bindObject(obj, prefix = '') {
    if (!obj) return;
    for (const [key, value] of Object.entries(obj)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        bindObject(value, path);
      } else if (typeof value === 'string') {
        $$(`[data-bind="${path}"]`).forEach((el) => {
          el.textContent = value;
        });
      }
    }
  }

  function formatSplitName(fullName) {
    const parts = String(fullName || '').trim().split(/\s+/);
    if (parts.length <= 1) return parts[0] || '';
    return `${parts[0]} <span>${parts.slice(1).join(' ')}</span>`;
  }

  function firstName(fullName) {
    return String(fullName || '').trim().split(/\s+/)[0] || '';
  }

  function populateBindings() {
    applyTheme();
    bindObject(config.copy, 'copy');
    bindObject(config.couple, 'couple');
    bindObject(config.wedding, 'wedding');
    bindObject(config.venue, 'venue');
    bindObject(config.dressCode, 'dressCode');

    const brideEl = $('#brideName');
    const groomEl = $('#groomName');
    if (brideEl) brideEl.innerHTML = formatSplitName(config.couple?.bride?.name);
    if (groomEl) groomEl.innerHTML = formatSplitName(config.couple?.groom?.name);

    const coupleDisplay = `${firstName(config.couple?.bride?.name)} <span>&amp;</span> ${firstName(config.couple?.groom?.name)}`;
    const welcomeSig = $('#welcomeSignature');
    const closingNames = $('#closingNames');
    if (welcomeSig) welcomeSig.innerHTML = coupleDisplay;
    if (closingNames) closingNames.innerHTML = coupleDisplay;

    const closingDetails = $('#closingDetails');
    if (closingDetails && config.wedding) {
      closingDetails.textContent = `${config.wedding.date} · ${config.wedding.day} · ${config.wedding.time}`;
    }

    const mapLink = $('#mapLink');
    if (mapLink && config.venue?.mapUrl) {
      mapLink.href = config.venue.mapUrl;
    }

    const videoEl = $('#introVideo');
    const videoSource = $('#introVideoSource');
    if (videoSource && config.media?.introVideo) {
      videoSource.src = config.media.introVideo;
      if (videoEl) videoEl.load();
    }
    if (videoEl && config.media?.introPoster) {
      videoEl.poster = config.media.introPoster;
    }

    const audioEl = $('#backgroundMusic');
    if (audioEl && config.media?.music) {
      audioEl.src = config.media.music;
      audioEl.volume = 0.22;
    }

    if (config.site?.title) {
      document.title = config.site.title;
    }
  }

  function startMusic() {
    const audioEl = $('#backgroundMusic');
    const toggleBtn = $('#musicToggle');
    const labelEl = $('#musicLabel');
    if (!audioEl || !audioEl.src) return;

    audioEl.volume = 0.22;
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          toggleBtn?.classList.add('is-playing');
          if (labelEl) labelEl.textContent = 'Playing';
        })
        .catch(() => {
          toggleBtn?.classList.remove('is-playing');
          if (labelEl) labelEl.textContent = 'Music';
        });
    }
  }

  function initHero() {
    const hero = $('#hero');
    const video = $('#introVideo');
    const body = document.body;
    if (!hero) return;

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    const keepAtTop = () => {
      if (body.classList.contains('intro-locked')) {
        window.scrollTo(0, 0);
      }
    };
    keepAtTop();
    window.addEventListener('load', keepAtTop);
    window.addEventListener('pageshow', keepAtTop);

    const openLabel = $('.opening-label', hero);
    if (openLabel) openLabel.textContent = 'Open Invitation';

    const openInvitation = () => {
      if (hero.classList.contains('is-open')) return;
      hero.classList.remove('is-closed');
      hero.classList.add('is-open');
      body.classList.remove('intro-locked');
      hero.removeAttribute('role');
      hero.removeAttribute('tabindex');
      hero.removeAttribute('aria-label');

      if (video) {
        video.currentTime = 0;
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
      startMusic();
    };

    hero.addEventListener('click', openInvitation);
    hero.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openInvitation();
      }
    });
  }

  function launchPetals() {
    const container = document.createElement('div');
    container.className = 'petal-shower';
    document.body.appendChild(container);

    const colors = config.theme?.petalColors || [
      'linear-gradient(135deg, #C9414F, #8C1620)',
      'linear-gradient(135deg, #E8B4B4, #A51520)',
      'linear-gradient(135deg, #E3C08A, #C9A35F)',
    ];
    const width = window.innerWidth;
    const height = window.innerHeight;
    const petals = [];

    for (let i = 0; i < 50; i++) {
      const el = document.createElement('i');
      const size = 8 + Math.random() * 14;
      el.style.width = `${size}px`;
      el.style.height = `${size * 0.6}px`;
      el.style.borderRadius = '60% 40% 55% 45%';
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.opacity = '0';
      container.appendChild(el);
      petals.push({
        el,
        x: Math.random() * width,
        y: -(Math.random() * height * 0.3 + 30),
        vx: (Math.random() - 0.5) * 1.6,
        vy: 1.2 + Math.random() * 2.5,
        rot: Math.random() * 360,
        rotV: (Math.random() - 0.5) * 4,
        sway: Math.random() * Math.PI * 2,
        swayAmp: 0.4 + Math.random() * 0.8,
        opacity: 0,
        fadeIn: true,
      });
    }

    let elapsed = 0;
    const duration = 4800;

    function tick() {
      elapsed += 16;
      const progress = elapsed / duration;
      petals.forEach((p) => {
        if (p.fadeIn) {
          p.opacity = Math.min(p.opacity + 0.06, 0.9);
          if (p.opacity >= 0.9) p.fadeIn = false;
        }
        if (progress > 0.7) p.opacity -= 0.015;
        p.sway += 0.03;
        p.x += p.vx + Math.sin(p.sway) * p.swayAmp + Math.sin(elapsed * 0.001 + p.sway) * 0.3;
        p.y += p.vy;
        p.rot += p.rotV;
        p.el.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`;
        p.el.style.opacity = String(Math.max(0, p.opacity));
      });

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        container.remove();
      }
    }

    requestAnimationFrame(tick);
  }

  function initScratchCard() {
    const canvas = $('#scratchCanvas');
    const card = $('#scratchCard');
    if (!canvas || !card) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let drawing = false;
    let revealed = false;
    let prevPoint = null;
    let maskData = null;

    function loadMaskAlpha() {
      maskData = null;
      const w = canvas.width;
      const h = canvas.height;
      const img = new Image();
      img.onload = () => {
        if (!w || !h || canvas.width !== w || canvas.height !== h) return;
        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const offCtx = off.getContext('2d');
        offCtx.drawImage(img, 0, 0, w, h);
        maskData = offCtx.getImageData(0, 0, w, h).data;
      };
      img.src = 'assets/images/scratch-window.png';
    }

    function paintFoil(width, height) {
      const foil = config.theme?.scratchFoil || ['#5C0F16', '#8C1620', '#C9A35F', '#8C1620', '#4A0B10'];
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, foil[0]);
      grad.addColorStop(0.3, foil[1]);
      grad.addColorStop(0.5, foil[2]);
      grad.addColorStop(0.7, foil[3]);
      grad.addColorStop(1, foil[4]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < 160; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 2 + 0.3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 224, ${Math.random() * 0.5 + 0.12})`;
        ctx.fill();
      }

      ctx.save();
      ctx.font = `600 ${Math.max(9, Math.min(width * 0.024, 15))}px "DM Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255, 246, 227, 0.95)';
      ctx.shadowColor = 'rgba(40, 6, 10, 0.55)';
      ctx.shadowBlur = 6;
      ctx.fillText('SCRATCH TO REVEAL ✦', width / 2, height / 2);
      ctx.restore();
    }

    function sizeCanvas() {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintFoil(rect.width, rect.height);
      loadMaskAlpha();
    }

    function getPoint(event) {
      const rect = canvas.getBoundingClientRect();
      const source = event.touches ? event.touches[0] : event;
      return {
        x: source.clientX - rect.left,
        y: source.clientY - rect.top,
      };
    }

    function eraseAt(point) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 52;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (prevPoint) {
        ctx.beginPath();
        ctx.moveTo(prevPoint.x, prevPoint.y);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(point.x, point.y, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
      prevPoint = point;
    }

    function revealDate() {
      if (revealed) return;
      revealed = true;
      canvas.style.opacity = '0';
      canvas.style.transform = 'scale(1.03)';
      canvas.style.pointerEvents = 'none';
      canvas.setAttribute('aria-hidden', 'true');
      card.classList.add('is-revealed');

      const note = $('#scratchNote');
      if (note) {
        note.textContent = 'Save the date — we look forward to celebrating with you.';
      }

      const saveDateBtn = $('#saveDateBtn');
      if (saveDateBtn) {
        saveDateBtn.hidden = false;
      }

      const revealBox = $('.date-reveal', card);
      if (revealBox) {
        revealBox.classList.add('is-actionable');
        revealBox.setAttribute('tabindex', '0');
        revealBox.setAttribute('role', 'button');
        revealBox.setAttribute('aria-label', 'Add wedding date to calendar');
      }

      document.dispatchEvent(new CustomEvent('invitation:date-revealed'));
      setTimeout(launchPetals, 300);
    }

    function checkRevealProgress() {
      if (revealed) return;
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      let total = 0;
      const mask = maskData && maskData.length === pixels.length ? maskData : null;

      for (let i = 3; i < pixels.length; i += 16) {
        if (mask && mask[i] < 128) continue;
        total++;
        if (pixels[i] === 0) cleared++;
      }

      if (total && cleared / total > 0.42) {
        revealDate();
      }
    }

    canvas.addEventListener('mousedown', (e) => {
      drawing = true;
      eraseAt(getPoint(e));
    });
    canvas.addEventListener('mousemove', (e) => {
      if (drawing) eraseAt(getPoint(e));
    });
    canvas.addEventListener('mouseup', () => {
      drawing = false;
      prevPoint = null;
      checkRevealProgress();
    });
    canvas.addEventListener('mouseleave', () => {
      prevPoint = null;
      if (drawing) {
        drawing = false;
        checkRevealProgress();
      }
    });
    canvas.addEventListener(
      'touchstart',
      (e) => {
        e.preventDefault();
        drawing = true;
        eraseAt(getPoint(e));
      },
      { passive: false }
    );
    canvas.addEventListener(
      'touchmove',
      (e) => {
        e.preventDefault();
        if (drawing) eraseAt(getPoint(e));
      },
      { passive: false }
    );
    canvas.addEventListener('touchend', () => {
      drawing = false;
      prevPoint = null;
      checkRevealProgress();
    });
    canvas.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !revealed) {
        e.preventDefault();
        revealDate();
      }
    });

    sizeCanvas();
    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        if (!revealed) sizeCanvas();
      }).observe(card);
    }
  }

  function initGallery() {
    const slidesEl = $('#gallerySlides');
    const dotsEl = $('#galleryDots');
    const frameEl = $('#galleryFrame');
    const items = config.media?.gallery;
    if (!slidesEl || !items?.length) return;

    let activeIndex = 0;
    let timer = null;

    items.forEach((item, index) => {
      const figure = document.createElement('figure');
      figure.className = `gallery-slide${index === 0 ? ' is-active' : ''}`;

      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt || '';
      img.loading = index === 0 ? 'eager' : 'lazy';

      const caption = document.createElement('figcaption');
      caption.textContent = item.caption || '';

      figure.appendChild(img);
      figure.appendChild(caption);
      slidesEl.appendChild(figure);

      if (dotsEl) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Gallery image ${index + 1}`);
        if (index === 0) dot.classList.add('is-active');
        dot.addEventListener('click', () => goTo(index));
        dotsEl.appendChild(dot);
      }
    });

    function goTo(index) {
      const slides = $$('.gallery-slide', slidesEl);
      const dots = dotsEl ? $$('button', dotsEl) : [];
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
      activeIndex = index;
      resetTimer();
    }

    function next() {
      goTo((activeIndex + 1) % items.length);
    }

    function prev() {
      goTo((activeIndex - 1 + items.length) % items.length);
    }

    function resetTimer() {
      clearInterval(timer);
      if (items.length > 1) {
        timer = setInterval(next, 5200);
      }
    }

    if (frameEl && items.length > 1) {
      let startX = 0;
      let startY = 0;
      let swiping = false;

      frameEl.addEventListener(
        'touchstart',
        (e) => {
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
          swiping = true;
        },
        { passive: true }
      );

      frameEl.addEventListener(
        'touchend',
        (e) => {
          if (!swiping) return;
          swiping = false;
          const dx = e.changedTouches[0].clientX - startX;
          const dy = e.changedTouches[0].clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            dx < 0 ? next() : prev();
          }
        },
        { passive: true }
      );

      frameEl.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const rect = frameEl.getBoundingClientRect();
        e.clientX - rect.left > rect.width / 2 ? next() : prev();
      });
    }

    resetTimer();
  }

  function initCountdown() {
    const daysEl = $('#countdownDays');
    const hoursEl = $('#countdownHours');
    const minsEl = $('#countdownMinutes');
    const secsEl = $('#countdownSeconds');
    if (!daysEl || !config.wedding?.isoDate) return;

    const targetTime = new Date(config.wedding.isoDate).getTime();

    function update() {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minsEl.textContent = String(mins).padStart(2, '0');
      secsEl.textContent = String(secs).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  function initProgram() {
    const timeline = $('#programTimeline');
    if (!timeline || !config.program?.length) return;

    config.program.forEach((item) => {
      const article = document.createElement('article');
      const time = document.createElement('time');
      time.textContent = item.time;

      const content = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = item.title;
      content.appendChild(title);

      if (item.note) {
        const note = document.createElement('p');
        note.textContent = item.note;
        content.appendChild(note);
      }

      article.appendChild(time);
      article.appendChild(content);
      timeline.appendChild(article);
    });
  }

  function initDressPalette() {
    const palette = $('#dressPalette');
    if (!palette || !config.dressCode?.swatches?.length) return;

    config.dressCode.swatches.forEach((color) => {
      const swatch = document.createElement('i');
      swatch.style.background = color;
      palette.appendChild(swatch);
    });
  }

  function coupleNamesShort() {
    return `${firstName(config.couple?.bride?.name)} & ${firstName(config.couple?.groom?.name)}`;
  }

  function buildCalEvent(eventData) {
    const start = new Date(eventData.start);
    const end = new Date(eventData.end);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;

    const descParts = [`${eventData.name} of ${coupleNamesShort()} Wedding`, eventData.location];
    if (eventData.mapLink) descParts.push(`Map: ${eventData.mapLink}`);

    return {
      uid: `${String(eventData.name).toLowerCase().replace(/\W+/g, '-')}-${start.getTime()}@wedding-invitation`,
      title: `${eventData.name} · ${coupleNamesShort()}`,
      start,
      end,
      location: eventData.location || '',
      description: descParts.join('\n'),
    };
  }

  function formatUtcStamp(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return (
      date.getUTCFullYear() +
      pad(date.getUTCMonth() + 1) +
      pad(date.getUTCDate()) +
      'T' +
      pad(date.getUTCHours()) +
      pad(date.getUTCMinutes()) +
      pad(date.getUTCSeconds()) +
      'Z'
    );
  }

  function buildGoogleCalendarUrl(calEvent) {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: calEvent.title,
      dates: `${formatUtcStamp(calEvent.start)}/${formatUtcStamp(calEvent.end)}`,
      details: calEvent.description,
      location: calEvent.location,
    });
    return `https://calendar.google.com/calendar/render?${params.toString().replace(/\+/g, '%20')}`;
  }

  function buildOutlookCalendarUrl(calEvent) {
    const params = new URLSearchParams({
      path: '/calendar/action/compose',
      rru: 'addevent',
      subject: calEvent.title,
      startdt: calEvent.start.toISOString(),
      enddt: calEvent.end.toISOString(),
      body: calEvent.description,
      location: calEvent.location,
    });
    return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString().replace(/\+/g, '%20')}`;
  }

  function escapeIcs(text) {
    return String(text || '')
      .replace(/\\/g, '\\\\')
      .replace(/\r?\n/g, '\\n')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,');
  }

  function foldIcsLine(line) {
    const parts = [];
    while (line.length > 73) {
      parts.push(line.slice(0, 73));
      line = ' ' + line.slice(73);
    }
    parts.push(line);
    return parts.join('\r\n');
  }

  function buildIcsContent(events) {
    const stamp = formatUtcStamp(new Date());
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Gulnaar//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
    ];

    events.forEach((ev) => {
      lines.push(
        'BEGIN:VEVENT',
        `UID:${ev.uid}`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${formatUtcStamp(ev.start)}`,
        `DTEND:${formatUtcStamp(ev.end)}`,
        `SUMMARY:${escapeIcs(ev.title)}`,
        `LOCATION:${escapeIcs(ev.location)}`,
        `DESCRIPTION:${escapeIcs(ev.description)}`,
        'BEGIN:VALARM',
        'TRIGGER:-PT1H',
        'ACTION:DISPLAY',
        'DESCRIPTION:Reminder',
        'END:VALARM',
        'END:VEVENT'
      );
    });

    lines.push('END:VCALENDAR');
    return lines.map(foldIcsLine).join('\r\n') + '\r\n';
  }

  function downloadIcs(events, filename) {
    const blob = new Blob([buildIcsContent(events)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  let activeCalMenu = null;
  let cleanupCalMenu = null;

  function closeCalMenu() {
    if (cleanupCalMenu) cleanupCalMenu();
    if (activeCalMenu) activeCalMenu.remove();
    activeCalMenu = null;
    cleanupCalMenu = null;
  }

  function openCalMenu(trigger, calEvent) {
    closeCalMenu();

    const menu = document.createElement('div');
    menu.className = 'cal-menu';
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-label', 'Add to calendar options');

    const title = document.createElement('div');
    title.className = 'cal-menu-title';
    title.textContent = calEvent.title;
    menu.appendChild(title);

    const gcal = document.createElement('a');
    gcal.href = buildGoogleCalendarUrl(calEvent);
    gcal.target = '_blank';
    gcal.rel = 'noreferrer';
    gcal.textContent = 'Google Calendar';
    menu.appendChild(gcal);

    const outlook = document.createElement('a');
    outlook.href = buildOutlookCalendarUrl(calEvent);
    outlook.target = '_blank';
    outlook.rel = 'noreferrer';
    outlook.textContent = 'Outlook Calendar';
    menu.appendChild(outlook);

    const icsBtn = document.createElement('button');
    icsBtn.type = 'button';
    icsBtn.textContent = 'Apple / Other (.ics)';
    icsBtn.addEventListener('click', () => {
      const slug = calEvent.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      downloadIcs([calEvent], `${slug}.ics`);
      closeCalMenu();
    });
    menu.appendChild(icsBtn);

    document.body.appendChild(menu);

    const rect = trigger.getBoundingClientRect();
    const menuWidth = menu.offsetWidth || 236;
    const left = Math.min(
      window.innerWidth - menuWidth - 12,
      Math.max(12, rect.left + rect.width / 2 - menuWidth / 2)
    );
    const top = rect.bottom + window.scrollY + 8;

    menu.style.left = `${left + window.scrollX}px`;
    menu.style.top = `${top}px`;

    const onOutside = (e) => {
      if (!menu.contains(e.target) && !trigger.contains(e.target)) {
        closeCalMenu();
      }
    };
    const onEscape = (e) => {
      if (e.key === 'Escape') closeCalMenu();
    };

    setTimeout(() => {
      document.addEventListener('click', onOutside);
      document.addEventListener('keydown', onEscape);
    }, 0);

    activeCalMenu = menu;
    cleanupCalMenu = () => {
      document.removeEventListener('click', onOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }

  function injectCalendarIcons() {
    $$('[data-cal-icon]').forEach((btn) => {
      if (btn.querySelector('.cal-ico')) return;
      const ico = document.createElement('span');
      ico.className = 'cal-ico';
      ico.setAttribute('aria-hidden', 'true');
      ico.innerHTML = CALENDAR_SVG;
      btn.prepend(ico);
    });
  }

  function initEventsAndCalendar() {
    const listEl = $('#preWeddingEvents');
    const events = config.preWeddingEvents || [];

    if (listEl && events.length) {
      events.forEach((ev) => {
        const article = document.createElement('article');
        if (ev.theme) {
          article.style.background = ev.theme.bg;
          article.style.color = ev.theme.text;
          article.style.setProperty('--event-meta', ev.theme.meta);
          article.style.setProperty('--event-accent', ev.theme.accent);
          article.style.setProperty('--event-border', ev.theme.border);
          article.style.setProperty('--event-on-accent', ev.theme.onAccent);
          article.style.setProperty('--event-btn', ev.theme.button);
          article.style.setProperty('--event-icon', ev.theme.meta || ev.theme.accent);
        }

        const iconSpan = document.createElement('span');
        iconSpan.className = 'event-icon';
        iconSpan.setAttribute('aria-hidden', 'true');
        iconSpan.innerHTML = EVENT_ICONS[ev.icon] || EVENT_ICONS.rings;
        article.appendChild(iconSpan);

        const h3 = document.createElement('h3');
        h3.textContent = ev.name;
        article.appendChild(h3);

        const calEvent = buildCalEvent(ev);

        const dateBtn = document.createElement('button');
        dateBtn.type = 'button';
        dateBtn.className = 'event-date';
        dateBtn.innerHTML = `<span class="cal-ico" aria-hidden="true">${CALENDAR_SVG}</span><span>${ev.date}</span>`;
        if (calEvent) {
          dateBtn.addEventListener('click', () => openCalMenu(dateBtn, calEvent));
        }
        article.appendChild(dateBtn);

        const timeP = document.createElement('p');
        timeP.textContent = ev.time;
        article.appendChild(timeP);

        const locSmall = document.createElement('small');
        locSmall.textContent = ev.location;
        article.appendChild(locSmall);

        const actions = document.createElement('div');
        actions.className = 'event-actions';

        if (ev.mapLink) {
          const mapAnchor = document.createElement('a');
          mapAnchor.className = 'event-btn';
          mapAnchor.href = ev.mapLink;
          mapAnchor.target = '_blank';
          mapAnchor.rel = 'noreferrer';
          mapAnchor.textContent = 'View Map';
          actions.appendChild(mapAnchor);
        }

        if (calEvent) {
          const addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'event-btn';
          addBtn.textContent = 'Add to Calendar';
          addBtn.addEventListener('click', () => openCalMenu(addBtn, calEvent));
          actions.appendChild(addBtn);
        }

        article.appendChild(actions);
        listEl.appendChild(article);
      });
    }

    const weddingCalEvent = buildCalEvent({
      name: 'Wedding',
      start: config.wedding?.isoDate,
      end: config.wedding?.endIsoDate || '2027-01-29T22:00:00+05:30',
      location: config.wedding?.calendarLocation || `${config.venue?.name}, ${config.venue?.address}`,
      mapLink: config.wedding?.calendarMapUrl || config.venue?.mapUrl,
    });

    const saveDateBtn = $('#saveDateBtn');
    if (saveDateBtn && weddingCalEvent) {
      saveDateBtn.addEventListener('click', () => openCalMenu(saveDateBtn, weddingCalEvent));
    }

    const revealBox = $('#scratchCard .date-reveal');
    if (revealBox && weddingCalEvent) {
      const openFromReveal = () => {
        if (revealBox.classList.contains('is-actionable')) {
          openCalMenu(revealBox, weddingCalEvent);
        }
      };
      revealBox.addEventListener('click', openFromReveal);
      revealBox.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFromReveal();
        }
      });
    }

    const addAllBtn = $('#addAllCal');
    if (addAllBtn && events.length) {
      addAllBtn.addEventListener('click', () => {
        const allCalEvents = events.map(buildCalEvent).filter(Boolean);
        if (allCalEvents.length) {
          downloadIcs(allCalEvents, 'rachana-paresh-wedding-festivities.ics');
        }
      });
    }

    injectCalendarIcons();
  }

  function initRevealFallback() {
    const elements = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => io.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    populateBindings();
    initHero();
    initScratchCard();
    initGallery();
    initCountdown();
    initProgram();
    initDressPalette();
    initEventsAndCalendar();
    initRevealFallback();
  });
})();
