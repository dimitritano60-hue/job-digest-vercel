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

// 16 offres réelles scrapées sur Novojob, Projobivoire, Educarriere.ci, Ivoiremploi.com, Jobberman, CharityJob, Free-Work
const VERIFIED_SCRAPED_JOBS = [
  {
    id: "nj-1", score: 8, sourceEngine: "Playwright",
    title: "01 ANALYSTE CREDIT H/F",
    organization: "BOA CI / Novojob", location: "Abidjan (Plateau)", contract: "CDI (Vivier)",
    publishedDate: "30/11/2026",
    summary: "Analyse contradictoire des dossiers de crédit (rentabilité, garanties, risques), reporting engagements et secrétariat du Comité de crédit.",
    matchedKeywords: ["Banque", "Analyse financière", "Risque", "Conformité"],
    url: "https://www.novojob.com/cote-d-ivoire/offres-d-emploi/offre-d-emploi/cote-d-ivoire/abidjan/136924-01-analyste-credit-h-f"
  },
  {
    id: "nj-2", score: 8, sourceEngine: "Playwright",
    title: "01 CHARGE DE CLIENTELE SENIOR PME H/F",
    organization: "BOA CI / Novojob", location: "Abidjan (Plateau)", contract: "CDI (Vivier)",
    publishedDate: "30/11/2026",
    summary: "Accompagner le réseau d'agences sur le pilotage commercial PME, le suivi de la performance (PNB) et les actions marketing.",
    matchedKeywords: ["Banque", "PME", "Service clientèle entreprise", "Risque"],
    url: "https://www.novojob.com/cote-d-ivoire/offres-d-emploi/offre-d-emploi/cote-d-ivoire/abidjan/136928-01-charge-de-clientele-senior-pme-h-f"
  },
  {
    id: "ed-1", score: 8, sourceEngine: "Playwright",
    title: "Audit financier & diligences LCB/FT/Sanctions (GUDE-PME)",
    organization: "GUDE-PME / Educarriere.ci", location: "Abidjan", contract: "Mission / Appel d'offres",
    publishedDate: "03/12/2026 (Lim. 23/12)",
    summary: "Recrutement pour l'audit financier, les diligences LCB/FT/Sanctions et le contrôle interne du projet Choose Africa 2 Côte d'Ivoire.",
    matchedKeywords: ["PME", "Audit & contrôle permanent", "Conformité", "Analyse financière"],
    url: "https://appelsdoffres.educarriere.ci/ao-1668-recrutement-d-un-cabinet-pour-l-audit-financier-des-diligences-lcb-ft-sanctions-du-systeme-de-controle-interne-et-de-la-passation-des-marches-du-projet-choose-africa-2-cote-d-ivoire-.html"
  },
  {
    id: "jb-1", score: 8, sourceEngine: "Playwright",
    title: "MSME Business Development Associate",
    organization: "RecTrain Services / Jobberman Ghana", location: "Accra & Tema", contract: "Temps plein",
    publishedDate: "03/12/2026",
    summary: "Acquisition et gestion d'un portefeuille TPE/PME (MSME) pour dépôts, paiements et crédits, onboarding KYC et conformité.",
    matchedKeywords: ["TPE", "PME", "Banque", "Microfinance", "Conformité"],
    url: "https://www.jobberman.com.gh/listings/msme-business-development-associate-r8p77j"
  },
  {
    id: "ed-2", score: 7, sourceEngine: "Playwright",
    title: "Business Development Associate / Client Relations",
    organization: "Genser Energy / Educarriere.ci", location: "Abidjan", contract: "Temps plein",
    publishedDate: "04/12/2026 (Lim. 14/12)",
    summary: "Développement commercial B2B et gestion de la relation clientèle entreprise grands comptes.",
    matchedKeywords: ["Service clientèle entreprise", "PME", "Développement"],
    url: "https://emploi.educarriere.ci/offre-159217-business-development-associate-client-relations.html"
  },
  {
    id: "ed-3", score: 7, sourceEngine: "Playwright",
    title: "ASSISTANT(E) COMPTABLE, RH ET ADMINISTRATIF(VE)",
    organization: "ZINA SARL / Educarriere.ci", location: "Abidjan (Angré)", contract: "Emploi",
    publishedDate: "04/12/2026",
    summary: "Tenue comptable courante, suivi administratif et appui financier au sein d'une PME à Abidjan.",
    matchedKeywords: ["Assistant financier", "PME", "Comptabilité"],
    url: "https://emploi.educarriere.ci/offre-159411-assistant-e-comptable-rh-et-administratif-ve.html"
  },
  {
    id: "ed-4", score: 7, sourceEngine: "Playwright",
    title: "Expert en Financement du Développement & Partenariats Bailleurs",
    organization: "Raynal & Fadika RH / Educarriere.ci", location: "Abidjan", contract: "Emploi / Conseil",
    publishedDate: "03/12/2026 (Lim. 08/12)",
    summary: "Structuration de financements, analyse financière de projets et coordination avec les bailleurs.",
    matchedKeywords: ["Analyse financière", "Banque", "Financement"],
    url: "https://emploi.educarriere.ci/offre-159352-expert-en-financement-du-developpement-et-partenariats-bailleurs.html"
  },
  {
    id: "pj-1", score: 7, sourceEngine: "Playwright",
    title: "Responsable Communication Marketing et Commercial (H/F)",
    organization: "HR Business Center / Projobivoire", location: "Abidjan", contract: "Emploi",
    publishedDate: "05/12/2026",
    summary: "Pilotage de la stratégie marketing et commerciale, acquisition clients et visibilité B2B/B2C à Abidjan.",
    matchedKeywords: ["Assistant marketing", "Marketing", "Commercial"],
    url: "https://projobivoire.com/jobs/responsable-communication-marketing-et-commercial-h-f-hr-business-center-abidjan/"
  },
  {
    id: "pj-2", score: 7, sourceEngine: "Playwright",
    title: "Stagiaire Assistant Plan de Continuité d'Activité (H/F)",
    organization: "NSIA Banque / Projobivoire", location: "Abidjan", contract: "Stage",
    publishedDate: "04/12/2026",
    summary: "Appui à la gestion des risques opérationnels, conformité et plan de continuité d'activité bancaire.",
    matchedKeywords: ["Banque", "Risque", "Conformité", "Audit & contrôle permanent"],
    url: "https://projobivoire.com/jobs/stagiaire-assistant-plan-de-continuite-dactivite-h-f-nsia-banque-abidjan/"
  },
  {
    id: "iv-1", score: 7, sourceEngine: "Playwright",
    title: "Chargé de stratégie marketing",
    organization: "HRF Partners / Ivoiremploi.com", location: "Abidjan", contract: "CDD",
    publishedDate: "04/12/2026",
    summary: "Élaboration et déploiement de campagnes marketing et acquisition client à Abidjan.",
    matchedKeywords: ["Assistant marketing", "Marketing", "Abidjan"],
    url: "https://ivoiremploi.com/06-charge-de-strategie-marketing-hrf-partners/"
  },
  {
    id: "jb-2", score: 7, sourceEngine: "Playwright",
    title: "Senior Credit Officer",
    organization: "Employeur anonyme / Jobberman Ghana", location: "Accra & Tema", contract: "Temps plein",
    publishedDate: "05/12/2026 (Lim. 07/12)",
    summary: "Évaluation de solvabilité PME/Corporate (bilans, cash-flows, ratios), structuration de crédits et suivi des risques.",
    matchedKeywords: ["Banque", "PME", "Analyse financière", "Risque"],
    url: "https://www.jobberman.com.gh/listings/senior-credit-officer-k846mv"
  },
  {
    id: "pj-3", score: 6, sourceEngine: "Playwright",
    title: "Assistant Paie (H/F)",
    organization: "SIVOP / Projobivoire", location: "Abidjan", contract: "Emploi",
    publishedDate: "04/12/2026",
    summary: "Traitement de la paie, déclarations sociales/fiscales et conformité administrative à Abidjan.",
    matchedKeywords: ["Assistant financier", "Conformité", "Abidjan"],
    url: "https://projobivoire.com/jobs/assistant-paie-h-f-sivop-abidjan/"
  },
  {
    id: "iv-2", score: 6, sourceEngine: "Playwright",
    title: "Gestionnaire locatif (administratif, financier & recouvrement)",
    organization: "TRABAD / Ivoiremploi.com", location: "Abidjan", contract: "CDI",
    publishedDate: "03/12/2026",
    summary: "Gestion administrative, suivi financier des loyers et recouvrement des créances clients.",
    matchedKeywords: ["Recouvrement", "Analyse financière", "Abidjan"],
    url: "https://ivoiremploi.com/15-gestionnaire-locatif-trabad/"
  },
  {
    id: "cj-1", score: 6, sourceEngine: "Gemini",
    title: "Finance Assistant",
    organization: "Not For Profit People / CharityJob", location: "Remote (UK requis)", contract: "CDD 12 mois",
    publishedDate: "01/12/2026",
    summary: "Comptabilité multi-devises (QuickBooks/Xero), rapprochements bancaires et dossiers d'audit.",
    matchedKeywords: ["Assistant financier", "Audit & contrôle permanent", "Remote"],
    url: "https://www.charityjob.co.uk/jobs/not-for-profit-people/finance-assistant/1092526"
  },
  {
    id: "jb-3", score: 6, sourceEngine: "Gemini",
    title: "Assistant Administrator (Ghana Office)",
    organization: "Terraformation / Jobberman Ghana", location: "Accra", contract: "Contrat temporaire / Mission",
    publishedDate: "05/12/2026",
    summary: "Coordination administrative du bureau d'Accra, contrôle des factures, suivi budgétaire et conformité.",
    matchedKeywords: ["Assistanat", "Conformité", "Mission"],
    url: "https://www.jobberman.com.gh/listings/assistant-administrator-ghana-office-4nzp2z"
  },
  {
    id: "fw-1", score: 5, sourceEngine: "Playwright",
    title: "Consultant ALM Treasury / Support Applicatif Front & Middle Office",
    organization: "Net technologie / Free-Work", location: "Paris (Hybride / Remote partiel)", contract: "Freelance (6 mois)",
    publishedDate: "03/12/2026",
    summary: "Support Front & Middle Office, validation des calculs de risques (taux/liquidité) et qualité des données.",
    matchedKeywords: ["Freelance", "Banque", "Middle office", "Risque"],
    url: "https://www.free-work.com/fr/tech-it/job-mission/consultant-microsoft-sharepoint-365/consultant-alm-treasury-support-applicatif-front-office"
  }
];

