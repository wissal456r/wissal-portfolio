function updateImagePaths() {

  const imagePaths = {
    "wissal-professional-photo-2.png":
      "assets/wissal-professional-photo-2.png",

    "wafasalaf.png":
      "assets/wafasalaf.png"
  };

  document.querySelectorAll("img[src]").forEach(
    function (image) {

      const originalSource =
        image.getAttribute("src") || "";

      let newSource = null;
      const filename = originalSource
        .split("?")[0]
        .split("#")[0]
        .split("/")
        .pop();

      if (imagePaths[filename]) {
        newSource = imagePaths[filename];
      }
      if (
        originalSource.includes("commons.wikimedia.org") &&
        originalSource.includes("Meyer")
      ) {
        newSource =
          "assets/Meyer%20%26%20Meyer%20Since%201902%20Logo.png";
      }

      if (newSource && originalSource !== newSource) {

        image.addEventListener("load", function () {

          image.style.removeProperty("display");

          if (image.parentElement) {
            image.parentElement.classList.remove(
              "logo-error"
            );
          }

          const fallback = image.nextElementSibling;

          if (
            fallback &&
            fallback.classList.contains(
              "company-logo-fallback"
            )
          ) {
            fallback.style.display = "none";
          }

        });

        image.setAttribute("src", newSource);
      }

    }
  );
}
updateImagePaths();
const languageSelector =
  document.getElementById("language");

const savedLanguage =
  localStorage.getItem("portfolioLanguage") || "en";
function addCVLinkToFooter() {

  const footer = document.querySelector(
    ".footer-inner"
  );

  if (!footer) {
    return;
  }
  let githubLink = footer.querySelector(
    'a[href*="github.com/wissal456r"]'
  );
  if (!githubLink) {

    githubLink = document.createElement("a");

    githubLink.href =
      "https://github.com/wissal456r";

    githubLink.target = "_blank";

    githubLink.rel = "noopener noreferrer";

    githubLink.textContent = "GitHub ↗";

    footer.appendChild(githubLink);
  }
  if (
    document.getElementById("portfolio-cv-link")
  ) {
    return;
  }
  const footerLinks =
    document.createElement("div");

  footerLinks.style.display = "flex";

  footerLinks.style.alignItems = "center";

  footerLinks.style.flexWrap = "wrap";

  footerLinks.style.gap = "24px";

  footerLinks.style.marginLeft = "auto";

  footer.insertBefore(
    footerLinks,
    githubLink
  );
  footerLinks.appendChild(githubLink);
  const cvLink = document.createElement("a");

  cvLink.id = "portfolio-cv-link";
  cvLink.href =
    "assets/documents/cv-en.pdf";

  cvLink.target = "_blank";

  cvLink.rel = "noopener noreferrer";

  cvLink.textContent = "CV ↗";

  cvLink.setAttribute(
    "aria-label",
    "Open my CV in English"
  );

  footerLinks.appendChild(cvLink);

}
addCVLinkToFooter();
function changeLanguage(selectedLanguage) {

  const lang =
    selectedLanguage === "fr" ? "fr" : "en";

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
  const cvLink =
    document.getElementById("portfolio-cv-link");

  if (cvLink) {

    if (lang === "fr") {

      cvLink.href =
        "assets/documents/cv-fr.pdf";

      cvLink.setAttribute(
        "aria-label",
        "Ouvrir mon CV en français"
      );

    } else {

      cvLink.href =
        "assets/documents/cv-en.pdf";

      cvLink.setAttribute(
        "aria-label",
        "Open my CV in English"
      );

    }

  }

  localStorage.setItem(
    "portfolioLanguage",
    lang
  );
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
const themeButton =
  document.getElementById("theme-toggle");

const savedTheme =
  localStorage.getItem("portfolioTheme") || "dark";
document.documentElement.dataset.theme =
  savedTheme;

if (themeButton) {

  themeButton.addEventListener(
    "click",
    function () {

      const currentTheme =
        document.documentElement.dataset.theme;

      const newTheme =
        currentTheme === "dark"
          ? "light"
          : "dark";

      document.documentElement.dataset.theme =
        newTheme;

      localStorage.setItem(
        "portfolioTheme",
        newTheme
      );

    }
  );

}
function addSkipLink() {

  const mainContent =
    document.querySelector("main");

  if (!mainContent) {
    return;
  }
  mainContent.id = mainContent.id || "main-content";

  mainContent.setAttribute(
    "tabindex",
    "-1"
  );
  if (
    document.querySelector(".skip-link")
  ) {
    return;
  }

  const skipLink =
    document.createElement("a");

  skipLink.className = "skip-link";

  skipLink.href = "#" + mainContent.id;

  const label =
    document.documentElement.lang === "fr"
      ? "Aller au contenu principal"
      : "Skip to main content";

  skipLink.textContent = label;
  document.body.insertBefore(
    skipLink,
    document.body.firstChild
  );
  skipLink.addEventListener(
    "click",
    function () {

      mainContent.focus();

    }
  );

}
addSkipLink();
if (languageSelector) {

  languageSelector.addEventListener(
    "change",
    function () {

      const skipLink =
        document.querySelector(".skip-link");

      if (skipLink) {

        skipLink.textContent =
          languageSelector.value === "fr"
            ? "Aller au contenu principal"
            : "Skip to main content";

      }

    }
  );

}
