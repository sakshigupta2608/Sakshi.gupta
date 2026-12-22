(() => {
  const root = document.documentElement;
  const theme = document.querySelector('#theme-toggle');
  let mode = 'light';
  try { mode = localStorage.getItem('sakshi-theme') === 'dark' ? 'dark' : 'light'; } catch {}
  function setTheme(value) {
    root.dataset.theme = value;
    theme.textContent = value === 'dark' ? 'Light mode' : 'Dark mode';
    theme.setAttribute('aria-pressed', String(value === 'dark'));
    try { localStorage.setItem('sakshi-theme', value); } catch {}
  }
  setTheme(mode);
  theme.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  const sidebar = document.querySelector('#sidebar');
  const menu = document.querySelector('#menu-button');
  const backdrop = document.querySelector('#backdrop');
  function setMenu(open) {
    sidebar.classList.toggle('open', open);
    backdrop.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
  backdrop.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sidebar.classList.contains('open')) { setMenu(false); menu.focus(); } });
  const links = [...document.querySelectorAll('.nav-link')];
  const sections = [...document.querySelectorAll('main section[id]')];
  function activate(id) {
    links.forEach(link => {
      const active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
  }
  links.forEach(link => link.addEventListener('click', () => {
    activate(link.hash.slice(1)); setMenu(false);
  }));
  const top = document.querySelector('#top-button');
  let pending = false;
  function updateScroll() {
    const threshold = window.innerHeight * .30;
    let active = sections[0];
    for (const section of sections) if (section.getBoundingClientRect().top <= threshold) active = section;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5) active = sections.at(-1);
    activate(active.id);
    top.hidden = window.scrollY < 450;
    pending = false;
  }
  window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(updateScroll); } }, { passive: true });
  window.addEventListener('resize', () => { if (window.innerWidth > 760) setMenu(false); updateScroll(); });
  top.addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}));
  document.querySelector('#year').textContent = new Date().getFullYear();
  // Optional: place a portrait named profile.jpg in the repository root.
  const photo = document.querySelector('#profile-photo');
  photo.addEventListener('load', () => { document.querySelector('#portrait').hidden = false; });
  photo.src = 'profile.jpg';
  updateScroll();
})();
