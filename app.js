const sidebar = document.querySelector(".sidebar");
const mobileMenu = document.querySelector(".mobile-menu");
const searchInput = document.querySelector("#globalSearch");
const page = document.querySelector(".page");
const overviewMarkup = page.innerHTML;

const views = {
  overview: overviewMarkup,
  contacts: `
    <div class="page-heading">
      <div><p class="eyebrow">CRM DIRECTORY</p><h1>Contacts</h1></div>
      <button class="primary-button" type="button">+ Add contact</button>
    </div>
    <div class="metric-grid compact">
      <article class="metric-card"><div class="metric-label">Total contacts</div><div class="metric-value">2,847</div><div class="metric-change positive"><span>↑ 6.8%</span><small>this month</small></div></article>
      <article class="metric-card"><div class="metric-label">Active leads</div><div class="metric-value">428</div><div class="metric-change positive"><span>↑ 11.2%</span><small>this month</small></div></article>
      <article class="metric-card"><div class="metric-label">Converted</div><div class="metric-value">312</div><div class="metric-change positive"><span>↑ 8.4%</span><small>this month</small></div></article>
    </div>
    <article class="panel data-panel">
      <div class="panel-header deals-heading"><div><h2>Contact directory</h2><p>Recently active people</p></div><button class="filter-button" type="button">All status <span>⌄</span></button></div>
      <div class="table-wrap"><table><thead><tr><th>Contact</th><th>Company</th><th>Email</th><th>Status</th><th>Last activity</th><th>Owner</th></tr></thead>
      <tbody>
        <tr><td><span class="owner-avatar">AS</span><strong>Asif</strong></td><td>Stripe</td><td>asif@stripe.com</td><td><span class="status qualified">Active</span></td><td>Today, 9:42 AM</td><td>Bilal</td></tr>
        <tr><td><span class="owner-avatar green">AT</span><strong>Atif</strong></td><td>Notion</td><td>atif@notion.so</td><td><span class="status proposal">Lead</span></td><td>Yesterday</td><td>Bilal</td></tr>
        <tr><td><span class="owner-avatar coral">KH</span><strong>Khan</strong></td><td>Linear</td><td>khan@linear.app</td><td><span class="status closing">Customer</span></td><td>Oct 22</td><td>Ali</td></tr>
        <tr><td><span class="owner-avatar blue">AL</span><strong>Ali</strong></td><td>Figma</td><td>ali@figma.com</td><td><span class="status negotiation">Follow-up</span></td><td>Oct 20</td><td>Atif</td></tr>
      </tbody></table></div>
    </article>`,
  deals: `
    <div class="page-heading"><div><p class="eyebrow">SALES PIPELINE</p><h1>Deals</h1></div><button class="primary-button" type="button">+ Create deal</button></div>
    <div class="kanban">
      ${dealColumn("Qualified", "3 deals · $142.8k", ["Enterprise plan", "Team growth"])}
      ${dealColumn("Proposal", "2 deals · $118.4k", ["Platform expansion", "Security upgrade"])}
      ${dealColumn("Negotiation", "2 deals · $96.2k", ["Annual partnership", "Data integration"])}
      ${dealColumn("Closing", "1 deal · $78.5k", ["Global expansion"])}
    </div>`,
  analytics: `
    <div class="page-heading"><div><p class="eyebrow">PERFORMANCE</p><h1>Analytics</h1></div><div class="heading-actions"><button class="filter-button" type="button">Last 30 days <span>⌄</span></button><button class="export-button" type="button">Export</button></div></div>
    <div class="metric-grid compact">
      <article class="metric-card"><div class="metric-label">Revenue growth</div><div class="metric-value">+18.6%</div><div class="metric-change positive"><span>↑ 3.2 pts</span><small>quarterly</small></div></article>
      <article class="metric-card"><div class="metric-label">Sales cycle</div><div class="metric-value">24 days</div><div class="metric-change positive"><span>↓ 3 days</span><small>vs last period</small></div></article>
      <article class="metric-card"><div class="metric-label">Pipeline coverage</div><div class="metric-value">3.8×</div><div class="metric-change positive"><span>↑ 0.4×</span><small>vs target</small></div></article>
    </div>
    <div class="dashboard-grid">
      <article class="panel revenue-panel"><div class="panel-header"><div><h2>Deal conversion</h2><p>Qualified leads that become customers</p></div></div><div class="chart-summary"><strong>64.8%</strong><span class="metric-change positive">↑ 4.1%</span></div><div class="mini-chart"><div class="mini-bar" style="height:42%"></div><div class="mini-bar" style="height:55%"></div><div class="mini-bar" style="height:48%"></div><div class="mini-bar" style="height:68%"></div><div class="mini-bar" style="height:62%"></div><div class="mini-bar" style="height:78%"></div><div class="mini-bar" style="height:73%"></div><div class="mini-bar" style="height:88%"></div></div></article>
      <article class="panel activity-panel"><div class="panel-header"><div><h2>Team activity</h2><p>Completed actions</p></div></div><div class="activity-list"><div><span>Calls</span><strong>186</strong></div><div><span>Demos</span><strong>74</strong></div><div><span>Emails</span><strong>1,204</strong></div><div><span>Meetings</span><strong>92</strong></div></div></article>
    </div>`,
  reports: `
    <div class="page-heading"><div><p class="eyebrow">BUSINESS REPORTS</p><h1>Reports</h1></div><button class="primary-button" type="button">+ Create report</button></div>
    <div class="report-grid">
      ${reportCard("Revenue forecast", "Updated 12 minutes ago", "$312,400", "positive")}
      ${reportCard("Sales leader board", "Updated 1 hour ago", "Asif · $86.2k", "purple")}
      ${reportCard("Pipeline health", "Updated 3 hours ago", "Healthy", "positive")}
      ${reportCard("Customer acquisition", "Updated yesterday", "$4,210 CAC", "amber")}
      ${reportCard("Deal loss analysis", "Updated yesterday", "12 losses", "negative")}
      ${reportCard("Territory performance", "Updated Oct 22", "West +18%", "purple")}
    </div>`,
  settings: `
    <div class="page-heading"><div><p class="eyebrow">WORKSPACE</p><h1>Settings</h1></div><button class="primary-button save-settings" type="button">Save changes</button></div>
    <article class="panel data-panel settings-panel">
      <div class="panel-header deals-heading"><div><h2>Workspace preferences</h2><p>Manage your CRM workspace</p></div></div>
      <div class="settings-list">
        <label><span><strong>Workspace name</strong><small>Displayed across your CRM</small></span><input value="Arc Sales" /></label>
        <label><span><strong>Default currency</strong><small>Used in reports and forecasts</small></span><select><option>USD — US Dollar</option><option>EUR — Euro</option><option>GBP — British Pound</option></select></label>
        <label><span><strong>Weekly summary</strong><small>Email a pipeline report every Monday</small></span><input class="toggle-check" type="checkbox" checked /></label>
      </div>
    </article>`
};

