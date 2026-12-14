// batasco shared ui: tailwind config, i18n (en/fil), navbar + footer injection. static prototype only.
if (window.tailwind) {
  tailwind.config = {
    theme: {
      extend: {
        colors: { ink: '#00010E', deep: '#001645', navy: '#00215E', accent: '#00509E', sky: '#C1D8E8', ice: '#EDF3F7' },
        fontFamily: { display: ['Staatliches', 'sans-serif'], sans: ['"Sofia Sans"', 'sans-serif'] },
      }
    },
  };
}

const I18N = {
  en: {
    'nav.home': 'Home', 'nav.how': 'How It Works', 'nav.aid': 'Legal Aid', 'nav.about': 'About', 'nav.admin': 'Admin Login',
    'hero.title': 'Know the Law\nbehind your\nconcern', 'hero.sub': 'Describe your situation in English, Filipino, or Taglish and find relevant Philippine laws in plain language.',
    'search.privacy': 'Reminder (RA 10173): Do not enter names or other personal details.',
    'search.placeholder': 'Describe your concern (10–1000 characters)…', 'search.find': 'Find Relevant Laws', 'search.clear': 'Clear',
    'search.min': 'Please enter at least 10 characters.',
    'search.errTitle': 'Unable to submit concern',
    'search.loading': 'Searching relevant laws…',
    'feat.1.t': 'AI-Assisted Search', 'feat.1.d': 'Matches your everyday words to the right laws and Supreme Court decisions, even in Taglish.',
    'feat.2.t': 'Verified Philippine Legal Database', 'feat.2.d': 'Every result comes from curated, verified statutes and jurisprudence.',
    'feat.3.t': 'Plain-Language Explanations', 'feat.3.d': 'Understand what the law says without legal jargon, with the verbatim text one tap away.',
    'foot.privacy': 'Privacy Policy', 'foot.aid': 'Free Legal Aid Directory', 'foot.about': 'About BatasCo',
    'foot.tagline': 'AI-assisted Philippine legal information in plain language. Supports English, Filipino, and Taglish.',
    'foot.col.nav': 'Explore', 'foot.col.res': 'Resources & Legal Aid', 'foot.col.info': 'Privacy & Access',
    'foot.search': 'Find Relevant Laws', 'foot.sources': 'Verified Legal Sources', 'foot.pao': 'PAO Hotline: (02) 8929-9010', 'foot.ibp': 'IBP Legal Aid: (02) 8631-3014',
    'foot.disc': 'Disclaimer: BatasCo provides general Philippine legal information only and does not constitute legal advice. For advice on your specific situation, please consult a licensed lawyer or accredited legal aid office.',
    'foot.copy': '© 2026 BatasCo. Built for accessible Philippine legal information.',
    'res.title': 'Relevant Laws', 'res.query': 'Your concern', 'res.back': 'New search', 'res.plain': 'In plain language', 'res.show': 'Show verbatim provision', 'res.hide': 'Hide verbatim provision',
    'res.helpful': 'Helpful', 'res.not': 'Not Helpful', 'res.thanks': 'Thanks for your anonymous feedback.',
    'res.disc': 'Legal Disclaimer: These results are for general information only and are not legal advice.',
    'res.refer': 'Need a lawyer?', 'res.referd': 'You may be able to get free legal help from these offices.',
    'about.title': 'About BatasCo', 'about.how': 'How It Works',
    'about.s1': 'Describe your concern', 'about.s1d': 'Write what happened in your own words, without personal details.',
    'about.s2': 'We match it to the law', 'about.s2d': 'AI search finds the most relevant provisions and decisions.',
    'about.s3': 'Read and understand', 'about.s3d': 'Get a plain-language explanation plus the verbatim text.',
    'about.src': 'Verified Sources', 'about.srcd': 'Republic Acts, the Revised Penal Code, the Labor Code, the Civil Code and Supreme Court decisions from official government publications.',
    'about.priv': 'Data Privacy Notice', 'about.privd': 'Concerns are not tied to your identity. Please do not enter names, addresses or other personal data. Feedback is anonymous.',
    'about.aid': 'Free Legal Aid Directory',
    'adm.login': 'Admin Login', 'adm.email': 'Email', 'adm.pass': 'Password', 'adm.signin': 'Sign In',
    'adm.dash': 'Admin Dashboard', 'adm.records': 'Legal Records', 'adm.low': 'Low-Rated Results Review Queue', 'adm.logout': 'Log out',
  },
  fil: {
    'nav.home': 'Home', 'nav.how': 'Paano Gumagana', 'nav.aid': 'Tulong Legal', 'nav.about': 'Tungkol', 'nav.admin': 'Admin Login',
    'hero.title': 'Alamin ang batas\nsa likod ng\niyong problema', 'hero.sub': 'Ilarawan ang iyong sitwasyon sa English, Filipino, o Taglish at hanapin ang mga kaugnay na batas ng Pilipinas sa simpleng salita.',
    'search.privacy': 'Paalala (RA 10173): huwag maglagay ng pangalan o iba pang personal na detalye.',
    'search.placeholder': 'Ilarawan ang iyong alalahanin (10–1000 karakter)…', 'search.find': 'Hanapin ang Kaugnay na Batas', 'search.clear': 'I-clear',
    'search.min': 'Maglagay ng hindi bababa sa 10 karakter.',
    'search.errTitle': 'Hindi maisumite ang alalahanin',
    'search.loading': 'Naghahanap ng kaugnay na batas…',
    'feat.1.t': 'AI-Assisted na Paghahanap', 'feat.1.d': 'Iniuugnay ang pang-araw-araw mong salita sa tamang batas at desisyon ng Korte Suprema, kahit Taglish.',
    'feat.2.t': 'Beripikadong Legal na Database ng Pilipinas', 'feat.2.d': 'Lahat ng resulta ay galing sa piniling at beripikadong batas at jurisprudence.',
    'feat.3.t': 'Paliwanag sa Simpleng Salita', 'feat.3.d': 'Unawain ang batas nang walang legal na jargon, at nasa isang tap lang ang orihinal na teksto.',
    'foot.privacy': 'Patakaran sa Privacy', 'foot.aid': 'Direktoryo ng Libreng Tulong Legal', 'foot.about': 'Tungkol sa BatasCo',
    'foot.tagline': 'AI-assisted na impormasyong legal ng Pilipinas sa simpleng salita. Tumatanggap ng English, Filipino, at Taglish.',
    'foot.col.nav': 'Galugarin', 'foot.col.res': 'Mga Sanggunian at Tulong Legal', 'foot.col.info': 'Privacy at Access',
    'foot.search': 'Hanapin ang Kaugnay na Batas', 'foot.sources': 'Mga Beripikadong Batas', 'foot.pao': 'PAO Hotline: (02) 8929-9010', 'foot.ibp': 'IBP Tulong Legal: (02) 8631-3014',
    'foot.disc': 'Paalala: Pangkalahatang impormasyong legal ng Pilipinas lamang ang hatid ng BatasCo at hindi ito legal na payo. Para sa iyong partikular na kaso, kumonsulta sa lisensyadong abogado o tanggapan ng tulong legal.',
    'foot.copy': '© 2026 BatasCo. Ginawa para sa mas madaling maunawaang impormasyong legal sa Pilipinas.',
    'res.title': 'Mga Kaugnay na Batas', 'res.query': 'Iyong alalahanin', 'res.back': 'Bagong paghahanap', 'res.plain': 'Sa simpleng salita', 'res.show': 'Ipakita ang orihinal na probisyon', 'res.hide': 'Itago ang orihinal na probisyon',
    'res.helpful': 'Nakatulong', 'res.not': 'Hindi Nakatulong', 'res.thanks': 'Salamat sa iyong anonymous na feedback.',
    'res.disc': 'Legal na Paalala: Pangkalahatang impormasyon lamang ang mga resultang ito at hindi legal na payo.',
    'res.refer': 'Kailangan ng abogado?', 'res.referd': 'Maaari kang makakuha ng libreng tulong legal mula sa mga opisinang ito.',
    'about.title': 'Tungkol sa BatasCo', 'about.how': 'Paano Gumagana',
    'about.s1': 'Ilarawan ang iyong alalahanin', 'about.s1d': 'Isulat ang nangyari sa sarili mong salita, walang personal na detalye.',
    'about.s2': 'Iuugnay namin sa batas', 'about.s2d': 'Hahanapin ng AI ang pinaka-kaugnay na probisyon at desisyon.',
    'about.s3': 'Basahin at unawain', 'about.s3d': 'Makakuha ng paliwanag sa simpleng salita at ang orihinal na teksto.',
    'about.src': 'Mga Beripikadong Pinagmulan', 'about.srcd': 'Mga Republic Act, Revised Penal Code, Labor Code, Civil Code at desisyon ng Korte Suprema mula sa opisyal na publikasyon ng gobyerno.',
    'about.priv': 'Abiso sa Data Privacy', 'about.privd': 'Hindi nakakabit sa iyong pagkakakilanlan ang mga alalahanin. Huwag maglagay ng pangalan, tirahan o iba pang personal na datos. Anonymous ang feedback.',
    'about.aid': 'Direktoryo ng Libreng Tulong Legal',
    'adm.login': 'Admin Login', 'adm.email': 'Email', 'adm.pass': 'Password', 'adm.signin': 'Mag-sign In',
    'adm.dash': 'Admin Dashboard', 'adm.records': 'Mga Legal na Record', 'adm.low': 'Review Queue ng Mababang-Rating na Resulta', 'adm.logout': 'Mag-log out',
  },
};

