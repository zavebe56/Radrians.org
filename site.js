
(function () {
  "use strict";

  var root = document.documentElement;
  var toggleBtn = document.getElementById("themeToggle");

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      if (toggleBtn) toggleBtn.classList.add("is-light");
    } else {
      root.removeAttribute("data-theme");
      if (toggleBtn) toggleBtn.classList.remove("is-light");
    }
  }

  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {

  }
  applyTheme(saved === "light" ? "light" : "dark");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
  
      }
    });
  }

  //IMAGE LIGHTBOX//

  var overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";
  overlay.innerHTML =
    '<button class="lightbox-close" aria-label="Close image">&times;</button>' +
    '<img class="lightbox-img" alt="">';
  document.body.appendChild(overlay);

  var lightboxImg = overlay.querySelector(".lightbox-img");
  var lightboxClose = overlay.querySelector(".lightbox-close");

  function openLightbox(src, alt) {
    if (!src) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    overlay.classList.add("active");
    document.body.classList.add("lightbox-lock");
  }

  function closeLightbox() {
    overlay.classList.remove("active");
    document.body.classList.remove("lightbox-lock");
    lightboxImg.src = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  function backgroundUrlOf(el) {
    var bg = getComputedStyle(el).backgroundImage;
    var match = bg && bg.match(/url\(["']?(.*?)["']?\)/);
    return match ? match[1] : null;
  }

  document.querySelectorAll(".box-image").forEach(function (el) {
    var url = backgroundUrlOf(el);
    if (!url) return;
    el.addEventListener("click", function (ev) {
      var details = el.closest("details.info-box");
      if (details && details.open) {
        ev.preventDefault();
        openLightbox(url, "");
      }
    });
  });


  document.querySelectorAll(".expand-image").forEach(function (el) {
    var url = backgroundUrlOf(el);
    if (!url) return;
    el.addEventListener("click", function () {
      openLightbox(url, "");
    });
  });


  document.querySelectorAll(".showcase-image").forEach(function (el) {
    var url = backgroundUrlOf(el);
    if (!url) return;
    el.addEventListener("click", function () {
      openLightbox(url, "");
    });
  });


  document.querySelectorAll(".gallery-item img").forEach(function (img) {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", function () {
      openLightbox(img.getAttribute("src"), img.getAttribute("alt") || "");
    });
  });

//map
  var mapInfoImage = document.getElementById("mapInfoImage");
  if (mapInfoImage) {
    mapInfoImage.addEventListener("click", function () {
      var url = backgroundUrlOf(mapInfoImage);
      if (url) openLightbox(url, "");
    });
  }
})();

(function () {
  "use strict";

 //jump

  function getHeaderOffset() {
    var header = document.querySelector("header");
    return header ? header.offsetHeight : 100;
  }

  function syncHeaderOffsetVar() {
    document.documentElement.style.setProperty(
      "--header-offset",
      getHeaderOffset() + "px"
    );
  }


  function jumpTo(target) {
    var htmlEl = document.documentElement;
    var prevScrollBehavior = htmlEl.style.scrollBehavior;

    htmlEl.style.scrollBehavior = "auto";

    target.scrollIntoView({ behavior: "auto", block: "start" });

    requestAnimationFrame(function () {
      htmlEl.style.scrollBehavior = prevScrollBehavior;
    });
  }

//open box
  function openAndJump(id) {
    var target = document.getElementById(id);

    if (!target) return;

    if (target.tagName === "DETAILS" && !target.open) {
      target.open = true;
    }

 
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        jumpTo(target);
      });
    });
  }


  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    var id = link.getAttribute("href").slice(1);

    if (!id) return;

    link.addEventListener("click", function (e) {
      e.preventDefault();
      openAndJump(id);
      history.pushState(null, "", "#" + id);
    });
  });


  if (window.location.hash) {
    var initialId = window.location.hash.slice(1);
    setTimeout(function () { openAndJump(initialId); }, 50);
  }

  syncHeaderOffsetVar();
  window.addEventListener("resize", syncHeaderOffsetVar);
})();
