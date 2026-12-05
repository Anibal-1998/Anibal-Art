const LANG_STORAGE_KEY = "site_language";
const DEFAULT_LANG = "en";

function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    { pageLanguage: DEFAULT_LANG, autoDisplay: false },
    "google_translate_element"
  );
}

function setGoogleTransCookie(lang) {
  const cookieVal = `/en/${lang}`;
  document.cookie = `googtrans=${cookieVal}; path=/;`;
  if (window.location.hostname) {
    document.cookie = `googtrans=${cookieVal}; path=/; domain=${window.location.hostname};`;
  }
}

// Establece la cookie antes de que la página renderice completamente
(function initSavedLanguage() {
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY) || DEFAULT_LANG;
  setGoogleTransCookie(savedLang);
})();

document.addEventListener("DOMContentLoaded", () => {
  const langSelect = document.getElementById("lang-select");
  if (!langSelect) return;

  const currentLang = localStorage.getItem(LANG_STORAGE_KEY) || DEFAULT_LANG;
  langSelect.value = currentLang;

  langSelect.addEventListener("change", (e) => {
    const selectedLang = e.target.value;
    localStorage.setItem(LANG_STORAGE_KEY, selectedLang);
    setGoogleTransCookie(selectedLang);
    window.location.reload();
  });
});