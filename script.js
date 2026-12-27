// Project Case Study Data
const PROJECTS = {
  "cricket-etl": {
    category: "Data Engineering",
    title: "Cricket Data ETL Pipeline",
    summary:
      "An automated end-to-end ETL pipeline that ingests cricket match data from an API, transforms and validates records with Python, and persists structured tables in PostgreSQL.",
    flow: "Cricket REST API  →  Python Cleaning  →  PostgreSQL  (Orchestrated hourly by Apache Airflow in Docker)",
    highlights: [
      "Built an automated ETL pipeline that fetches cricket match data from an API, cleans it with Python, and stores it in PostgreSQL.",
      "Scheduled hourly runs using Apache Airflow, fully containerized with Docker for reproducible local setup.",
      "Diagnosed and fixed wrongly labelled score data, then reloaded cleanly from saved raw files without calling the API again."
    ],
    stack: ["Python", "SQL", "PostgreSQL", "Apache Airflow", "Docker"],
    repo: "https://github.com/ParwanaAzmi/cricket-etl-pipeline"
  },
  "cloud-pipeline": {
    category: "Data Engineering · Cloud",
    title: "Cloud Data Pipeline",
    summary:
      "A scalable PySpark ETL pipeline designed to clean, validate, and deduplicate raw sales CSV data into analytics-ready Parquet files, paired with AWS and Azure cloud architectures.",
    flow: "Raw Sales CSV  →  PySpark Validation & Dedup  →  Parquet  →  SQL Analysis  (AWS S3/Glue/Redshift & Azure Blob/Databricks/Synapse)",
    highlights: [
      "Built a PySpark ETL pipeline that cleans, validates, and deduplicates raw sales CSV data and writes it as Parquet for SQL analysis.",
      "Quarantined invalid rows for manual review and derived revenue fields; tested the entire pipeline locally with Docker.",
      "Ran SQL analysis covering monthly revenue growth, top products, regional performance, and customer segments.",
      "Designed cloud deployment workflows with architecture diagrams for both AWS (S3, Glue, Redshift) and Azure (Blob, Databricks, Synapse)."
    ],
    stack: ["PySpark", "SQL", "Docker", "AWS", "Azure", "Parquet"],
    repo: "https://github.com/ParwanaAzmi/cloud-data-pipeline"
  },
  "sales-dashboard": {
    category: "Data Analytics",
    title: "Sales Performance Dashboard",
    summary:
      "Interactive retail sales analytics across 50,000+ records combining MySQL querying with a clean Excel KPI dashboard to uncover margin drivers and seasonal demand.",
    flow: "Retail Dataset (50,000+ rows)  →  SQL (JOINs, GROUP BY, Subqueries)  →  Excel Pivot Dashboard & Slicers",
    highlights: [
      "Analyzed a retail sales dataset (50,000+ records) with SQL (JOINs, GROUP BY, subqueries) to measure revenue, profit margins, top products, and regional performance.",
      "Cleaned the data in Excel and built an interactive dashboard using Pivot Tables, Slicers, XLOOKUP/VLOOKUP, and charts to track KPIs and month-over-month trends.",
      "Evaluated category margins, discounts, and seasonal sales, recommending discount caps and Q4 inventory planning."
    ],
    stack: ["Excel", "SQL", "MySQL", "Pivot Tables", "Slicers", "BI Dashboards"],
    repo: "https://github.com/ParwanaAzmi/sales-performance-dashboard"
  },
  "churn-analysis": {
    category: "Data Analytics",
    title: "Customer Churn Analysis",
    summary:
      "Statistical investigation of telecom customer churn using MySQL in Docker and Python visualizations to identify high-risk segments and practical retention strategies.",
    flow: "Telecom Data  →  MySQL Segmentation (Docker)  →  Statistical Testing  →  Python Charts & Retention Report",
    highlights: [
      "Segmented telecom customers by tenure, contract type, and monthly charges using MySQL running in Docker.",
      "Applied statistical tests to pinpoint factors linked to churn, including month-to-month contracts, short tenure, and higher monthly charges.",
      "Created clear Python visualizations and a concise report recommending actionable ways to retain at-risk customers."
    ],
    stack: ["MySQL", "Python", "Statistics", "Docker", "Matplotlib", "Seaborn"],
    repo: "https://github.com/ParwanaAzmi/customer-churn-analysis"
  }
};

// Dynamic year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Header scroll styling
const header = document.getElementById("site-header");
window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 12) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  },
  { passive: true }
);

