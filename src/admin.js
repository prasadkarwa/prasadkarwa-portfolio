const loginCard = document.querySelector("[data-admin-login]");
const app = document.querySelector("[data-admin-app]");
const pagesEl = document.querySelector("[data-admin-pages]");
const tableWrap = document.querySelector("[data-admin-table]");
const rowsEl = document.querySelector("[data-admin-rows]");
const crumb = document.querySelector("[data-admin-crumb]");
const csv = document.querySelector("[data-admin-csv]");
const loginStatus = document.querySelector("[data-admin-login-status]");

function showLogin(message) {
  loginCard.hidden = false;
  app.hidden = true;
  if (message) {
    loginStatus.hidden = false;
    loginStatus.className = "form-status is-err";
    loginStatus.textContent = message;
  }
}

function showApp() {
  loginCard.hidden = true;
  app.hidden = false;
}

async function api(path, options) {
  const res = await fetch(path, { credentials: "same-origin", ...options });
  const type = res.headers.get("content-type") || "";
  const data = type.includes("application/json") ? await res.json().catch(() => ({})) : {};
  return { res, data };
}

async function loadPages() {
  const { res, data } = await api("/api/admin/pages");
  if (res.status === 401) {
    showLogin();
    return;
  }
  showApp();
  tableWrap.hidden = true;
  pagesEl.hidden = false;
  crumb.textContent = "Lead pages";
  pagesEl.innerHTML = (data.pages || [])
    .map(
      (page) => `<button class="admin-page-btn" type="button" data-open-page="${page.slug}">
        <strong>${page.title}</strong>
        <span>${page.count} submission${page.count === 1 ? "" : "s"} · click to see database</span>
      </button>`
    )
    .join("");
}

async function loadTable(slug) {
  const { res, data } = await api(`/api/admin/leads?page=${encodeURIComponent(slug)}`);
  if (res.status === 401) {
    showLogin();
    return;
  }
  pagesEl.hidden = true;
  tableWrap.hidden = false;
  crumb.textContent = data.page?.title || slug;
  csv.href = `/api/admin/leads?page=${encodeURIComponent(slug)}&format=csv`;
  const leads = data.leads || [];
  rowsEl.innerHTML = leads.length
    ? leads
        .map(
          (row) => `<tr>
            <td>${row.date}</td>
            <td>${row.time}</td>
            <td>${escapeHtml(row.name)}</td>
            <td>${escapeHtml(row.company)}</td>
            <td>${escapeHtml(row.phone)}</td>
            <td>${escapeHtml(row.email)}</td>
            <td>${escapeHtml(row.wants_marketing)}</td>
          </tr>`
        )
        .join("")
    : `<tr><td colspan="7">No submissions yet.</td></tr>`;
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

document.querySelector("[data-admin-login-form]")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const password = event.currentTarget.password.value;
  const { res, data } = await api("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) {
    showLogin(data.error || "Could not sign in.");
    return;
  }
  await loadPages();
});

document.querySelector("[data-admin-logout]")?.addEventListener("click", async () => {
  await api("/api/admin/logout", { method: "POST" });
  showLogin();
});

document.querySelector("[data-admin-back]")?.addEventListener("click", loadPages);

pagesEl?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-open-page]");
  if (btn) loadTable(btn.dataset.openPage);
});

const session = await api("/api/admin/session");
if (session.data.ok) await loadPages();
else showLogin();
