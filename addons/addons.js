// Back to top button, and tap the email address to copy it.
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
