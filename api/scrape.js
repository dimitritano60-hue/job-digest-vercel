// Vercel Serverless Function : Scraping multi-portails + Apify v2 + Scoring /10

const PORTAL_TARGETS = {
  novojob: {
    name: "Novojob",
    url: "https://www.novojob.com/cote-d-ivoire/offres-d-emploi/offres-par-secteur/125-banque-assurance-finance"
  },
  projobivoire_banque: {
    name: "Projobivoire (Banque)",
    url: "https://projobivoire.com/emploi-secteur/banque-assurance-microfinance/"
  },
  projobivoire_finance: {
    name: "Projobivoire (Finance)",
    url: "https://projobivoire.com/emploi-secteur/finance-comptabilite/"
  },
  educarriere: {
    name: "Educarriere.ci",
    url: "https://emploi.educarriere.ci/"
  },
  ivoiremploi: {
    name: "Ivoiremploi.com",
    url: "https://ivoiremploi.com/"
  },
  afriqueemplois: {
    name: "Afriqueemplois.com",
    url: "https://afriqueemplois.com/ci"
  },
  jobivoire: {
    name: "Jobivoire.com",
    url: "https://jobivoire.com/"
  },
  freework: {
    name: "Free-Work / Freelance-info",
    url: "https://www.free-work.com/fr/tech-it/jobs/finance"
  },
  lesjeudis: {
    name: "Lesjeudis.com",
    url: "https://www.lesjeudis.com/"
  },
  tekkit: {
    name: "Tekkit.io",
    url: "https://www.tekkit.io/"
  }
};

function stripTags(html) {
  return String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#8217;|&rsquo;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractLinksFromHtml(html, baseUrl, sourceName) {
  const results = [];
  const seen = new Set();
  const anchorRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = anchorRegex.exec(html)) !== null) {
    const rawHref = match[1];
    const text = stripTags(match[2]);
    if (text.length < 12 || text.length > 140) continue;
    if (!/banque|financ|credit|crédit|market|affaires|risque|conform|recouvrement|pme|tpe|comptab|audit|assistant|middle|gestion|analyst/i.test(text)) {
      continue;
    }

    try {
      const absUrl = new URL(rawHref, baseUrl).href;
      if (seen.has(absUrl) || absUrl === baseUrl) continue;
      seen.add(absUrl);

      const low = `${text} ${absUrl}`.toLowerCase();
      let location = "Abidjan";
      if (low.includes("accra")) location = "Accra";
      else if (low.includes("remote") || low.includes("télétravail")) location = "Télétravail (Remote)";
      else if (baseUrl.includes("free-work") || baseUrl.includes("lesjeudis") || baseUrl.includes("tekkit")) location = "Télétravail / France";

      let contract = "À vérifier";
      if (low.includes("freelance") || low.includes("mission")) contract = "Freelance";
      else if (low.includes("cdd")) contract = "CDD";
      else if (low.includes("cdi")) contract = "CDI";
      else if (low.includes("stage")) contract = "Stage";

      results.push({
        title: text,
        organization: sourceName,
        location,
        contract,
        publishedDate: "Scrapé le " + new Date().toLocaleDateString("fr-FR"),
        salary: "Non précisé",
        deadline: "À vérifier",
        summary: `Opportunité détectée en direct sur ${sourceName}. Cliquez sur le lien direct pour consulter la fiche complète.`,
        requirements: ["Voir les prérequis détaillés sur le portail source"],
        url: absUrl,
        sourceEngine: "Playwright",
        verified: true
      });

      if (results.length >= 6) break;
    } catch {
      // ignore invalid URL
    }
  }

  return results;
}

