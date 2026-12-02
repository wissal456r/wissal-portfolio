const languageSelector = document.getElementById("language");
const savedLanguage =
  localStorage.getItem("portfolioLanguage") || "en";
function changeLanguage(selectedLanguage) {
  const lang = selectedLanguage === "fr" ? "fr" : "en";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-lang]").forEach(function (element) {
    const elementLanguage = element.getAttribute("data-lang");
    element.hidden = elementLanguage !== lang;
  });
  if (languageSelector) {
    languageSelector.value = lang;
  }
  localStorage.setItem("portfolioLanguage", lang);
}
changeLanguage(savedLanguage);
if (languageSelector) {

  languageSelector.addEventListener("change", function () {
    changeLanguage(languageSelector.value);
  });
}
const themeButton = document.getElementById("theme-toggle");
const savedTheme =
  localStorage.getItem("portfolioTheme") || "dark";

document.documentElement.dataset.theme = savedTheme;
if (themeButton) {
  themeButton.addEventListener("click", function () {
    const currentTheme =
      document.documentElement.dataset.theme;
    const newTheme =
      currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = newTheme;
    localStorage.setItem("portfolioTheme", newTheme);
  });
}





