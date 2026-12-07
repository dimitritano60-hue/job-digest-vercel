const DEFAULT_CRITERIA = {
  postes: [
    "Assistant marketing",
    "Assistant chargé d'affaires PMI/PME",
    "Assistant financier",
    "Middle office chargé d'affaires entreprise"
  ],
  motsCles: ["PME", "TPE", "banque", "microfinance", "risque", "recouvrement", "conformité"],
  competences: ["IA générative", "Analyse financière", "Audit & contrôle permanent", "Conformité", "Service clientèle entreprise"],
  lieux: ["Abidjan", "Accra", "Télétravail (Remote)"],
  contrats: ["Freelance", "Mission / Conseil"]
};

const VERIFIED_SCRAPED_JOBS = [
  { id: "nj-1", score: 8, sourceEngine: "Novojob", title: "01 ANALYSTE CREDIT H/F", organization: "BOA CI", location: "Abidjan", contract: "CDI (Vivier)", publishedDate: "30/11/2026", summary: "Analyse contradictoire des dossiers de crédit (rentabilité, garanties, risques), reporting engagements et secrétariat du Comité de crédit.", matchedKeywords: ["Banque", "Analyse financière", "Risque", "Conformité"], url: "https://www.novojob.com/cote-d-ivoire/offres-d-emploi/offre-d-emploi/cote-d-ivoire/abidjan/136924-01-analyste-credit-h-f" },
  { id: "nj-2", score: 8, sourceEngine: "Novojob", title: "01 CHARGE DE CLIENTELE SENIOR PME H/F", organization: "BOA CI", location: "Abidjan", contract: "CDI (Vivier)", publishedDate: "30/11/2026", summary: "Accompagner le réseau d'agences sur le pilotage commercial PME, le suivi de la performance (PNB) et les actions marketing.", matchedKeywords: ["Banque", "PME", "Service clientèle", "Risque"], url: "https://www.novojob.com/cote-d-ivoire/offres-d-emploi/offre-d-emploi/cote-d-ivoire/abidjan/136928-01-charge-de-clientele-senior-pme-h-f" },
  { id: "ed-1", score: 8, sourceEngine: "Educarriere.ci", title: "Audit financier & diligences LCB/FT/Sanctions (GUDE-PME)", organization: "GUDE-PME", location: "Abidjan", contract: "Mission / AO", publishedDate: "03/12/2026", summary: "Recrutement pour l'audit financier, les diligences LCB/FT/Sanctions et le contrôle interne du projet Choose Africa 2 Côte d'Ivoire.", matchedKeywords: ["PME", "Audit", "Conformité", "Analyse financière"], url: "https://appelsdoffres.educarriere.ci/ao-1668-recrutement-d-un-cabinet-pour-l-audit-financier-des-diligences-lcb-ft-sanctions-du-systeme-de-controle-interne-et-de-la-passation-des-marches-du-projet-choose-africa-2-cote-d-ivoire-.html" },
  { id: "jb-1", score: 8, sourceEngine: "Jobberman", title: "MSME Business Development Associate", organization: "RecTrain Services", location: "Accra", contract: "Temps plein", publishedDate: "03/12/2026", summary: "Acquisition et gestion d'un portefeuille TPE/PME (MSME) pour dépôts, paiements et crédits, onboarding KYC et conformité.", matchedKeywords: ["TPE", "PME", "Banque", "Microfinance", "Conformité"], url: "https://www.jobberman.com.gh/listings/msme-business-development-associate-r8p77j" },
  { id: "ed-2", score: 7, sourceEngine: "Educarriere.ci", title: "Business Development Associate / Client Relations", organization: "Genser Energy", location: "Abidjan", contract: "Temps plein", publishedDate: "04/12/2026", summary: "Développement commercial B2B et gestion de la relation clientèle entreprise grands comptes.", matchedKeywords: ["Service clientèle", "PME", "B2B"], url: "https://emploi.educarriere.ci/offre-159217-business-development-associate-client-relations.html" },
  { id: "ed-3", score: 7, sourceEngine: "Educarriere.ci", title: "ASSISTANT(E) COMPTABLE, RH ET ADMINISTRATIF(VE)", organization: "ZINA SARL", location: "Abidjan", contract: "Emploi", publishedDate: "04/12/2026", summary: "Tenue comptable courante, suivi administratif et appui financier au sein d'une PME à Abidjan.", matchedKeywords: ["Assistant financier", "PME", "Comptabilité"], url: "https://emploi.educarriere.ci/offre-159411-assistant-e-comptable-rh-et-administratif-ve.html" },
  { id: "ed-4", score: 7, sourceEngine: "Educarriere.ci", title: "Expert en Financement du Développement & Bailleurs", organization: "Raynal & Fadika RH", location: "Abidjan", contract: "Conseil", publishedDate: "03/12/2026", summary: "Structuration de financements, analyse financière de projets et coordination avec les bailleurs.", matchedKeywords: ["Analyse financière", "Banque", "Financement"], url: "https://emploi.educarriere.ci/offre-159352-expert-en-financement-du-developpement-et-partenariats-bailleurs.html" },
  { id: "pj-1", score: 7, sourceEngine: "Projobivoire", title: "Responsable Communication Marketing & Commercial (H/F)", organization: "HR Business Center", location: "Abidjan", contract: "Emploi", publishedDate: "05/12/2026", summary: "Pilotage de la stratégie marketing et commerciale, acquisition clients et visibilité B2B/B2C à Abidjan.", matchedKeywords: ["Marketing", "Commercial", "Abidjan"], url: "https://projobivoire.com/jobs/responsable-communication-marketing-et-commercial-h-f-hr-business-center-abidjan/" },
  { id: "pj-2", score: 7, sourceEngine: "Projobivoire", title: "Stagiaire Assistant Plan de Continuité d'Activité (H/F)", organization: "NSIA Banque", location: "Abidjan", contract: "Stage", publishedDate: "04/12/2026", summary: "Appui à la gestion des risques opérationnels, conformité et plan de continuité d'activité bancaire.", matchedKeywords: ["Banque", "Risque", "Conformité", "Audit"], url: "https://projobivoire.com/jobs/stagiaire-assistant-plan-de-continuite-dactivite-h-f-nsia-banque-abidjan/" },
  { id: "iv-1", score: 7, sourceEngine: "Ivoiremploi", title: "Chargé de stratégie marketing", organization: "HRF Partners", location: "Abidjan", contract: "CDD", publishedDate: "04/12/2026", summary: "Élaboration et déploiement de campagnes marketing et acquisition client à Abidjan.", matchedKeywords: ["Marketing", "Abidjan"], url: "https://ivoiremploi.com/06-charge-de-strategie-marketing-hrf-partners/" },
  { id: "jb-2", score: 7, sourceEngine: "Jobberman", title: "Senior Credit Officer", organization: "Employeur anonyme", location: "Accra", contract: "Temps plein", publishedDate: "05/12/2026", summary: "Évaluation de solvabilité PME/Corporate (bilans, cash-flows, ratios), structuration de crédits et suivi des risques.", matchedKeywords: ["Banque", "PME", "Analyse financière", "Risque"], url: "https://www.jobberman.com.gh/listings/senior-credit-officer-k846mv" },
  { id: "pj-3", score: 6, sourceEngine: "Projobivoire", title: "Assistant Paie (H/F)", organization: "SIVOP", location: "Abidjan", contract: "Emploi", publishedDate: "04/12/2026", summary: "Traitement de la paie, déclarations sociales/fiscales et conformité administrative à Abidjan.", matchedKeywords: ["Assistant financier", "Conformité"], url: "https://projobivoire.com/jobs/assistant-paie-h-f-sivop-abidjan/" },
  { id: "iv-2", score: 6, sourceEngine: "Ivoiremploi", title: "Gestionnaire locatif (financier & recouvrement)", organization: "TRABAD", location: "Abidjan", contract: "CDI", publishedDate: "03/12/2026", summary: "Gestion administrative, suivi financier des loyers et recouvrement des créances clients.", matchedKeywords: ["Recouvrement", "Analyse financière"], url: "https://ivoiremploi.com/15-gestionnaire-locatif-trabad/" },
  { id: "cj-1", score: 6, sourceEngine: "CharityJob", title: "Finance Assistant", organization: "Not For Profit People", location: "Remote (UK)", contract: "CDD 12 mois", publishedDate: "01/12/2026", summary: "Comptabilité multi-devises (QuickBooks/Xero), rapprochements bancaires et dossiers d'audit.", matchedKeywords: ["Assistant financier", "Audit", "Remote"], url: "https://www.charityjob.co.uk/jobs/not-for-profit-people/finance-assistant/1092526" },
  { id: "jb-3", score: 6, sourceEngine: "Jobberman", title: "Assistant Administrator (Ghana Office)", organization: "Terraformation", location: "Accra", contract: "Mission / CDD", publishedDate: "05/12/2026", summary: "Coordination administrative du bureau d'Accra, contrôle des factures, suivi budgétaire et conformité.", matchedKeywords: ["Assistanat", "Conformité", "Mission"], url: "https://www.jobberman.com.gh/listings/assistant-administrator-ghana-office-4nzp2z" },
  { id: "fw-1", score: 5, sourceEngine: "Free-Work", title: "Consultant ALM Treasury / Front & Middle Office", organization: "Net technologie", location: "Remote / Hybride", contract: "Freelance", publishedDate: "03/12/2026", summary: "Support Front & Middle Office, validation des calculs de risques (taux/liquidité) et qualité des données.", matchedKeywords: ["Freelance", "Banque", "Middle office", "Risque"], url: "https://www.free-work.com/fr/tech-it/job-mission/consultant-microsoft-sharepoint-365/consultant-alm-treasury-support-applicatif-front-office" }
];

