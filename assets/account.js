(() => {
  'use strict';
  const picker = document.getElementById('language');
  const articles = Array.from(document.querySelectorAll('article[data-lang]'));
  const html = document.documentElement;
  const parseLang = value => {
    const code = String(value || '').toLowerCase().replaceAll('_','-');
    if (/^zh-(tw|hk|mo|hant)(-|$)/.test(code)) return 'zh-hk';
    if (/^tl(-|$)/.test(code)) return 'fil';
    return code.split('-')[0];
  };
  function show(code) {
    const chosen = articles.find(a=>a.dataset.lang===code) || articles.find(a=>a.dataset.lang==='en');
    for (const a of articles) a.hidden = a!==chosen;
    html.lang = chosen.lang;
    html.dir = chosen.dir;
    picker.value = chosen.dataset.lang;
    document.title = chosen.querySelector('h1').textContent + ' | StablePay Labs';
    document.querySelector('.brand').href = chosen.querySelector('.back').getAttribute('href');
    const b = chosen.querySelector('.copy');
    if (b) b.hidden = false;
  }
  const read = () => show(parseLang(new URL(location.href).searchParams.get('lang') || navigator.language));
  picker.addEventListener('change', () => {
    const link = new URL(location.href);
    link.searchParams.set('lang',picker.value);
    show(picker.value);
    try { history.replaceState(null,'',link.href); } catch { location.href = link.href; }
  });
  window.addEventListener('popstate',read);
  window.addEventListener('pageshow',read);
  for (const btn of document.querySelectorAll('.copy')) {
    btn.addEventListener('click', async () => {
      const address = btn.parentElement.querySelector('.contact-address');
      const label = btn.querySelector('span');
      try {
        await navigator.clipboard.writeText(address.textContent);
        label.textContent=btn.dataset.copied;
        setTimeout(()=>{ label.textContent=btn.dataset.label; },2100);
      } catch {
        const range=document.createRange();
        range.selectNodeContents(address);
        const sel=window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }
  read();
})();
