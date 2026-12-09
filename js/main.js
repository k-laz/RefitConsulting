// Nav background on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: sent to FormSubmit's AJAX endpoint, which emails each submission
document.querySelectorAll("form.form").forEach((form) => {
  const status = form.querySelector(".form__status");
  const button = form.querySelector('button[type="submit"]');
  const endpoint = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "Sending...";
    button.disabled = true;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== "true") throw new Error(data.message || "Request failed");
      form.reset();
      status.textContent = "Thanks! We'll be in touch within one business day.";
    } catch {
      status.textContent = "Something went wrong. Please email refit.consulting@gmail.com instead.";
    } finally {
      button.disabled = false;
    }
  });
});

// Pause the hero graphic's motion for visitors who prefer reduced motion
const art = document.querySelector(".hero__art");
if (art && window.matchMedia("(prefers-reduced-motion: reduce)").matches) art.pauseAnimations();