const EMBEDDED_JOBS = window.__PRELOADED_JOBS__ || VERIFIED_SCRAPED_JOBS;
const STORAGE_KEYS = { CRIT: "eth_jd_crit_v1", JOBS: "eth_jd_jobs_v1", TRACK: "eth_jd_track_v1" };
const loadS = (k, f) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : f; } catch { return f; } };
const saveS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const state = {
  criteria: loadS(STORAGE_KEYS.CRIT, structuredClone(DEFAULT_CRITERIA)),
  jobs: loadS(STORAGE_KEYS.JOBS, EMBEDDED_JOBS),
  tracking: loadS(STORAGE_KEYS.TRACK, {}),
  filters: { location: "ALL", minScore: 0, search: "" },
  viewMode: "table",
  activeModalJobId: null
};

const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const scoreClass = (s) => (s >= 8 ? "high" : s >= 6 ? "mid" : "low");
const getTrack = (id) => state.tracking[id] || (state.tracking[id] = { status: "À contacter", notes: "" });

function showToast(msg, type = "ok") {
  const stack = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; setTimeout(() => el.remove(), 240); }, 3000);
}

function setStatus(busy, label) {
  document.getElementById("status-dot").classList.toggle("busy", busy);
  document.getElementById("status-text").textContent = label;
}