const EMBEDDED_JOBS = window.__PRELOADED_JOBS__ || VERIFIED_SCRAPED_JOBS;
const STORAGE_KEYS = { CRIT: "vercel_jd_crit_v1", JOBS: "vercel_jd_jobs_v1", TRACK: "vercel_jd_track_v1" };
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
  el.className = `toast-tape ${type} mono`;
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; setTimeout(() => el.remove(), 250); }, 3200);
}

function setStatus(busy, label) {
  document.getElementById("status-badge").classList.toggle("is-busy", busy);
  document.getElementById("status-dot").className = busy ? "led amber" : "led";
  document.getElementById("status-text").textContent = label;
}

function renderCriteria() {
  ["postes", "motsCles"].forEach((cat) => {
    const box = document.getElementById(`tags-${cat}`);
    if (!box) return;
    box.innerHTML = "";
    state.criteria[cat].forEach((val, idx) => {
      const sp = document.createElement("span");
      sp.className = "tag-pill";
      sp.innerHTML = `<span>${esc(val)}</span><button type="button" class="tag-remove">×</button>`;
      sp.querySelector("button").onclick = () => {
        state.criteria[cat].splice(idx, 1);
        saveS(STORAGE_KEYS.CRIT, state.criteria);
        renderCriteria();
      };
      box.appendChild(sp);
    });
  });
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

function renderAll() {
  const jobs = getFiltered();
  const total = state.jobs.length;
  const avg = total ? (state.jobs.reduce((a, j) => a + j.score, 0) / total).toFixed(1) : "—";
  let toC = 0, sent = 0;
  state.jobs.forEach((j) => {
    const st = getTrack(j.id).status;
    if (st === "À contacter") toC++;
    if (st === "Candidature envoyée") sent++;
  });

  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-avg-score").innerHTML = `${avg}<span class="unit">/10</span>`;
  document.getElementById("stat-to-contact").textContent = toC;
  document.getElementById("stat-sent").textContent = sent;

  const tbody = document.getElementById("jobs-table-body");
  tbody.innerHTML = "";

  jobs.forEach((j, i) => {
    const tr = document.createElement("tr");
    tr.style.animationDelay = `${Math.min(i * 0.03, 0.3)}s`;
    const track = getTrack(j.id);
    tr.innerHTML = `
      <td data-label="Score" style="text-align:center;"><span class="score-dial ${scoreClass(j.score)} mono">${j.score}/10</span></td>
      <td data-label="Source / Contrat"><span class="engine-chip playwright mono">${esc(j.sourceEngine || "Web")}</span><div class="mono" style="font-size:10.5px;color:var(--ink-secondary);margin-top:6px;">${esc(j.contract)}</div></td>
      <td data-label="Poste / Mission" style="min-width:220px;"><div class="job-title">${esc(j.title)}</div><p class="job-summary">${esc(j.summary)}</p></td>
      <td data-label="Organisation"><div style="font-weight:700;">${esc(j.organization)}</div><div class="mono" style="font-size:11px;color:var(--ink-muted);margin-top:4px;">${esc(j.publishedDate)}</div></td>
      <td data-label="Lieu"><span class="loc-pill mono">${esc(j.location)}</span></td>
      <td data-label="Mots-clés" style="max-width:190px;">${(j.matchedKeywords || []).slice(0, 4).map((k) => `<span class="kw-pill mono">${esc(k)}</span>`).join("")}</td>
      <td data-label="Statut" data-no-modal="true" style="min-width:155px;">
        <select class="skeuo-select row-st mono" style="padding:6px 8px;font-size:11px;">
          <option value="À contacter" ${track.status === "À contacter" ? "selected" : ""}>🟡 À contacter</option>
          <option value="Candidature envoyée" ${track.status === "Candidature envoyée" ? "selected" : ""}>🟢 Candidature envoyée</option>
          <option value="Relance prévue" ${track.status === "Relance prévue" ? "selected" : ""}>🔵 Relance prévue</option>
          <option value="Écarté" ${track.status === "Écarté" ? "selected" : ""}>⚪ Écarté</option>
        </select>
      </td>
      <td data-label="Lien Direct" data-no-modal="true" style="text-align:center;">
        ${j.url ? `<a href="${esc(j.url)}" target="_blank" rel="noopener noreferrer" class="skeuo-btn sm mono">Ouvrir ↗</a>` : "N/A"}
      </td>
    `;
    tr.querySelector(".row-st").onchange = (e) => {
      state.tracking[j.id] = { ...getTrack(j.id), status: e.target.value };
      saveS(STORAGE_KEYS.TRACK, state.tracking);
      renderAll();
      showToast(`Statut : ${e.target.value}`);
    };
    tr.onclick = (e) => { if (!e.target.closest("[data-no-modal='true']")) openModal(j.id); };
    tbody.appendChild(tr);
  });

  const cards = document.getElementById("print-cards-container");
  document.getElementById("print-date-stamp").textContent = `Généré le ${new Date().toLocaleDateString("fr-FR")} • ${jobs.length} offre(s)`;
  cards.innerHTML = "";
  jobs.forEach((j) => {
    const tr = getTrack(j.id);
    const c = document.createElement("article");
    c.className = "index-card";
    c.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
          <span class="score-dial ${scoreClass(j.score)} mono">${j.score}/10</span>
          <span class="loc-pill mono">${esc(j.location)} • ${esc(j.contract)}</span>
        </div>
        <h3 style="margin:0;font-size:1.05rem;font-weight:800;">${esc(j.title)}</h3>
        <p class="mono" style="margin:5px 0 0;font-size:11.5px;color:var(--ink-secondary);">${esc(j.organization)} — ${esc(j.publishedDate)}</p>
        <p style="margin:10px 0 0;font-size:13px;line-height:1.5;">${esc(j.summary)}</p>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid #d7d0c2;">
        <span class="mono" style="font-size:11.5px;font-weight:700;">Statut : ${esc(tr.status)}</span>
        ${j.url ? `<a href="${esc(j.url)}" target="_blank" rel="noopener noreferrer" class="skeuo-btn sm mono">Lien direct ↗</a>` : ""}
      </div>
    `;
    cards.appendChild(c);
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
  setStatus(true, "SCRAPING MULTI-PORTAILS...");
  const step = (p, m) => { bar.style.width = `${p}%`; pct.textContent = `${p}%`; txt.textContent = m; };
  step(25, "1/2 • Interrogation des portails sélectionnés...");

  const portals = Array.from(document.querySelectorAll(".portal-cb:checked")).map((el) => el.value);
  const customUrls = document.getElementById("custom-urls-input").value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const apify = {
    enabled: document.getElementById("apify-enabled-input").checked,
    token: document.getElementById("apify-token-input").value.trim(),
    actorId: document.getElementById("apify-actor-input").value.trim(),
    mode: "run-sync"
  };

  try {
    const resp = await fetch("/api/scrape", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ criteria: state.criteria, portals, customUrls, apify })
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    step(85, "2/2 • Dédoublonnage et scoring /10...");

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

    document.getElementById("scraper-diag-badge").textContent = `✅ ${incoming.length} extraites`;
    document.getElementById("source-banner-text").textContent = `✅ ${(data.diagnostics || []).join(" • ")}`;
    setStatus(false, "COLLECTE TERMINÉE");
    showToast(`${incoming.length} nouvelle(s) offre(s) ajoutée(s) !`, "ok");
  } catch (err) {
    document.getElementById("scraper-diag-badge").textContent = `⚠️ Mode autonome (${err.message})`;
    showToast("API distante non joignable : offres locales conservées.", "warn");
    setStatus(false, "MODE AUTONOME");
  } finally {
    step(100, "Terminé.");
    setTimeout(() => { panel.classList.add("hidden"); btn.disabled = false; }, 450);
    renderAll();
  }
}

// Génération d'un fichier HTML 100% autonome et transférable (CSS + JS + données actuelles)
async function exportTransferableHtml() {
  try {
    const cssText = await fetch("/styles.css").then((r) => r.text());
    const docClone = document.documentElement.cloneNode(true);
    const linkTag = docClone.querySelector('link[href="/styles.css"]');
    if (linkTag) {
      const styleEl = document.createElement("style");
      styleEl.textContent = cssText;
      linkTag.replaceWith(styleEl);
    }
    const scriptTag = docClone.querySelector('script[src="/app.js"]');
    if (scriptTag) {
      const inlineScript = document.createElement("script");
      inlineScript.textContent = `window.__PRELOADED_JOBS__ = ${JSON.stringify(state.jobs)};\n` + (await fetch("/app.js").then((r) => r.text()));
      scriptTag.replaceWith(inlineScript);
    }
    const html = "<!DOCTYPE html>\n" + docClone.outerHTML;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `job-digest-portable-${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast("Fichier HTML autonome téléchargé (prêt à transférer) !", "ok");
  } catch (e) {
    showToast("Erreur export HTML : " + e.message, "warn");
  }
}

function openModal(id) {
  const j = state.jobs.find((x) => x.id === id);
  if (!j) return;
  state.activeModalJobId = id;
  const tr = getTrack(id);
  const sb = document.getElementById("modal-score-badge");
  sb.className = `score-dial ${scoreClass(j.score)} mono`;
  sb.textContent = `SCORE ${j.score}/10`;
  document.getElementById("modal-location-badge").textContent = `${j.location} • ${j.contract}`;
  document.getElementById("modal-date-badge").textContent = j.publishedDate;
  document.getElementById("modal-title").textContent = j.title;
  document.getElementById("modal-org").textContent = `${j.organization}`;
  document.getElementById("modal-summary").textContent = j.summary;
  document.getElementById("modal-link-btn").href = j.url || "#";
  document.getElementById("modal-tags").innerHTML = (j.matchedKeywords || []).map((k) => `<span class="tag-pill mono">${esc(k)}</span>`).join("");
  document.getElementById("modal-status-select").value = tr.status;
  document.getElementById("modal-notes-input").value = tr.notes || "";
  document.getElementById("detail-modal").classList.add("open");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCriteria();
  renderAll();

  document.getElementById("apify-enabled-input").onchange = (e) => {
    document.getElementById("led-apify").className = e.target.checked ? "led" : "led off";
  };
  document.getElementById("run-search-btn").onclick = runMultiSiteScrape;
  document.getElementById("transfer-html-btn").onclick = exportTransferableHtml;
  document.getElementById("toggle-criteria-btn").onclick = () => document.getElementById("criteria-grid").classList.toggle("hidden");

  document.querySelectorAll(".add-tag-btn").forEach((b) => b.onclick = () => {
    const cat = b.dataset.cat, inp = document.querySelector(`.add-tag-input[data-cat="${cat}"]`), v = inp.value.trim();
    if (v && !state.criteria[cat].includes(v)) { state.criteria[cat].push(v); saveS(STORAGE_KEYS.CRIT, state.criteria); inp.value = ""; renderCriteria(); }
  });

  document.querySelectorAll(".filter-loc-btn").forEach((b) => b.onclick = () => {
    document.querySelectorAll(".filter-loc-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); state.filters.location = b.dataset.loc; renderAll();
  });
  document.querySelectorAll(".filter-score-btn").forEach((b) => b.onclick = () => {
    document.querySelectorAll(".filter-score-btn").forEach((x) => x.classList.remove("active"));
    b.classList.add("active"); state.filters.minScore = Number(b.dataset.score); renderAll();
  });
  document.getElementById("search-filter-input").oninput = (e) => { state.filters.search = e.target.value; renderAll(); };

  const setV = (m) => {
    state.viewMode = m;
    document.getElementById("table-view-container").classList.toggle("hidden", m !== "table");
    document.getElementById("cards-view-container").classList.toggle("hidden", m !== "cards");
    document.getElementById("view-table-btn").classList.toggle("active", m === "table");
    document.getElementById("view-cards-btn").classList.toggle("active", m === "cards");
  };
  document.getElementById("view-table-btn").onclick = () => setV("table");
  document.getElementById("view-cards-btn").onclick = () => setV("cards");
  document.getElementById("print-pdf-btn").onclick = () => { const p = state.viewMode; setV("cards"); setTimeout(() => { window.print(); if (p === "table") setV("table"); }, 150); };
  document.getElementById("export-csv-btn").onclick = () => {
    const rows = getFiltered().map((j) => [j.score, j.sourceEngine, j.title, j.organization, j.location, j.contract, j.publishedDate, getTrack(j.id).status, j.url].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";"));
    const blob = new Blob(["\uFEFF" + ["Score;Source;Poste;Organisation;Lieu;Contrat;Date;Statut;Lien", ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "job-digest-multiportails.csv"; document.body.appendChild(a); a.click(); a.remove();
    showToast("CSV exporté !");
  };

  document.getElementById("close-modal-btn").onclick = () => document.getElementById("detail-modal").classList.remove("open");
  document.getElementById("detail-modal").onclick = (e) => { if (e.target.id === "detail-modal") document.getElementById("detail-modal").classList.remove("open"); };
  document.getElementById("modal-status-select").onchange = (e) => { if (state.activeModalJobId) { state.tracking[state.activeModalJobId] = { ...getTrack(state.activeModalJobId), status: e.target.value }; saveS(STORAGE_KEYS.TRACK, state.tracking); renderAll(); } };
  document.getElementById("modal-notes-input").oninput = (e) => { if (state.activeModalJobId) { state.tracking[state.activeModalJobId] = { ...getTrack(state.activeModalJobId), notes: e.target.value }; saveS(STORAGE_KEYS.TRACK, state.tracking); } };
});
