// Portfolio add-ons. Edit the two lists below with your real information.
const EMAIL = 'rejoiceadebukola1234@gmail.com';
// Example: { date: 'December 2026', text: 'Launched my portfolio' }
const BUILD_LOG = [];

(() => {
  const el = (tag, props = {}, ...kids) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids);
    return n;
  };

  // Reading progress bar
  const bar = el('div', { className: 'ra-progress' });
  document.body.append(bar);
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
  };
  addEventListener('scroll', progress, { passive: true });
  progress();

  // Highlight the current section in the menu
  const links = [...document.querySelectorAll('a[href^="#"]')];
  if ('IntersectionObserver' in window) {
    const watch = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('ra-current', a.hash === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[id]').forEach(s => watch.observe(s));
  }

  // Fix stray spaces in email links
  document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
    a.setAttribute('href', a.getAttribute('href').replace(/mailto:(\s|%20)+/, 'mailto:'));
  });

  const contact = document.getElementById('contact');

  // Build log (only appears once you add entries)
  if (BUILD_LOG.length) {
    const list = el('ul', {}, ...BUILD_LOG.map(i =>
      el('li', {}, el('strong', { textContent: i.date }), ' ' + i.text)));
    const log = el('section', { id: 'log', className: 'ra-box' },
      el('h2', { textContent: 'Build log' }), list);
    contact ? contact.before(log) : document.body.append(log);
  }

  // Contact form and copy email
  if (contact) {
    const name = el('input', { required: true, autocomplete: 'name' });
    const msg = el('textarea', { required: true, rows: 4 });
    const status = el('p', { role: 'status' });
    const copy = el('button', { type: 'button', textContent: 'Copy email address' });
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        status.textContent = 'Email address copied';
      } catch {
        status.textContent = 'Copy this address: ' + EMAIL;
      }
    };
    const form = el('form', { className: 'ra-box' },
      el('label', {}, 'Your name', name),
      el('label', {}, 'Message', msg),
      el('button', { textContent: 'Open in email app' }), copy, status);
    form.onsubmit = e => {
      e.preventDefault();
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from ' + name.value)}&body=${encodeURIComponent(msg.value)}`;
    };
    contact.append(form);
  }
})();

;(() => {
  const EM = 'rejoiceadebukola1234@gmail.com';
  const style = 'position:fixed;z-index:9999;right:16px;bottom:90px;padding:12px 16px;border:2px solid #e7b75a;border-radius:8px;background:#0d2a55;color:#fff;font:inherit;';
  const top = document.createElement('button');
  top.textContent = 'Back to top';
  top.style.cssText = style + 'display:none';
  document.body.append(top);
  let box;
  document.addEventListener('scroll', e => {
    box = e.target === document ? document.scrollingElement : e.target;
    top.style.display = box.scrollTop > 400 ? 'block' : 'none';
  }, true);
  top.onclick = () => box.scrollTo({ top: 0, behavior: 'smooth' });
  document.addEventListener('click', async e => {
    if (e.target.textContent.trim() !== EM) return;
    try { await navigator.clipboard.writeText(EM); } catch { return; }
    const note = document.createElement('div');
    note.textContent = 'Email copied';
    note.style.cssText = style + 'bottom:150px';
    document.body.append(note);
    setTimeout(() => note.remove(), 2000);
  });
})();

;(() => {
  let shown = false;
  const check = () => {
    if (shown || !/Signals\s+8\s+of\s+8/.test(document.body.innerText)) return;
    shown = true;
    const card = document.createElement('div');
    card.setAttribute('role', 'status');
    card.style.cssText = 'position:fixed;z-index:10000;left:16px;right:16px;top:30%;max-width:360px;margin:auto;padding:20px;border:2px solid #e7b75a;border-radius:10px;background:#0d2a55;color:#fff;text-align:center';
    card.innerHTML = '<p>You collected all 8 signals. Thanks for exploring!</p><p><a style="color:#e7b75a" href="mailto:rejoiceadebukola1234@gmail.com">Send me a message</a></p><button style="padding:10px 16px">Close</button>';
    card.querySelector('button').onclick = () => card.remove();
    document.body.append(card);
  };
  setInterval(check, 1000);
})();