// Mobile nav toggle
const mobileToggle = document.getElementById("mobile-toggle");
const navLinks = document.getElementById("nav-links");
if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Project Filtering
const filterButtons = document.querySelectorAll(".filter-pill");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    projectCards.forEach((card) => {
      const cats = (card.dataset.categories || "").split(" ");
      if (filter === "all" || cats.includes(filter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Case Study Modal
const modal = document.getElementById("project-modal");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalRepoLink = document.getElementById("modal-repo-link");

function openModal(id) {
  const data = PROJECTS[id];
  if (!data) return;

  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;
  if (modalRepoLink && data.repo) {
    modalRepoLink.href = data.repo;
  }

  const bulletsHtml = data.highlights
    .map((item) => `<li>${item}</li>`)
    .join("");

  const stackHtml = data.stack
    .map((tech) => `<span class="tech-tag">${tech}</span>`)
    .join("");

  modalBody.innerHTML = `
    <p>${data.summary}</p>
    <h4>Pipeline / Workflow</h4>
    <div class="modal-arch">${data.flow}</div>
    <h4>Key Contributions &amp; Impact</h4>
    <ul class="modal-bullets">${bulletsHtml}</ul>
    <h4>Tech Stack</h4>
    <div class="tag-row" style="margin-bottom: 0;">${stackHtml}</div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.openModal));
});

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

// Email Unlock Mini-Game (Catch 3 data packets)
const gameArena = document.getElementById("game-arena");
const dataPacket = document.getElementById("data-packet");
const gameScore = document.getElementById("game-score");
const gameStatus = document.getElementById("game-status");
const gameUnlocked = document.getElementById("game-unlocked");
const gameParticles = document.getElementById("game-particles");
const gameReset = document.getElementById("game-reset");

const TARGET_CATCHES = 3;
let catches = 0;

function movePacket() {
  if (!gameArena || !dataPacket) return;
  const pad = 42;
  const maxX = Math.max(pad, gameArena.clientWidth - pad);
  const maxY = Math.max(pad, gameArena.clientHeight - pad);
  const nextX = Math.floor(pad + Math.random() * (maxX - pad));
  const nextY = Math.floor(pad + Math.random() * (maxY - pad));
  dataPacket.style.left = `${nextX}px`;
  dataPacket.style.top = `${nextY}px`;
}

function spawnBurst(x, y) {
  if (!gameParticles) return;
  const colors = ["#d9f99d", "#ff5a36", "#60a5fa", "#ffffff"];
  for (let i = 0; i < 10; i++) {
    const dot = document.createElement("span");
    dot.className = "packet-burst";
    const angle = (Math.PI * 2 * i) / 10;
    const dist = 28 + Math.random() * 28;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    gameParticles.appendChild(dot);
    setTimeout(() => dot.remove(), 580);
  }
}

if (dataPacket && gameArena && gameScore && gameStatus && gameUnlocked) {
  dataPacket.addEventListener("click", () => {
    const rect = dataPacket.getBoundingClientRect();
    const arenaRect = gameArena.getBoundingClientRect();
    spawnBurst(rect.left - arenaRect.left + rect.width / 2, rect.top - arenaRect.top + rect.height / 2);

    catches += 1;
    gameScore.textContent = `${catches} / ${TARGET_CATCHES}`;

    if (catches >= TARGET_CATCHES) {
      gameStatus.textContent = "Email unlocked!";
      gameArena.classList.add("done");
      gameUnlocked.hidden = false;
      sendPortfolioAlert("game_completed", "Someone completed your email mini-game", "Visitor caught all 3 data packets and unlocked your email.");
    } else {
      const remaining = TARGET_CATCHES - catches;
      gameStatus.textContent = `Nice! ${remaining} more to go...`;
      movePacket();
    }
  });
}

if (gameReset && gameArena && gameScore && gameStatus && gameUnlocked && dataPacket) {
  gameReset.addEventListener("click", () => {
    catches = 0;
    gameScore.textContent = `0 / ${TARGET_CATCHES}`;
    gameStatus.textContent = "Catch 3 data packets to unlock my email";
    gameUnlocked.hidden = true;
    gameArena.classList.remove("done");
    dataPacket.style.left = "50%";
    dataPacket.style.top = "50%";
  });
}

// Web3Forms Activity Alerts (once per action per visitor session)
const WEB3FORMS_KEY = "130d9d38-ca80-468c-af2d-4f07aa8f3c9a";
let visitorLocationPromise = null;

function getDeviceInfo() {
  const ua = navigator.userAgent;
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(ua);
  const type = /iPad/i.test(ua) ? "Tablet" : isMobile ? "Mobile" : "Desktop";

  let os = "Unknown OS";
  if (/Windows/i.test(ua)) os = "Windows";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Mac OS X/i.test(ua)) os = "macOS";
  else if (/Linux/i.test(ua)) os = "Linux";

  let browser = "Browser";
  if (/Edg\//i.test(ua)) browser = "Edge";
  else if (/Chrome\//i.test(ua)) browser = "Chrome";
  else if (/Firefox\//i.test(ua)) browser = "Firefox";
  else if (/Safari\//i.test(ua)) browser = "Safari";

  return `${type} (${os} · ${browser})`;
}

async function getVisitorLocation() {
  try {
    const cached = sessionStorage.getItem("pf_visitor_loc");
    if (cached) return JSON.parse(cached);
  } catch {}

  let info = { cityState: "Unavailable", location: "Unavailable" };

  try {
    const res = await fetch("https://ipwho.is/");
    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== false) {
        const city = data.city || "";
        const region = data.region || "";
        const country = data.country || "";
        const cityState = [city, region].filter(Boolean).join(", ") || "Unavailable";
        const location = [city, region, country].filter(Boolean).join(", ") || "Unavailable";
        info = { cityState, location };
      }
    }
  } catch {
    try {
      const res2 = await fetch("https://ipapi.co/json/");
      if (res2.ok) {
        const data2 = await res2.json();
        const city = data2.city || "";
        const region = data2.region || "";
        const country = data2.country_name || "";
        const cityState = [city, region].filter(Boolean).join(", ") || "Unavailable";
        const location = [city, region, country].filter(Boolean).join(", ") || "Unavailable";
        info = { cityState, location };
      }
    } catch {}
  }

  try {
    sessionStorage.setItem("pf_visitor_loc", JSON.stringify(info));
  } catch {}

  return info;
}

function sendPortfolioAlert(eventKey, subject, actionDetail) {
  try {
    if (navigator.webdriver || window.location.protocol === "file:") return;

    const storageKey = `pf_alert_${eventKey}`;
    if (sessionStorage.getItem(storageKey)) return;
    sessionStorage.setItem(storageKey, "1");

    const now = new Date();
    const dateStr = now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    const timeStr = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
    const device = getDeviceInfo();
    const referrer = document.referrer || "Direct visit";
    const pageUrl = window.location.href;

    if (!visitorLocationPromise) {
      visitorLocationPromise = getVisitorLocation();
    }

    visitorLocationPromise
      .catch(() => ({ cityState: "Unavailable", location: "Unavailable" }))
      .then((loc) => {
        const payload = {
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio Alert: ${subject}`,
          from_name: "Azmiii Portfolio",
          Action: actionDetail,
          Date: `${dateStr}, ${timeStr}`,
          "City & State": loc.cityState,
          Location: loc.location,
          "Device Type": device,
          Referrer: referrer,
          Page: pageUrl
        };

        return fetch("https://api.web3forms.com/submit", {
          method: "POST",
          keepalive: true,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });
      })
      .catch(() => {});
  } catch {
    // Never interrupt visitor experience if an alert fails
  }
}