function scoreAndEnrich(raw, criteria) {
  const motsCles = criteria?.motsCles || [];
  const competences = criteria?.competences || [];
  const postes = criteria?.postes || [];
  const hay = `${raw.title} ${raw.organization} ${raw.location} ${raw.contract} ${raw.summary}`.toLowerCase();

  let pts = 4.2;
  const matched = new Set(Array.isArray(raw.matchedKeywords) ? raw.matchedKeywords : []);

  for (const p of postes) {
    const words = p.toLowerCase().split(/[\s/,'-]+/).filter((w) => w.length > 3);
    if (words.filter((w) => hay.includes(w)).length >= 2 || hay.includes(p.toLowerCase())) {
      pts += 1.5;
      matched.add(p);
    }
  }
  for (const k of motsCles) {
    if (hay.includes(k.toLowerCase())) {
      pts += 0.7;
      matched.add(k);
    }
  }
  for (const c of competences) {
    if (hay.includes(c.toLowerCase().split(" ")[0])) {
      pts += 0.7;
      matched.add(c);
    }
  }
  if (hay.includes("freelance") || hay.includes("mission")) pts += 0.9;
  if (hay.includes("abidjan") || hay.includes("accra") || hay.includes("remote") || hay.includes("télétravail")) pts += 0.8;

  return {
    id: raw.id || `v-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    score: raw.score || Math.max(1, Math.min(10, Math.round(pts))),
    sourceEngine: raw.sourceEngine || "Playwright",
    title: raw.title || "Opportunité",
    organization: raw.organization || "Portail Emploi",
    location: raw.location || "À vérifier",
    contract: raw.contract || "À vérifier",
    salary: raw.salary || "Non précisé",
    deadline: raw.deadline || "À vérifier",
    publishedDate: raw.publishedDate || "7 derniers jours",
    summary: raw.summary || "",
    requirements: Array.isArray(raw.requirements) ? raw.requirements : [],
    matchedKeywords: Array.from(matched).slice(0, 5),
    url: raw.url || "",
    verified: Boolean(raw.url)
  };
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { criteria = {}, portals = [], customUrls = [], apify = {} } = req.body || {};
  const diagnostics = [];
  const collected = [];

  const targets = [];
  for (const key of portals) {
    if (PORTAL_TARGETS[key]) targets.push(PORTAL_TARGETS[key]);
  }
  for (const u of customUrls) {
    const clean = String(u || "").trim();
    if (/^https?:\/\//i.test(clean)) {
      try {
        targets.push({ name: new URL(clean).hostname, url: clean });
      } catch {
        // ignore
      }
    }
  }

  await Promise.all(
    targets.slice(0, 10).map(async (t) => {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 6500);
        const r = await fetch(t.url, {
          signal: ctrl.signal,
          headers: {
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
            "Accept-Language": "fr-FR,fr;q=0.9,en;q=0.8"
          }
        });
        clearTimeout(timer);
        if (!r.ok) {
          diagnostics.push(`${t.name} : bloqué HTTP ${r.status}`);
          return;
        }
        const html = await r.text();
        const links = extractLinksFromHtml(html, t.url, t.name);
        links.forEach((l) => collected.push(scoreAndEnrich(l, criteria)));
        diagnostics.push(`${t.name} : ${links.length} offre(s)`);
      } catch (err) {
        diagnostics.push(`${t.name} : ${err.name === "AbortError" ? "timeout" : "inaccessible"}`);
      }
    })
  );

  // Apify v2 proxy
  if (apify?.enabled && apify?.token) {
    try {
      const url =
        apify.mode === "dataset-only" && apify.datasetId
          ? `https://api.apify.com/v2/datasets/${encodeURIComponent(apify.datasetId)}/items?clean=true&limit=20&token=${encodeURIComponent(apify.token)}`
          : `https://api.apify.com/v2/acts/${encodeURIComponent(apify.actorId || "bebity~linkedin-jobs-scraper")}/run-sync-get-dataset-items?clean=true&limit=20&token=${encodeURIComponent(apify.token)}`;

      const r = await fetch(
        url,
        apify.mode === "dataset-only"
          ? {}
          : {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ queries: criteria.postes || [], locations: criteria.lieux || [], maxItems: 15 })
            }
      );
      if (r.ok) {
        const data = await r.json();
        const arr = Array.isArray(data) ? data : data.items || [];
        arr.slice(0, 15).forEach((item) =>
          collected.push(
            scoreAndEnrich(
              {
                title: item.title || item.position || "Offre Apify",
                organization: item.companyName || item.company || "Apify",
                location: item.location || "Remote",
                contract: item.contractType || "Freelance",
                summary: String(item.description || item.summary || "").slice(0, 350),
                url: item.url || item.link || "",
                sourceEngine: "Apify"
              },
              criteria
            )
          )
        );
        diagnostics.push(`Apify : ${arr.length} offre(s)`);
      } else {
        diagnostics.push(`Apify : HTTP ${r.status}`);
      }
    } catch (e) {
      diagnostics.push(`Apify : ${e.message}`);
    }
  }

  // Dédoublonnage
  const seen = new Set();
  const deduped = [];
  for (const item of collected) {
    const k = (item.url ? item.url.toLowerCase() : `${item.title}|${item.organization}`.toLowerCase()).trim();
    if (!seen.has(k)) {
      seen.add(k);
      deduped.push(item);
    }
  }
  deduped.sort((a, b) => b.score - a.score);

  res.status(200).json({
    ok: true,
    items: deduped,
    diagnostics,
    timestamp: new Date().toISOString()
  });
}