const lang = () => localStorage.getItem('batasco-lang') || 'en';

function injectAnimStyles() {
  if (document.getElementById('batasco-anim-css')) return;
  const style = document.createElement('style');
  style.id = 'batasco-anim-css';
  style.textContent = `
    .split-mask { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.08em; margin-bottom: -0.08em; }
    .split-word { display: inline-block; transform: translateY(115%); opacity: 0; transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease; will-change: transform, opacity; }
    .in-view .split-word { transform: translateY(0); opacity: 1; }

    .digit-mask { display: inline-block; overflow: hidden; vertical-align: bottom; padding: 0.04em 0.03em 0.1em; margin: -0.04em -0.03em -0.1em; }
    .digit-char { display: inline-block; transform: translateY(115%) scale(0.86); opacity: 0; transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease; will-change: transform, opacity; }
    .in-view .digit-char { transform: translateY(0) scale(1); opacity: 1; }

    [data-reveal] { opacity: 0; transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease; will-change: transform, opacity; }
    [data-reveal="up"] { transform: translateY(36px); }
    [data-reveal="down"] { transform: translateY(-24px); }
    [data-reveal="left"] { transform: translateX(-44px); }
    [data-reveal="right"] { transform: translateX(44px); }
    [data-reveal="scale"] { transform: scale(0.92) translateY(20px); }
    [data-reveal="fade"] { transform: none; }
    [data-reveal].in-view { opacity: 1; transform: none; }

    .card-img-reveal { transform: scale(1.08); transition: transform 1s cubic-bezier(0.22, 1, 0.36, 1); will-change: transform; }
    .in-view .card-img-reveal { transform: scale(1); }

    @media (prefers-reduced-motion: reduce) {
      .split-word, .digit-char, [data-reveal], .card-img-reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
    }
  `;
  document.head.appendChild(style);
}