function getFiltered() {
  return state.jobs.filter((j) => {
    if (state.filters.location !== "ALL") {
      const l = (j.location || "").toLowerCase();
      const t = state.filters.location.toLowerCase();
      if (t === "remote") {
        if (!l.includes("remote") && !l.includes("télétravail") && !l.includes("hybride")) return false;
      } else if (!l.includes(t)) return false;
    }
    if (j.score < state.filters.minScore) return false;
    if (state.filters.search.trim()) {
      const q = state.filters.search.toLowerCase();
      if (!`${j.title} ${j.organization} ${j.summary} ${j.location} ${(j.matchedKeywords || []).join(" ")}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

function renderCharts() {
  // 1. Bar Flow Chart (Distribution par score)
  const buckets = [
    { label: "5/10", min: 1, max: 5, count: 0 },
    { label: "6/10", min: 6, max: 6, count: 0 },
    { label: "7/10", min: 7, max: 7, count: 0 },
    { label: "8/10", min: 8, max: 8, count: 0 },
    { label: "9-10", min: 9, max: 10, count: 0 }
  ];
  state.jobs.forEach((j) => {
    const b = buckets.find((x) => j.score >= x.min && j.score <= x.max);
    if (b) b.count++;
  });
  const maxC = Math.max(1, ...buckets.map((b) => b.count));
  const chartBox = document.getElementById("score-bar-chart");
  chartBox.innerHTML = buckets
    .map((b, i) => {
      const h = Math.max(24, Math.round((b.count / maxC) * 124));
      const isPeak = b.count === maxC && b.count > 0;
      return `
        <div class="bar-col">
          <div class="bar-pill ${isPeak ? "peak" : ""}" style="height:${h}px;animation-delay:${i * 0.06}s;">
            <span class="bar-val tnum">${b.count}</span>
          </div>
          <span class="bar-lbl">${b.label}</span>
        </div>
      `;
    })
    .join("");

  // 2. Donut Split Chart (Répartition par zone)
  let abidjan = 0, accra = 0, remote = 0, autre = 0;
  state.jobs.forEach((j) => {
    const l = (j.location || "").toLowerCase();
    if (l.includes("abidjan")) abidjan++;
    else if (l.includes("accra")) accra++;
    else if (l.includes("remote") || l.includes("télétravail") || l.includes("hybride")) remote++;
    else autre++;
  });
  const total = Math.max(1, state.jobs.length);
  const segs = [
    { name: "Abidjan", val: abidjan, color: "#73f2cf" },
    { name: "Accra", val: accra, color: "#f7c948" },
    { name: "Remote", val: remote, color: "#c29dff" },
    { name: "Autres", val: autre, color: "#ff6b6b" }
  ];

  const r = 46;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const svg = document.getElementById("zone-donut-svg");
  svg.innerHTML =
    `<circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="14" />` +
    segs
      .filter((s) => s.val > 0)
      .map((s) => {
        const len = (s.val / total) * circ;
        const el = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${s.color}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${Math.max(2, len - 4)} ${circ}" stroke-dashoffset="${-offset}" transform="rotate(-90 60 60)" />`;
        offset += len;
        return el;
      })
      .join("");

  document.getElementById("donut-total").textContent = state.jobs.length;
  document.getElementById("zone-legend").innerHTML = segs
    .map((s) => {
      const pct = Math.round((s.val / total) * 100);
      return `
        <div class="legend-item">
          <span class="legend-name">${s.name}</span>
          <span class="legend-val tnum"><span class="legend-tick" style="background:${s.color};"></span>${pct}%</span>
        </div>
      `;
    })
    .join("");
}

function renderAll() {
  const jobs = getFiltered();
  const total = state.jobs.length;
  const avg = total ? (state.jobs.reduce((a, j) => a + j.score, 0) / total).toFixed(1) : "—";
  const topCount = state.jobs.filter((j) => j.score >= 8).length;
  let toC = 0, sent = 0;
  state.jobs.forEach((j) => {
    const st = getTrack(j.id).status;
    if (st === "À contacter") toC++;
    if (st === "Candidature envoyée") sent++;
  });

  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-avg-score").innerHTML = `${avg}<span style="font-size:0.95rem;color:var(--text-secondary);">/10</span>`;
  document.getElementById("stat-high-pill").textContent = `${topCount} top 8+`;
  document.getElementById("stat-to-contact").textContent = toC;
  document.getElementById("stat-sent").textContent = sent;
  document.getElementById("filtered-count").textContent = jobs.length;

  const activePortals = document.querySelectorAll(".portal-cb:checked").length;
  document.getElementById("active-portals-count").textContent = `${activePortals} actifs`;

  renderCharts();

  const list = document.getElementById("offers-list");
  list.innerHTML = "";
  jobs.forEach((j, i) => {
    const track = getTrack(j.id);
    const row = document.createElement("div");
    row.className = "offer-item";
    row.style.animationDelay = `${Math.min(i * 0.025, 0.28)}s`;
    row.innerHTML = `
      <div class="score-badge ${scoreClass(j.score)} tnum">${j.score}/10</div>
      <div class="offer-main">
        <p class="offer-title">${esc(j.title)}</p>
        <p class="offer-sub">${esc(j.organization)} • ${esc(j.contract)} • ${esc(j.publishedDate)}</p>
        <div class="offer-tags">
          ${(j.matchedKeywords || []).slice(0, 3).map((k) => `<span class="mini-tag">${esc(k)}</span>`).join("")}
        </div>
      </div>
      <span class="loc-badge">${esc(j.location)}</span>
      <select class="dark-select row-st" data-no-modal="true" style="padding:7px 10px;font-size:12px;">
        <option value="À contacter" ${track.status === "À contacter" ? "selected" : ""}>À contacter</option>
        <option value="Candidature envoyée" ${track.status === "Candidature envoyée" ? "selected" : ""}>Envoyée</option>
        <option value="Relance prévue" ${track.status === "Relance prévue" ? "selected" : ""}>Relance</option>
        <option value="Écarté" ${track.status === "Écarté" ? "selected" : ""}>Écarté</option>
      </select>
      <a href="${esc(j.url)}" target="_blank" rel="noopener noreferrer" data-no-modal="true" class="pill-btn ghost sm">Voir ↗</a>
    `;
    row.querySelector(".row-st").onchange = (e) => {
      e.stopPropagation();
      state.tracking[j.id] = { ...getTrack(j.id), status: e.target.value };
      saveS(STORAGE_KEYS.TRACK, state.tracking);
      renderAll();
      showToast(`Statut : ${e.target.value}`);
    };
    row.onclick = (e) => { if (!e.target.closest("[data-no-modal='true']")) openModal(j.id); };
    list.appendChild(row);
  });

  const pdfBox = document.getElementById("print-cards-container");
  pdfBox.innerHTML = jobs
    .map((j) => `
      <article class="pdf-card">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
            <span class="score-badge ${scoreClass(j.score)} tnum" style="width:auto;height:auto;padding:4px 10px;">${j.score}/10</span>
            <span class="loc-badge">${esc(j.location)} • ${esc(j.contract)}</span>
          </div>
          <h3 style="margin:0;font-size:1rem;font-weight:700;">${esc(j.title)}</h3>
          <p style="margin:4px 0 10px;font-size:12px;color:var(--text-secondary);">${esc(j.organization)} — ${esc(j.publishedDate)}</p>
          <p style="margin:0;font-size:13px;line-height:1.5;color:var(--text-secondary);">${esc(j.summary)}</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-subtle);">
          <span style="font-size:12px;color:var(--text-secondary);">${esc(getTrack(j.id).status)}</span>
          <a href="${esc(j.url)}" target="_blank" rel="noopener noreferrer" class="pill-btn ghost sm">Lien direct ↗</a>
        </div>
      </article>
    `)
    .join("");
}

function renderKeywords() {
  const box = document.getElementById("tags-motsCles");
  if (!box) return;
  box.innerHTML = state.criteria.motsCles
    .map((k, idx) => `<span class="mini-tag" style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;">${esc(k)} <button type="button" data-idx="${idx}" class="rm-kw" style="background:none;border:none;color:#ff6b6b;cursor:pointer;font-weight:700;">×</button></span>`)
    .join("");
  box.querySelectorAll(".rm-kw").forEach((b) => {
    b.onclick = () => {
      state.criteria.motsCles.splice(Number(b.dataset.idx), 1);
      saveS(STORAGE_KEYS.CRIT, state.criteria);
      renderKeywords();
    };
  });
}

async function runMultiSiteScrape() {
  const btn = document.getElementById("run-search-btn");
  const panel = document.getElementById("progress-panel");
  const bar = document.getElementById("progress-bar");
  const txt = document.getElementById("progress-step-text");
  const pct = document.getElementById("progress-percent");

  btn.disabled = true;
  panel.classList.remove("hidden");
  setStatus(true, "Scraping...");
  const step = (p, m) => { bar.style.width = `${p}%`; pct.textContent = `${p}%`; txt.textContent = m; };
  step(25, "Interrogation des portails sélectionnés...");

  const portals = Array.from(document.querySelectorAll(".portal-cb:checked")).map((el) => el.value);
  const customUrls = (document.getElementById("custom-urls-input")?.value || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const apify = {
    enabled: Boolean(document.getElementById("apify-enabled-input")?.checked),
    token: (document.getElementById("apify-token-input")?.value || "").trim(),
    actorId: (document.getElementById("apify-actor-input")?.value || "").trim(),
    mode: "run-sync"
  };

  try {
    const isVercelOrLocalServer = location.protocol.startsWith("http") && (location.hostname.includes("vercel.app") || location.hostname === "localhost" || location.hostname === "127.0.0.1");
    const apiEndpoint = isVercelOrLocalServer ? "/api/scrape" : "https://job-digest-gray.vercel.app/api/scrape";
    const resp = await fetch(apiEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ criteria: state.criteria, portals, customUrls, apify })
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    step(85, "Dédoublonnage et scoring /10...");

    const incoming = Array.isArray(data.items) ? data.items : [];
    const seen = new Set();
    const merged = [];
    for (const it of [...incoming, ...state.jobs]) {
      const k = (it.url ? it.url.toLowerCase() : `${it.title}|${it.organization}`.toLowerCase()).trim();
      if (!seen.has(k)) { seen.add(k); merged.push(it); }
    }
    merged.sort((a, b) => b.score - a.score);
    state.jobs = merged;
    saveS(STORAGE_KEYS.JOBS, state.jobs);

    document.getElementById("source-banner-text").textContent = (data.diagnostics || []).join(" • ") || "Collecte terminée";
    setStatus(false, "À jour");
    showToast(`${incoming.length} nouvelle(s) offre(s) collectée(s) !`, "ok");
  } catch (err) {
    setStatus(false, "Mode local");
    showToast("API non joignable : données locales conservées.", "warn");
  } finally {
    step(100, "Terminé.");
    setTimeout(() => { panel.classList.add("hidden"); btn.disabled = false; }, 450);
    renderAll();
  }
}

async function exportTransferableHtml() {
  try {
    const cssText = await fetch("/styles.css").then((r) => r.text());
    const jsText = await fetch("/app.js").then((r) => r.text());
    const docClone = document.documentElement.cloneNode(true);
    const linkTag = docClone.querySelector('link[href="/styles.css"]');
    if (linkTag) { const s = document.createElement("style"); s.textContent = cssText; linkTag.replaceWith(s); }
    const scriptTag = docClone.querySelector('script[src="/app.js"]');
    if (scriptTag) { const s = document.createElement("script"); s.textContent = `window.__PRELOADED_JOBS__ = ${JSON.stringify(state.jobs)};\n` + jsText; scriptTag.replaceWith(s); }
    const blob = new Blob(["<!DOCTYPE html>\n" + docClone.outerHTML], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `job-digest-ethereal-${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(a); a.click(); a.remove();
    showToast("HTML autonome téléchargé !", "ok");
  } catch (e) {
    showToast("Export disponible depuis le site déployé.", "warn");
  }
}

function openModal(id) {
  const j = state.jobs.find((x) => x.id === id);
  if (!j) return;
  state.activeModalJobId = id;
  const tr = getTrack(id);
  const sb = document.getElementById("modal-score-badge");
  sb.className = `score-badge ${scoreClass(j.score)} tnum`;
  sb.style.cssText = "width:auto;height:auto;padding:4px 10px;";
  sb.textContent = `Score ${j.score}/10`;
  document.getElementById("modal-location-badge").textContent = `${j.location} • ${j.contract}`;
  document.getElementById("modal-date-badge").textContent = j.publishedDate;
  document.getElementById("modal-title").textContent = j.title;
  document.getElementById("modal-org").textContent = j.organization;
  document.getElementById("modal-summary").textContent = j.summary;
  document.getElementById("modal-link-btn").href = j.url || "#";
  document.getElementById("modal-tags").innerHTML = (j.matchedKeywords || []).map((k) => `<span class="mini-tag">${esc(k)}</span>`).join("");
  document.getElementById("modal-status-select").value = tr.status;
  document.getElementById("modal-notes-input").value = tr.notes || "";
  document.getElementById("detail-modal").classList.add("open");
}

function setViewMode(m) {
  state.viewMode = m;
  document.getElementById("table-view-container").classList.toggle("hidden", m !== "table");
  document.getElementById("cards-view-container").classList.toggle("hidden", m !== "cards");
  document.getElementById("view-table-btn").classList.toggle("active", m === "table");
  document.getElementById("view-cards-btn").classList.toggle("active", m === "cards");
}

document.addEventListener("DOMContentLoaded", () => {
  renderKeywords();
  renderAll();

  document.getElementById("run-search-btn").onclick = runMultiSiteScrape;
  document.getElementById("transfer-html-btn").onclick = exportTransferableHtml;
  document.getElementById("open-config-btn").onclick = () => document.getElementById("config-modal").classList.add("open");
  document.getElementById("manage-portals-btn").onclick = () => document.getElementById("config-modal").classList.add("open");
  document.getElementById("close-config-btn").onclick = () => document.getElementById("config-modal").classList.remove("open");
  document.getElementById("config-modal").onclick = (e) => { if (e.target.id === "config-modal") e.target.classList.remove("open"); };
  document.getElementById("save-and-scrape-btn").onclick = () => { document.getElementById("config-modal").classList.remove("open"); runMultiSiteScrape(); };

  document.querySelectorAll(".portal-cb").forEach((cb) => (cb.onchange = renderAll));

  document.querySelectorAll(".nav-pill-btn").forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll(".nav-pill-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      const target = b.dataset.nav;
      if (target === "config") {
        document.getElementById("config-modal").classList.add("open");
      } else if (target === "pdf") {
        setViewMode("cards");
        document.getElementById("offers-section").scrollIntoView({ behavior: "smooth" });
      } else if (target === "offres") {
        setViewMode("table");
        document.getElementById("offers-section").scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
  });

  document.getElementById("add-kw-btn").onclick = () => {
    const inp = document.getElementById("add-kw-input");
    const v = inp.value.trim();
    if (v && !state.criteria.motsCles.includes(v)) {
      state.criteria.motsCles.push(v);
      saveS(STORAGE_KEYS.CRIT, state.criteria);
      inp.value = "";
      renderKeywords();
      showToast(`Mot-clé ajouté : ${v}`);
    }
  };

  document.querySelectorAll(".filter-loc-btn").forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll(".filter-loc-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      state.filters.location = b.dataset.loc;
      renderAll();
    };
  });

  document.querySelectorAll(".filter-score-btn").forEach((b) => {
    b.onclick = () => {
      document.querySelectorAll(".filter-score-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      state.filters.minScore = Number(b.dataset.score);
      renderAll();
    };
  });

  document.getElementById("search-filter-input").oninput = (e) => { state.filters.search = e.target.value; renderAll(); };
  document.getElementById("view-table-btn").onclick = () => setViewMode("table");
  document.getElementById("view-cards-btn").onclick = () => setViewMode("cards");
  document.getElementById("print-pdf-btn").onclick = () => { const p = state.viewMode; setViewMode("cards"); setTimeout(() => { window.print(); if (p === "table") setViewMode("table"); }, 150); };
  document.getElementById("export-csv-btn").onclick = () => {
    const rows = getFiltered().map((j) => [j.score, j.sourceEngine, j.title, j.organization, j.location, j.contract, j.publishedDate, getTrack(j.id).status, j.url].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";"));
    const blob = new Blob(["\uFEFF" + ["Score;Source;Poste;Organisation;Lieu;Contrat;Date;Statut;Lien", ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "job-digest-ethereal.csv"; document.body.appendChild(a); a.click(); a.remove();
    showToast("CSV exporté !");
  };

  document.getElementById("close-modal-btn").onclick = () => document.getElementById("detail-modal").classList.remove("open");
  document.getElementById("detail-modal").onclick = (e) => { if (e.target.id === "detail-modal") e.target.classList.remove("open"); };
  document.getElementById("modal-status-select").onchange = (e) => { if (state.activeModalJobId) { state.tracking[state.activeModalJobId] = { ...getTrack(state.activeModalJobId), status: e.target.value }; saveS(STORAGE_KEYS.TRACK, state.tracking); renderAll(); } };
  document.getElementById("modal-notes-input").oninput = (e) => { if (state.activeModalJobId) { state.tracking[state.activeModalJobId] = { ...getTrack(state.activeModalJobId), notes: e.target.value }; saveS(STORAGE_KEYS.TRACK, state.tracking); } };
});
