document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.querySelector(".mobile-panel");

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      var isOpen = panel.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Track clicks that start a WhatsApp rental inquiry.
  document.querySelectorAll('a[href^="https://wa.me/972503137843"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === "_blank" || typeof window.gtag !== "function") return;

      event.preventDefault();
      var url = link.href;
      var navigated = false;
      var navigate = function () {
        if (navigated) return;
        navigated = true;
        window.location.href = url;
      };

      window.setTimeout(navigate, 2100);
      try {
        window.gtag('event', 'ads_conversion___1', {
          event_callback: navigate,
          event_timeout: 2000
        });
      } catch (error) {
        navigate();
      }
    });
  });
});