let revealObserver, bentoRevealObserver;
function getObserver(late = false) {
  if (late ? bentoRevealObserver : revealObserver) return late ? bentoRevealObserver : revealObserver;
  if (!('IntersectionObserver' in window)) return null;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      } else {
        entry.target.classList.remove('in-view');
      }
    });
  }, { threshold: 0.02, rootMargin: late ? '0px 0px -35% 0px' : '0px' });
  if (late) bentoRevealObserver = observer;
  else revealObserver = observer;
  return observer;
}

function revealVisibleNow(root = document) {
  const vh = window.innerHeight || 900;
  root.querySelectorAll('[data-reveal], [data-split], [data-digit]').forEach(el => {
    const r = el.getBoundingClientRect();
    const inBento = Boolean(el.closest('#about-bento'));
    const visible = r.top < (inBento ? vh * 0.65 : vh) && r.bottom > 0;
    el.classList.toggle('in-view', visible);
  });
}

function buildSplit(el) {
  const raw = (el.textContent || '').trim();
  if (!raw) return;
  const base = Number(el.dataset.splitDelay || 0);
  const totalWords = raw.split(/\s+/).length;
  const step = Number(el.dataset.splitStep || (totalWords > 10 ? 22 : 45));
  let idx = 0;
  const lines = el.dataset.i18n === 'hero.title' ? raw.split('\n') : [raw.replace(/\s+/g, ' ')];
  el.innerHTML = lines.map(line =>
    line.trim().split(/\s+/).filter(Boolean).map(w => {
      const delay = base + (idx++) * step;
      return `<span class="split-mask"><span class="split-word" style="transition-delay:${delay}ms">${w}</span></span>`;
    }).join(' ')
  ).join('<br>');
}

function buildDigits(el) {
  if (el.dataset.digitBuilt) return;
  const raw = (el.textContent || '').trim();
  if (!raw) return;
  const base = Number(el.dataset.digitDelay || 60);
  const step = Number(el.dataset.digitStep || 95);
  el.dataset.digitBuilt = '1';
  el.innerHTML = [...raw].map((ch, i) =>
    `<span class="digit-mask"><span class="digit-char" style="transition-delay:${base + i * step}ms">${ch}</span></span>`
  ).join('');
}

