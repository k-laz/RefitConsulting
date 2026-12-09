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

// Contact form: swaps to a "Message sent" confirmation the moment Send is clicked,
// then delivers to FormSubmit (which emails each submission) in the background.
// FormSubmit can take several seconds to answer; if it fails, the form comes back
// with the visitor's text restored and an error message.
document.querySelectorAll("form.form").forEach((form) => {
  const status = form.querySelector(".form__status");
  const endpoint = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");

  form.querySelector(".form__again").addEventListener("click", () => {
    form.classList.remove("is-sent");
    status.textContent = "";
    form.querySelector("input:not([type=hidden]):not([name=_honey])").focus();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    form.reset();
    status.textContent = "";
    form.classList.add("is-sent");

    fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" }, keepalive: true })
      .then(async (res) => {
        const json = await res.json().catch(() => ({}));
        if (!res.ok || String(json.success) !== "true") throw new Error(json.message || "Request failed");
      })
      .catch(() => {
        for (const [name, value] of data) {
          const field = form.elements[name];
          if (field && field.type !== "hidden" && name !== "_honey") field.value = value;
        }
        form.classList.remove("is-sent");
        status.textContent = "Sorry, your message didn't send. Please try again or email refit.consulting@gmail.com.";
      });
  });
});

// Pause the hero graphic's motion for visitors who prefer reduced motion
const art = document.querySelector(".hero__art");
if (art && window.matchMedia("(prefers-reduced-motion: reduce)").matches) art.pauseAnimations();
