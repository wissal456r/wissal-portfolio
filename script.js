const languageSelector = document.getElementById("language");
const savedLanguage =
  localStorage.getItem("portfolioLanguage") || "en";
function addCVLinkToFooter() {
  const footer = document.querySelector(".footer-inner");

  if (!footer) {
    return;
  }
  let githubLink = footer.querySelector(
    'a[href*="github.com/wissal456r"]'
  );
  if (!githubLink) {
    githubLink = document.createElement("a");

    githubLink.href = "https://github.com/wissal456r";
    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";
    githubLink.textContent = "GitHub ↗";

    footer.appendChild(githubLink);
  }
  const footerLinks = document.createElement("div");

  footerLinks.style.display = "flex";
  footerLinks.style.alignItems = "center";
  footerLinks.style.flexWrap = "wrap";
  footerLinks.style.gap = "24px";
  footerLinks.style.marginLeft = "auto";

  footer.insertBefore(footerLinks, githubLink);
  footerLinks.appendChild(githubLink);
  const cvLink = document.createElement("a");

  cvLink.id = "portfolio-cv-link";
  cvLink.href = "cv-en.pdf";
  cvLink.target = "_blank";
  cvLink.rel = "noopener noreferrer";
  cvLink.textContent = "CV ↗";

  footerLinks.appendChild(cvLink);
}
addCVLinkToFooter();
function changeLanguage(selectedLanguage) {
  const lang = selectedLanguage === "fr" ? "fr" : "en";

  document.documentElement.lang = lang;
  document.querySelectorAll("[data-lang]").forEach(
    function (element) {
      const elementLanguage =
        element.getAttribute("data-lang");

      element.hidden = elementLanguage !== lang;
    }
  );
  if (languageSelector) {
    languageSelector.value = lang;
  }
  const cvLink = document.getElementById(
    "portfolio-cv-link"
  );

  if (cvLink) {
    if (lang === "fr") {
      cvLink.href = "cv-fr.pdf";
      cvLink.setAttribute(
        "aria-label",
        "Ouvrir mon CV en français"
      );
    } else {
      cvLink.href = "cv-en.pdf";
      cvLink.setAttribute(
        "aria-label",
        "Open my CV in English"
      );
    }
  }

  localStorage.setItem("portfolioLanguage", lang);
}
changeLanguage(savedLanguage);
if (languageSelector) {
  languageSelector.addEventListener(
    "change",
    function () {
      changeLanguage(languageSelector.value);
    }
  );
}
const themeButton = document.getElementById(
  "theme-toggle"
);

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






