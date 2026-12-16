// Copyright year updates automatically
document.querySelectorAll('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); document.body.style.overflow = '';
  }));
}

// Cookie banner (comp: remembers the choice in this browser only)
const KEY = 'eb-cookie-choice';
const banner = document.getElementById('cookie');
const prefs = document.getElementById('cookie-prefs');
const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
const save = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
if (banner) {
  if (!read()) setTimeout(() => banner.classList.add('show'), 600);
  banner.addEventListener('click', e => {
    const action = e.target.dataset.cookie;
    if (!action) return;
    if (action === 'settings') {
      const showing = prefs.classList.toggle('show');
      e.target.textContent = showing ? 'Save' : 'Settings';
      if (!showing) { save(JSON.stringify({ analytics: ck('ck-analytics'), marketing: ck('ck-marketing') })); banner.classList.remove('show'); }
      return;
    }
    save(action);
    banner.classList.remove('show');
  });
}
function ck(id) { const el = document.getElementById(id); return !!(el && el.checked); }
document.querySelectorAll('.js-cookie-settings').forEach(b => b.addEventListener('click', () => {
  banner.classList.add('show'); prefs.classList.add('show');
  const s = banner.querySelector('[data-cookie="settings"]'); if (s) s.textContent = 'Save';
}));

// Forms (comp only, nothing is sent)
const form = document.getElementById('inquiry');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  document.getElementById('form-success').style.display = 'block';
  form.reset();
});
const nl = document.getElementById('newsletter');
if (nl) nl.addEventListener('submit', e => {
  e.preventDefault();
  const btn = nl.querySelector('button'); btn.textContent = 'Thanks!';
});
