// Five languages, like the app: 繁體中文, English, 日本語, 한국어, Español. Order: ?lang=, then the visitor's earlier choice, then the browser.
(function () {
  var all = ['zh-Hant', 'en', 'ja', 'ko', 'es'];
  var labels = { 'zh-Hant': '繁體中文', en: 'English', ja: '日本語', ko: '한국어', es: 'Español' };
  function detect() {
    var q = new URLSearchParams(location.search).get('lang');
    if (all.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem('justlikethis.lang'); if (all.indexOf(s) >= 0) return s; } catch (e) {}
    var list = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var l = (list[i] || '').toLowerCase().slice(0, 2);
      if (l === 'zh') return 'zh-Hant';
      if (l === 'en' || l === 'ja' || l === 'ko' || l === 'es') return l;
    }
    return 'en';
  }
  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (el) { el.classList.toggle('on', el.getAttribute('data-lang') === lang); });
    var sel = document.querySelector('.langs select'); if (sel) sel.value = lang;
    var t = document.querySelector('title'), key = 'data-' + (lang === 'zh-Hant' ? 'zh' : lang);
    if (t && t.hasAttribute(key)) t.textContent = t.getAttribute(key);
    try { localStorage.setItem('justlikethis.lang', lang); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.langs');
    if (nav) {
      var sel = document.createElement('select'); sel.setAttribute('aria-label', 'Language');
      all.forEach(function (l) { var o = document.createElement('option'); o.value = l; o.textContent = labels[l]; sel.appendChild(o); });
      sel.addEventListener('change', function () { apply(sel.value); });
      nav.appendChild(sel);
    }
    apply(detect());
  });
})();
