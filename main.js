(function () {
  "use strict";

  /* Theme toggle */

  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var label = document.getElementById("theme-toggle-label");
  var sun = toggle ? toggle.querySelector(".icon-sun") : null;
  var moon = toggle ? toggle.querySelector(".icon-moon") : null;
  var stored = null;
  var metaColors = document.querySelectorAll('meta[name="theme-color"]');

  try {
    stored = window.localStorage.getItem("luca-theme");
  } catch (error) {
    stored = null;
  }

  if (stored === "light" || stored === "dark") {
    root.setAttribute("data-theme", stored);
  }

  function currentTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") {
      return attr;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function render() {
    var theme = currentTheme();

    if (metaColors.length) {
      for (var i = 0; i < metaColors.length; i++) {
        metaColors[i].setAttribute("content", theme === "dark" ? "#0e1114" : "#fbfaf7");
      }
    }

    if (!toggle || !label) {
      return;
    }

    var next = theme === "dark" ? "light" : "dark";
    label.textContent = theme === "dark" ? "Light" : "Dark";
    toggle.setAttribute("aria-label", "Switch to " + next + " theme");

    if (sun && moon) {
      if (theme === "dark") {
        sun.setAttribute("hidden", "");
        moon.removeAttribute("hidden");
      } else {
        sun.removeAttribute("hidden");
        moon.setAttribute("hidden", "");
      }
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem("luca-theme", next);
      } catch (error) {
        /* storage unavailable; theme still applies for this view */
      }
      render();
    });
  }

  render();

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  if (media && typeof media.addEventListener === "function") {
    media.addEventListener("change", function () {
      if (!root.hasAttribute("data-theme")) {
        render();
      }
    });
  }

  /* Copy phone number */

  var copyButton = document.getElementById("copy-phone");
  var copyLabel = copyButton ? copyButton.querySelector(".copy-label") : null;
  var copyStatus = document.getElementById("copy-status");
  var phoneLink = document.querySelector(".contact-phone a");
  var copyTimer = null;

  function resetCopy() {
    if (copyLabel) {
      copyLabel.textContent = "Copy number";
    }
    if (copyStatus) {
      copyStatus.textContent = "";
    }
  }

  function copySucceeded() {
    if (copyLabel) {
      copyLabel.textContent = "Copied";
    }
    if (copyStatus) {
      copyStatus.textContent = "Phone number copied";
    }
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(resetCopy, 2000);
  }

  function copyFailed() {
    if (copyStatus) {
      copyStatus.textContent = "Couldn't copy. The number is selected so you can copy it.";
    }
    if (phoneLink && window.getSelection) {
      var range = document.createRange();
      range.selectNodeContents(phoneLink);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  }

  if (copyButton && copyLabel && copyStatus) {
    copyButton.addEventListener("click", function () {
      var value = copyButton.getAttribute("data-copy") || "";
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(value).then(copySucceeded, copyFailed);
      } else {
        copyFailed();
      }
    });
  }

  /* Active section in the nav */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = [];

  navLinks.forEach(function (link) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) {
      sections.push(target);
    }
  });

  if ("IntersectionObserver" in window && sections.length) {
    var inBand = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          inBand[entry.target.id] = entry.isIntersecting;
        });

        var activeId = null;
        navLinks.forEach(function (link) {
          var id = link.getAttribute("href").slice(1);
          if (inBand[id]) {
            activeId = id;
          }
        });

        navLinks.forEach(function (link) {
          if (link.getAttribute("href") === "#" + activeId) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
