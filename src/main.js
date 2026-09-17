import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const yearEl = document.querySelector("[data-year]");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const loader = document.querySelector("[data-loader]");
const loaderBar = loader?.querySelector("i");
const loaderWord = document.querySelector("[data-loader-word]");

const words = ["Growth", "Clicks", "Clients"];
let wordIndex = 0;

if (!reduced && loaderWord) {
  const cycle = window.setInterval(() => {
    wordIndex = (wordIndex + 1) % words.length;
    loaderWord.textContent = words[wordIndex];
  }, 420);

  gsap.to(loaderBar, { width: "100%", duration: 1.35, ease: "power2.inOut" });

  window.setTimeout(() => {
    window.clearInterval(cycle);
    loader?.classList.add("is-done");
    boot();
  }, 1700);
} else {
  loader?.classList.add("is-done");
  boot();
}

function boot() {
  if (!reduced) {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  animateHero();
  revealOnScroll();
  countStats();
  magneticButtons();
  customCursor();
  mobileNav();
  leadForm();
}

function leadForm() {
  const form = document.getElementById("lead-form");
  const status = document.querySelector("[data-form-status]");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  if (params.get("sent") === "1") {
    showStatus(
      status,
      "ok",
      "Message received. If leads are not in the inbox yet, click the Cloudflare verification link sent to prasad@happyfying.com, then try once more."
    );
  } else if (params.get("sent") === "0") {
    showStatus(status, "err", "Could not send. Email prasad@happyfying.com directly.");
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const name = (form.elements.namedItem("name")?.value || "").trim();
    const email = (form.elements.namedItem("email")?.value || "").trim();
    const phone = (form.elements.namedItem("phone")?.value || "").trim();
    const brand = (form.elements.namedItem("brand")?.value || "").trim();
    const need = (form.elements.namedItem("need")?.value || "").trim();
    const message = (form.elements.namedItem("message")?.value || "").trim();
    const honey = (form.elements.namedItem("_honey")?.value || "").trim();

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 8) {
      showStatus(status, "err", "Please add a valid contact number.");
      form.elements.namedItem("phone")?.focus();
      return;
    }

    button.disabled = true;
    showStatus(status, "wait", "Sending…");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, phone, brand, need, message, _honey: honey }),
      });
      const data = await res.json().catch(() => ({}));

      if (data.needsActivation) {
        showStatus(status, "wait", data.message);
        return;
      }

      if (!res.ok || data.ok === false) {
        showStatus(status, "err", data.error || "Could not send. Email prasad@happyfying.com directly.");
        return;
      }

      form.reset();
      showStatus(status, "ok", data.message || "Sent. Check prasad@happyfying.com — I’ll reply if it’s a fit.");
    } catch {
      showStatus(status, "err", "Network error. Email prasad@happyfying.com or WhatsApp +91 94212 19919.");
    } finally {
      button.disabled = false;
    }
  });
}

function prefillNeedFromCtas() {
  const select = document.querySelector("#lead-form select[name='need']");
  if (!select) return;

  const applyNeed = (need) => {
    const match = [...select.options].some((option) => option.value === need);
    if (!match) return;
    select.value = need;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    select.classList.remove("is-prefilled");
    void select.offsetWidth;
    select.classList.add("is-prefilled");
    window.setTimeout(() => select.classList.remove("is-prefilled"), 1800);
  };

  const fromQuery = new URLSearchParams(window.location.search).get("need");
  if (fromQuery) applyNeed(fromQuery);

  document.querySelectorAll("a[href='#contact'][data-need], a[data-need][href*='#contact']").forEach((link) => {
    link.addEventListener("click", () => {
      applyNeed(link.dataset.need);
    });
  });
}

function showStatus(el, kind, text) {
  if (!el) return;
  el.hidden = false;
  el.className = `form-status is-${kind}`;
  el.textContent = text;
}

function animateHero() {
  if (reduced) {
    gsap.set(".hero-title .line span, .reveal", { y: 0, opacity: 1 });
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.to(".hero-title .line span", {
    y: 0,
    duration: 1.15,
    stagger: 0.12,
    delay: 0.05,
  }).to(
    ".reveal",
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.08,
    },
    "-=0.7"
  );
}

function revealOnScroll() {
  if (reduced) return;

    gsap.utils.toArray(".case, .service-grid article, .steps li, .why-grid article, .brand-grid li, .tool-card").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
      },
      y: 36,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  });
}

function countStats() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";

    const obj = { val: 0 };
    const tween = () =>
      gsap.to(obj, {
        val: end,
        duration: reduced ? 0 : 1.6,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = `${Math.round(obj.val)}${suffix}`;
        },
      });

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      tween();
    };

    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: play,
    });

    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      play();
    }
  });
}

function magneticButtons() {
  if (!finePointer || reduced) return;

  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      gsap.to(btn, { x: x * 0.28, y: y * 0.28, duration: 0.35, ease: "power3.out" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.4)" });
    });
  });
}

function customCursor() {
  if (!finePointer) return;
  document.body.classList.add("has-cursor");
  const cursor = document.querySelector(".cursor");
  if (!cursor) return;

  window.addEventListener("pointermove", (e) => {
    cursor.classList.add("is-on");
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.18, ease: "power3.out" });
  });

  document.querySelectorAll("a, button, summary, input, textarea, select").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
  });
}

function mobileNav() {
  const nav = document.querySelector("[data-nav]");
  const toggle = document.querySelector("[data-menu]");
  const links = nav?.querySelectorAll("a") || [];

  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

prefillNeedFromCtas();
