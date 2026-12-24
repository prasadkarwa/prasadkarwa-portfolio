const modal = document.querySelector("[data-magnet-modal]");
const form = document.querySelector("[data-magnet-form]");
const status = document.querySelector("[data-magnet-status]");

function showStatus(kind, text) {
  if (!status) return;
  status.hidden = false;
  status.className = `form-status is-${kind}`;
  status.textContent = text;
}

function openModal() {
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add("magnet-open");
  modal.querySelector("input[name='name']")?.focus();
}

function closeModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove("magnet-open");
}

document.querySelectorAll("[data-open-magnet]").forEach((btn) => {
  btn.addEventListener("click", openModal);
});
document.querySelectorAll("[data-close-magnet]").forEach((btn) => {
  btn.addEventListener("click", closeModal);
});
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  const payload = Object.fromEntries(new FormData(form).entries());
  button.disabled = true;
  showStatus("wait", "Saving…");
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      showStatus("err", data.error || "Could not save. Try again.");
      button.disabled = false;
      return;
    }
    window.location.href = data.thanks;
  } catch {
    showStatus("err", "Network error. Try again or email prasad@happyfying.com.");
    button.disabled = false;
  }
});

const download = document.querySelector("[data-pdf-download]");
if (download) {
  const token = new URLSearchParams(window.location.search).get("t");
  const missing = document.querySelector("[data-thanks-missing]");
  if (!token) {
    download.setAttribute("aria-disabled", "true");
    download.removeAttribute("href");
    if (missing) missing.hidden = false;
  } else {
    download.href = `/api/lead-download?t=${encodeURIComponent(token)}`;
  }
}
