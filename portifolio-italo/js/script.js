function applyLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const key = el.getAttribute('data-i18n');
    const text = translations[lang] && translations[lang][key];
    if (text !== undefined) {
      el.innerHTML = text;
    }
  });

  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  document.getElementById('btn-pt').classList.toggle('active', lang === 'pt');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');

  try {
    localStorage.setItem('portfolio-lang', lang);
  } catch (e) {
    /* localStorage indisponível, segue sem persistir preferência */
  }
}

document.addEventListener('DOMContentLoaded', function () {
  let initialLang = 'pt';
  try {
    const saved = localStorage.getItem('portfolio-lang');
    if (saved === 'pt' || saved === 'en') {
      initialLang = saved;
    }
  } catch (e) {
    /* ignora */
  }

  applyLanguage(initialLang);

  document.getElementById('btn-pt').addEventListener('click', function () {
    applyLanguage('pt');
  });
  document.getElementById('btn-en').addEventListener('click', function () {
    applyLanguage('en');
  });
});