function dealColumn(stage, summary, deals) {
  return `<section class="kanban-column"><div class="kanban-heading"><div><span class="stage-dot purple"></span><strong>${stage}</strong></div><small>${summary}</small></div>${deals.map((deal, index) => `<article class="deal-card"><strong>${deal}</strong><span>${index ? "$18,200" : "$24,500"}</span><div><span class="owner-avatar">${index ? "AT" : "AS"}</span><small>Due Oct ${28 + index}</small></div></article>`).join("")}</section>`;
}

function reportCard(title, updated, value, tone) {
  return `<article class="report-card" role="button" tabindex="0" data-report="${title}"><div class="report-icon ${tone}"><svg viewBox="0 0 24 24"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg></div><div class="report-copy"><h2>${title}</h2><p>${updated}</p></div><strong>${value}</strong><button type="button" aria-label="Open ${title}" data-open-report="${title}">→</button></article>`;
}

function openModal(content) {
  const existing = document.querySelector(".modal-backdrop");
  if (existing) existing.remove();

  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" role="presentation">
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        ${content}
      </section>
    </div>`);

  const backdrop = document.querySelector(".modal-backdrop");
  backdrop.querySelector(".modal-close").addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", handleModalEscape);
  backdrop.querySelector("input, select, textarea, button")?.focus();
}

function closeModal() {
  document.querySelector(".modal-backdrop")?.remove();
  document.removeEventListener("keydown", handleModalEscape);
}

function handleModalEscape(event) {
  if (event.key === "Escape") closeModal();
}

function openDealModal() {
  openModal(`
    <div class="modal-header"><div><p class="eyebrow">NEW OPPORTUNITY</p><h2 id="modalTitle">Create deal</h2></div><button class="modal-close" type="button" aria-label="Close">×</button></div>
    <form class="modal-form" id="dealForm">
      <label><span>Deal name</span><input name="name" required placeholder="e.g. Enterprise expansion"></label>
      <div class="form-row"><label><span>Company</span><input name="company" required placeholder="Company name"></label><label><span>Deal value</span><input name="value" required type="number" min="0" placeholder="25000"></label></div>
      <div class="form-row"><label><span>Stage</span><select name="stage"><option>Qualified</option><option>Proposal</option><option>Negotiation</option><option>Closing</option></select></label><label><span>Expected close</span><input name="date" required type="date"></label></div>
      <label><span>Owner</span><select name="owner"><option>Bilal</option><option>Asif</option><option>Atif</option><option>Khan</option><option>Ali</option></select></label>
      <div class="modal-actions"><button class="secondary-button modal-close-action" type="button">Cancel</button><button class="primary-button" type="submit">Create deal</button></div>
    </form>`);

  document.querySelector(".modal-close-action").addEventListener("click", closeModal);
  document.querySelector("#dealForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const value = Number(data.get("value"));
    const stage = data.get("stage");
    const owner = data.get("owner");
    const ownerInitials = { Bilal: "BI", Asif: "AS", Atif: "AT", Khan: "KH", Ali: "AL" };
    const column = Array.from(document.querySelectorAll(".kanban-column")).find((item) =>
      item.querySelector(".kanban-heading strong")?.textContent === stage);
    if (column) {
      column.insertAdjacentHTML("beforeend", `<article class="deal-card"><strong>${escapeHtml(name)}</strong><span>${formatCurrency(value)}</span><div><span class="owner-avatar">${ownerInitials[owner] || "BI"}</span><small>${escapeHtml(owner)}</small></div></article>`);
    }
    closeModal();
    showToast("Deal created");
    bindPageInteractions();
  });
}

function openContactModal() {
  openModal(`
    <div class="modal-header"><div><p class="eyebrow">CRM DIRECTORY</p><h2 id="modalTitle">Add contact</h2></div><button class="modal-close" type="button" aria-label="Close">×</button></div>
    <form class="modal-form" id="contactForm">
      <div class="form-row"><label><span>Full name</span><input name="name" required placeholder="Full name"></label><label><span>Company</span><input name="company" required placeholder="Company"></label></div>
      <label><span>Email</span><input name="email" required type="email" placeholder="name@company.com"></label>
      <label><span>Status</span><select name="status"><option>Active</option><option>Lead</option><option>Customer</option><option>Follow-up</option></select></label>
      <div class="modal-actions"><button class="secondary-button modal-close-action" type="button">Cancel</button><button class="primary-button" type="submit">Add contact</button></div>
    </form>`);

  document.querySelector(".modal-close-action").addEventListener("click", closeModal);
  document.querySelector("#contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name");
    const company = data.get("company");
    const email = data.get("email");
    const status = data.get("status");
    const statusClass = status.toLowerCase() === "follow-up" ? "negotiation" :
      status.toLowerCase() === "customer" ? "closing" :
      status.toLowerCase() === "lead" ? "proposal" : "qualified";

    document.querySelector(".page tbody")?.insertAdjacentHTML("afterbegin",
      `<tr><td><span class="owner-avatar">BI</span><strong>${escapeHtml(name)}</strong></td><td>${escapeHtml(company)}</td><td>${escapeHtml(email)}</td><td><span class="status ${statusClass}">${escapeHtml(status)}</span></td><td>Just now</td><td>Bilal</td></tr>`);
    closeModal();
    showToast("Contact added");
  });
}

function openReportModal(title) {
  const reportData = {
    "Revenue forecast": ["$312,400", "Forecasted revenue", "Based on weighted pipeline and historical close rates"],
    "Sales leader board": ["Asif · $86.2k", "Team ranking", "Top performers for the selected reporting period"],
    "Pipeline health": ["Healthy", "Pipeline status", "Coverage and deal velocity remain above target"],
    "Customer acquisition": ["$4,210 CAC", "Acquisition cost", "Average fully loaded cost to acquire a customer"],
    "Deal loss analysis": ["12 losses", "Lost opportunities", "Primary losses were budget and timing objections"],
    "Territory performance": ["West +18%", "Regional growth", "West territory growth compared with the previous period"]
  };
  const [value, subtitle, description] = reportData[title] || [title, "Report summary", "Report details"];
  openModal(`
    <div class="modal-header"><div><p class="eyebrow">REPORT DETAIL</p><h2 id="modalTitle">${escapeHtml(title)}</h2></div><button class="modal-close" type="button" aria-label="Close">×</button></div>
    <div class="report-detail">
      <div class="report-detail-value"><span>${escapeHtml(subtitle)}</span><strong>${escapeHtml(value)}</strong></div>
      <p>${escapeHtml(description)}</p>
      <div class="detail-bars">${[42,58,51,68,63,76,84,72].map((height) => `<i style="height:${height}%"></i>`).join("")}</div>
      <div class="modal-actions"><button class="secondary-button modal-close-action" type="button">Close</button><button class="primary-button report-export" type="button">Export report</button></div>
    </div>`);

  document.querySelector(".modal-close-action").addEventListener("click", closeModal);
  document.querySelector(".report-export").addEventListener("click", () => {
    showToast("Report exported");
  });
}

function openReportCreateModal() {
  openModal(`
    <div class="modal-header"><div><p class="eyebrow">NEW REPORT</p><h2 id="modalTitle">Create report</h2></div><button class="modal-close" type="button" aria-label="Close">×</button></div>
    <form class="modal-form" id="reportForm">
      <label><span>Report name</span><input name="name" required placeholder="e.g. Monthly revenue"></label>
      <label><span>Data source</span><select name="source"><option>Sales pipeline</option><option>Contacts</option><option>Revenue</option><option>Team activity</option></select></label>
      <label><span>Schedule</span><select name="schedule"><option>One-time</option><option>Daily</option><option>Weekly</option><option>Monthly</option></select></label>
      <div class="modal-actions"><button class="secondary-button modal-close-action" type="button">Cancel</button><button class="primary-button" type="submit">Create report</button></div>
    </form>`);
  document.querySelector(".modal-close-action").addEventListener("click", closeModal);
  document.querySelector("#reportForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name");
    document.querySelector(".report-grid")?.insertAdjacentHTML("afterbegin",
      `<article class="report-card" role="button" tabindex="0" data-report="${escapeHtml(name)}"><div class="report-icon purple"><span style="font-size:16px">+</span></div><div class="report-copy"><h2>${escapeHtml(name)}</h2><p>Created just now</p></div><strong>Draft</strong><button type="button" aria-label="Open ${escapeHtml(name)}" data-open-report="${escapeHtml(name)}">→</button></article>`);
    closeModal();
    showToast("Report created");
    bindPageInteractions();
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function showToast(message) {
  document.querySelector(".toast")?.remove();
  document.body.insertAdjacentHTML("beforeend", `<div class="toast" role="status">${escapeHtml(message)}</div>`);
  setTimeout(() => document.querySelector(".toast")?.remove(), 2200);
}

mobileMenu.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.addEventListener("click", (event) => {
  if (window.innerWidth <= 760 && sidebar.classList.contains("open") &&
      !sidebar.contains(event.target) && !mobileMenu.contains(event.target)) {
    sidebar.classList.remove("open");
  }
});

function bindPageInteractions() {
  document.querySelectorAll(".period-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".period-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });
  document.querySelectorAll(".export-button").forEach((button) => {
    button.addEventListener("click", () => {
      const original = button.innerHTML;
      button.textContent = "Exported";
      setTimeout(() => { button.innerHTML = original; }, 1400);
    });
  });
  document.querySelectorAll(".save-settings").forEach((button) => {
    button.addEventListener("click", () => {
      button.textContent = "Saved";
      setTimeout(() => { button.textContent = "Save changes"; }, 1400);
    });
  });
  document.querySelectorAll(".page-heading .primary-button").forEach((button) => {
    const label = button.textContent.trim();
    if (label === "+ Create deal") button.addEventListener("click", openDealModal);
    if (label === "+ Add contact") button.addEventListener("click", openContactModal);
    if (label === "+ Create report") button.addEventListener("click", openReportCreateModal);
  });
  document.querySelectorAll("[data-open-report], .report-card").forEach((element) => {
    const open = (event) => {
      if (event.target.closest("button") && !event.currentTarget.hasAttribute("data-open-report")) return;
      const title = element.dataset.openReport || element.dataset.report;
      if (title) openReportModal(title);
    };
    element.addEventListener("click", open);
    if (element.classList.contains("report-card")) {
      element.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") openReportModal(element.dataset.report);
      });
    }
  });
  document.querySelectorAll(".deal-card").forEach((card) => {
    card.addEventListener("click", () => openDealDetail(card));
  });
  filterCurrentTable();
}

function openDealDetail(card) {
  const title = card.querySelector("strong")?.textContent || "Deal";
  const value = card.querySelector(":scope > span")?.textContent || "$0";
  openModal(`
    <div class="modal-header"><div><p class="eyebrow">DEAL DETAIL</p><h2 id="modalTitle">${escapeHtml(title)}</h2></div><button class="modal-close" type="button" aria-label="Close">×</button></div>
    <div class="report-detail">
      <div class="report-detail-value"><span>Deal value</span><strong>${escapeHtml(value)}</strong></div>
      <p>Review the opportunity, update its stage, or continue the sales workflow.</p>
      <div class="modal-actions"><button class="secondary-button modal-close-action" type="button">Close</button><button class="primary-button deal-edit" type="button">Edit deal</button></div>
    </div>`);
  document.querySelector(".modal-close-action").addEventListener("click", closeModal);
  document.querySelector(".deal-edit").addEventListener("click", () => {
    closeModal();
    openDealModal();
  });
}

function filterCurrentTable() {
  const rows = document.querySelectorAll(".page tbody tr");
  const query = searchInput.value.trim().toLowerCase();
  rows.forEach((row) => {
    row.hidden = Boolean(query) && !row.textContent.toLowerCase().includes(query);
  });
}

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll(".page tbody tr").forEach((row) => {
    row.hidden = query && !row.textContent.toLowerCase().includes(query);
  });
});

document.querySelectorAll(".sidebar [data-view]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelectorAll(".sidebar [data-view]").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    page.innerHTML = views[link.dataset.view];
    sidebar.classList.remove("open");
    window.history.replaceState(null, "", `#${link.dataset.view}`);
    bindPageInteractions();
  });
});

bindPageInteractions();

const initialView = window.location.hash.slice(1);
if (views[initialView]) {
  const initialLink = document.querySelector(`.sidebar [data-view="${initialView}"]`);
  if (initialLink) initialLink.click();
}

window.addEventListener("hashchange", () => {
  const viewName = window.location.hash.slice(1);
  const link = document.querySelector(`.sidebar [data-view="${viewName}"]`);
  if (link && link.dataset.view !== document.querySelector(".sidebar [data-view].active")?.dataset.view) {
    link.click();
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});
