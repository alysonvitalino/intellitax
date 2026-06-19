document.addEventListener("DOMContentLoaded", function () {

  const toggle = document.querySelector(".nav-toggle");
  const panel = document.querySelector(".mobile-panel");
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      const open = panel.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        panel.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.setAttribute("aria-expanded", "false");
    q.addEventListener("click", function () {
      const isOpen = item.classList.contains("open");
      // fecha todos (comportamento sanfona)
      faqItems.forEach(function (other) {
        other.classList.remove("open");
        const oa = other.querySelector(".faq-a");
        const oq = other.querySelector(".faq-q");
        if (oa) oa.style.maxHeight = null;
        if (oq) oq.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  const form = document.querySelector("#contact-form");
  if (form) {
    const success = document.querySelector("#form-success");

    const showError = function (field, on) {
      field.classList.toggle("error", on);
    };

    const validateEmail = function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      let ok = true;

      const required = form.querySelectorAll("[data-required]");
      required.forEach(function (input) {
        const field = input.closest(".field");
        const value = input.value.trim();
        let invalid = value === "";
        if (input.type === "email" && value !== "") invalid = !validateEmail(value);
        showError(field, invalid);
        if (invalid) ok = false;
      });

      if (ok) {
        form.reset();
        if (success) {
          success.classList.add("show");
          success.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(function () { success.classList.remove("show"); }, 5000);
        }
      }
    });

    form.querySelectorAll("[data-required]").forEach(function (input) {
      input.addEventListener("input", function () {
        input.closest(".field").classList.remove("error");
      });
    });
  }

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

});