// 1. Portfolio opened (once per session)
setTimeout(() => {
  sendPortfolioAlert(
    "portfolio_opened",
    "Someone opened your portfolio",
    "A visitor opened your portfolio website."
  );
}, 1500);

// 2. Resume download, GitHub, LinkedIn, Email clicks
document.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link) return;

  const href = link.getAttribute("href") || "";

  if (link.hasAttribute("download") || href.includes("Shaik_Parwana_Azmi_Resume")) {
    sendPortfolioAlert(
      "resume_downloaded",
      "Someone downloaded your resume",
      "Visitor clicked Download Resume (PDF)."
    );
  } else if (href.includes("mail.google.com")) {
    sendPortfolioAlert(
      "email_clicked",
      "Someone clicked your email",
      "Visitor clicked your email button to compose a message in Gmail."
    );
  } else if (href.includes("linkedin.com")) {
    sendPortfolioAlert(
      "linkedin_clicked",
      "Someone clicked your LinkedIn",
      `Visitor clicked LinkedIn (${href}).`
    );
  } else if (href.includes("github.com/ParwanaAzmi/")) {
    const repoName = href.split("github.com/ParwanaAzmi/")[1] || "project";
    sendPortfolioAlert(
      `repo_${repoName}`,
      `Someone opened ${repoName} on GitHub`,
      `Visitor clicked project repo: ${href}`
    );
  } else if (href.includes("github.com/ParwanaAzmi")) {
    sendPortfolioAlert(
      "github_profile_clicked",
      "Someone clicked your GitHub profile",
      `Visitor clicked GitHub profile (${href}).`
    );
  }
});

// Scroll Reveal Observer
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}