function observeAnimations(root = document) {
  root.querySelectorAll('[data-reveal]').forEach(el => {
    if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + 'ms';
    const obs = getObserver(Boolean(el.closest('#about-bento')));
    if (obs) obs.observe(el);
    else el.classList.add('in-view');
  });
  root.querySelectorAll('[data-digit]').forEach(el => {
    buildDigits(el);
    const obs = getObserver(Boolean(el.closest('#about-bento')));
    if (obs) obs.observe(el);
    else el.classList.add('in-view');
  });
  root.querySelectorAll('[data-split]').forEach(el => {
    buildSplit(el);
    const obs = getObserver(Boolean(el.closest('#about-bento')));
    if (el.classList.contains('in-view')) {
      el.classList.remove('in-view');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in-view')));
    } else if (obs) {
      obs.observe(el);
    } else {
      el.classList.add('in-view');
    }
  });
  requestAnimationFrame(() => revealVisibleNow(root));
}

function applyLang() {
  const l = lang();
  document.documentElement.lang = l === 'fil' ? 'fil' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(e => {
    e.textContent = I18N[l][e.dataset.i18n] ?? e.textContent;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(e => { e.placeholder = I18N[l][e.dataset.i18nPh]; });
  document.querySelectorAll('[data-lang]').forEach(b => {
    const on = b.dataset.lang === l;
    b.className = 'px-3 py-1.5 rounded-lg text-sm font-semibold transition ' + (on ? 'bg-navy text-white shadow-sm' : 'text-navy hover:bg-sky/60');
  });
  observeAnimations();
}
const t = k => I18N[lang()][k];

function getActiveNav(fallback) {
  const path = location.pathname;
  const hash = location.hash;
  if (path.endsWith('about.html') || path === '/about' || path === '/about/') {
    if (hash === '#how') return 'how';
    if (hash === '#aid') return 'aid';
    return 'about';
  }
  if (path.endsWith('results.html') || path === '/results' || path.endsWith('index.html') || path === '/') return 'home';
  return fallback;
}

function syncActiveNav() {
  const active = getActiveNav(document.body.dataset.nav);
  document.querySelectorAll('[data-nav-id]').forEach(a => {
    const on = a.dataset.navId === active;
    const isMob = a.dataset.mobile === 'true';
    a.className = (isMob ? 'block px-4 py-2.5 rounded-xl font-semibold transition ' : 'px-3 py-2 rounded-lg font-semibold transition ') +
      (on ? 'text-accent bg-white/90 shadow-sm' : 'text-navy hover:text-accent hover:bg-white/50');
  });
}

function navbar(active) {
  const link = (href, key, id, mobile = false) =>
    `<a href="${href}" data-i18n="${key}" data-nav-id="${id}" ${mobile ? 'data-mobile="true"' : ''} class="px-3 py-2 rounded-lg font-semibold transition"></a>`;
  return `
  <header class="fixed top-3 sm:top-4 inset-x-0 z-40 px-3 sm:px-4 pointer-events-none">
    <nav class="pointer-events-auto w-full max-w-6xl mx-auto min-w-0 px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 rounded-2xl bg-white/75 backdrop-blur-xl shadow-lg">
      <a href="/index.html" class="shrink-0"><img src="/assets/logo.svg" alt="BatasCo" class="h-7 sm:h-8 w-auto"></a>
      <div class="hidden md:flex items-center gap-1">
        ${link('/index.html', 'nav.home', 'home')}${link('/about.html', 'nav.about', 'about')}${link('/about.html#how', 'nav.how', 'how')}${link('/about.html#aid', 'nav.aid', 'aid')}
      </div>
      <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <div class="flex shrink-0 gap-1 bg-white/80 rounded-lg p-1 shadow-sm">
          <button data-lang="en">EN</button><button data-lang="fil">FIL</button>
        </div>
        <a href="/admin/login.html" data-i18n="nav.admin" class="hidden md:block bg-navy hover:bg-deep text-white font-semibold px-4 py-2 rounded-lg shadow-sm transition"></a>
        <button type="button" id="menu-btn" aria-label="Toggle menu" aria-expanded="false"
          class="md:hidden shrink-0 p-2 rounded-lg bg-white/80 text-navy hover:bg-white shadow-sm transition">
          <svg id="menu-open" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          <svg id="menu-close" class="w-6 h-6 hidden" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </div>
    </nav>
    <div id="mobile-menu" class="hidden pointer-events-auto md:hidden mt-2 w-full max-w-6xl mx-auto rounded-2xl bg-white/90 backdrop-blur-xl shadow-lg p-3 space-y-1">
      ${link('/index.html', 'nav.home', 'home', true)}
      ${link('/about.html', 'nav.about', 'about', true)}
      ${link('/about.html#how', 'nav.how', 'how', true)}
      ${link('/about.html#aid', 'nav.aid', 'aid', true)}
      <a href="/admin/login.html" data-i18n="nav.admin" class="block mt-2 text-center bg-navy hover:bg-deep text-white font-semibold px-4 py-2.5 rounded-xl shadow-sm transition"></a>
    </div>
  </header>`;
}

function footer() {
  return `
  <footer class="overflow-hidden text-white ${document.body.dataset.footer === 'full' ? 'min-h-screen flex flex-col justify-end pt-64 sm:pt-72' : 'pt-52 sm:pt-60'}"
    style="background: linear-gradient(180deg, #EDF3F7 0%, #C1D8E8 14%, #00215E 34%, #001645 64%, #00010E 100%);">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 w-full">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
        <div data-reveal="up">
          <h3 data-i18n="foot.col.nav" class="font-display uppercase text-xl tracking-wide text-white"></h3>
          <ul class="mt-3 space-y-2.5 text-sm font-semibold">
            <li><a href="/index.html" data-i18n="nav.home" class="text-sky hover:text-white transition"></a></li>
            <li><a href="/index.html#search" data-i18n="foot.search" class="text-sky hover:text-white transition"></a></li>
            <li><a href="/about.html#how" data-i18n="nav.how" class="text-sky hover:text-white transition"></a></li>
            <li><a href="/about.html#sources" data-i18n="foot.sources" class="text-sky hover:text-white transition"></a></li>
            <li><a href="/about.html" data-i18n="foot.about" class="text-sky hover:text-white transition"></a></li>
          </ul>
        </div>

        <div data-reveal="up" data-delay="80">
          <h3 data-i18n="foot.col.res" class="font-display uppercase text-xl tracking-wide text-white"></h3>
          <ul class="mt-3 space-y-2.5 text-sm font-semibold">
            <li><a href="/about.html#aid" data-i18n="foot.aid" class="text-sky hover:text-white transition"></a></li>
            <li><a href="/about.html#aid" data-i18n="foot.pao" class="text-sky/90 hover:text-white transition"></a></li>
            <li><a href="/about.html#aid" data-i18n="foot.ibp" class="text-sky/90 hover:text-white transition"></a></li>
          </ul>
        </div>

        <div data-reveal="up" data-delay="160">
          <h3 data-i18n="foot.col.info" class="font-display uppercase text-xl tracking-wide text-white"></h3>
          <ul class="mt-3 space-y-2.5 text-sm font-semibold">
            <li><a href="/about.html#privacy" data-i18n="foot.privacy" class="text-sky hover:text-white transition"></a></li>
            <li><a href="/admin/login.html" data-i18n="nav.admin" class="text-sky hover:text-white transition"></a></li>
          </ul>
        </div>
      </div>

      <p data-i18n="foot.disc" data-reveal="up" data-delay="220" class="mt-10 max-w-4xl text-sm text-white/95 leading-relaxed"></p>

      <p data-i18n="foot.copy" data-reveal="fade" data-delay="260" class="mt-5 pb-2 text-xs text-sky/80"></p>
    </div>

    <div data-reveal="up" data-delay="180" class="px-3 pt-10 pb-4 select-none pointer-events-none" aria-hidden="true">
      <img src="/assets/logo.svg" alt="" class="w-full h-auto" style="filter: brightness(0) invert(1)">
    </div>
  </footer>`;
}

document.addEventListener('DOMContentLoaded', () => {
  injectAnimStyles();
  const body = document.body;
  if (body.dataset.nav !== 'none') body.insertAdjacentHTML('afterbegin', navbar(body.dataset.nav));
  if (body.dataset.footer !== 'none') body.insertAdjacentHTML('beforeend', footer());
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { localStorage.setItem('batasco-lang', b.dataset.lang); applyLang(); document.dispatchEvent(new Event('langchange')); }));
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    const openIcon = document.getElementById('menu-open');
    const closeIcon = document.getElementById('menu-close');
    const setMenu = (open) => {
      mobileMenu.classList.toggle('hidden', !open);
      openIcon.classList.toggle('hidden', open);
      closeIcon.classList.toggle('hidden', !open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };
    menuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', e => {
      if (!mobileMenu.classList.contains('hidden') && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
  }
  applyLang();
  syncActiveNav();
  window.addEventListener('hashchange', syncActiveNav);
  window.addEventListener('scroll', () => revealVisibleNow(), { passive: true });
});
