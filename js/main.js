import { COMPETITIONS, PROJECTS, SKILLS } from "./data.js";

/* =========================================================
   1. RENDER SCRAPBOOK SECTIONS (Competitions, Projects, Skills)
========================================================= */
function renderCompetitions() {
  const grid = document.getElementById("competitions-grid");
  grid.innerHTML = COMPETITIONS.map((item) => {
    const actionBtn = item.proofType
      ? `<button data-proof="${item.proofType}" class="btn-zine-sky px-4 py-2 text-xs lowercase inline-flex items-center gap-1.5">
           <span>👁️ ${item.proofLabel}</span>
         </button>`
      : item.externalUrl
      ? `<a href="${item.externalUrl}" target="_blank" rel="noopener" class="btn-zine-black px-4 py-2 text-xs lowercase inline-flex items-center gap-1.5">
           <span>${item.externalLabel}</span>
         </a>`
      : "";

    return `
      <article class="zine-card comp-card p-6 sm:p-7 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="dashed-pill">${item.badge}</span>
            <span class="text-[11px] font-bold text-[#525252]">${item.metricLabel}</span>
          </div>
          <div class="font-hand text-4xl sm:text-5xl font-bold text-black mb-1 leading-none">${item.metric}</div>
          <h3 class="text-lg sm:text-xl font-bold lowercase text-black mb-2">${item.title}</h3>
          <p class="text-xs sm:text-sm text-[#404040] leading-relaxed mb-5">${item.description}</p>
        </div>
        ${actionBtn ? `<div>${actionBtn}</div>` : ""}
      </article>
    `;
  }).join("");
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filterKey === filter);

  grid.innerHTML = filtered
    .map(
      (proj) => `
    <article class="zine-card zine-card-sky proj-card p-6 sm:p-7 flex flex-col justify-between cursor-pointer" data-project-id="${proj.id}">
      <div>
        <div class="flex items-center justify-between gap-2 mb-4">
          <span class="dashed-pill bg-white">${proj.category}</span>
          <span class="w-9 h-9 rounded-full border border-black bg-white flex items-center justify-center text-lg">${proj.emoji}</span>
        </div>
        <h3 class="text-xl sm:text-2xl font-bold lowercase text-black mb-2.5">${proj.title}</h3>
        <p class="text-xs sm:text-sm text-[#404040] leading-relaxed mb-5">${proj.shortDesc}</p>
        <div class="flex flex-wrap gap-1.5 mb-5">
          ${proj.tags.map((t) => `<span class="skill-tag">${t}</span>`).join("")}
        </div>
      </div>
      <div class="flex items-center justify-between pt-3.5 border-t border-dashed border-black/40">
        <span class="text-xs font-bold lowercase text-black inline-flex items-center gap-1.5">
          <span>📖 simple summary (eli5)</span>
        </span>
        <a href="${proj.link}" target="_blank" rel="noopener" onclick="event.stopPropagation()" class="text-xs font-bold lowercase underline hover:opacity-65">
          ${proj.linkLabel}
        </a>
      </div>
    </article>
  `
    )
    .join("");
}

function initProjectFilters() {
  const container = document.getElementById("project-filters");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;

    container.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");

    renderProjects(btn.dataset.filter);

    if (typeof gsap !== "undefined") {
      gsap.from(".proj-card", {
        y: 16,
        opacity: 0,
        duration: 0.4,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
      });
    }
  });
}

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = SKILLS.map(
    (cat) => `
    <article class="zine-card skill-card p-6 flex flex-col justify-between">
      <div>
        <div class="text-[11px] font-bold uppercase tracking-wider text-[#525252] mb-1">${cat.index}</div>
        <h3 class="font-hand text-3xl font-bold text-black mb-3">${cat.subtitle}</h3>
        <div class="flex flex-wrap gap-1.5">
          ${cat.items.map((skill) => `<span class="skill-tag">${skill}</span>`).join("")}
        </div>
      </div>
    </article>
  `
  ).join("");
}

/* =========================================================
   2. PRELOADER CURTAIN
========================================================= */
function runPreloader() {
  const preloader = document.getElementById("preloader");
  const fill = document.getElementById("preloader-fill");
  const text = document.getElementById("preloader-text");

  const stages = [
    { pct: 45, label: "taping posters to wall..." },
    { pct: 85, label: "booting c compiler..." },
    { pct: 100, label: "welcome to archit’s room!" },
  ];

  stages.forEach((s, idx) => {
    setTimeout(() => {
      fill.style.width = `${s.pct}%`;
      text.textContent = s.label;
    }, idx * 190);
  });

  setTimeout(() => {
    preloader.classList.add("hidden-curtain");
  }, 680);
}

/* =========================================================
   3. SLIDE-OUT DRAWER & SECRET WALL PANEL EASTER EGG
========================================================= */
function initDrawerAndRoom() {
  const drawer = document.getElementById("nav-drawer");
  const openBtn = document.getElementById("drawer-open-btn");
  const closeBtn = document.getElementById("drawer-close-btn");

  const openDrawer = () => drawer.classList.add("open");
  const closeDrawer = () => drawer.classList.remove("open");

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
  });
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  // Secret Wall Panel Easter Egg (Olivia Rodrigo tribute)
  const secretBtn = document.getElementById("secret-wall-btn");
  if (secretBtn) {
    secretBtn.addEventListener("click", () => {
      const isPeeled = secretBtn.classList.toggle("peeled");
      if (isPeeled) {
        showToast("🫀 secret wall panel opened!");
      }
    });
  }

  // Interactive Laptop: Run cool random terminal code on click
  const laptopBtn = document.getElementById("room-laptop-btn");
  const terminalEl = document.getElementById("laptop-terminal");
  if (laptopBtn && terminalEl) {
    const snippets = [
      [
        { text: "$ ./cc main.c -O2", cls: "text-[#B4D4F7]" },
        { text: "> lexing 412 tokens...", cls: "text-slate-300" },
        { text: "> mov rax, [rbp-8]", cls: "text-amber-300" },
        { text: "> compiled in 14ms ✓", cls: "text-emerald-300" },
      ],
      [
        { text: "$ python agents.py", cls: "text-[#B4D4F7]" },
        { text: "> planner: 4 subtasks", cls: "text-slate-300" },
        { text: "> memory: synced ✓", cls: "text-sky-300" },
        { text: "> reward: 0.984 ↑", cls: "text-emerald-300" },
      ],
      [
        { text: "$ ./searchd --bm25", cls: "text-[#B4D4F7]" },
        { text: "> crawling async...", cls: "text-slate-300" },
        { text: "> index: 128k docs", cls: "text-amber-300" },
        { text: "> 0 trackers • 3ms ✓", cls: "text-emerald-300" },
      ],
      [
        { text: "$ solve ∫ e^(-x²) dx", cls: "text-[#B4D4F7]" },
        { text: "> gaussian integral", cls: "text-slate-300" },
        { text: "> = √π ≈ 1.77245", cls: "text-pink-300" },
        { text: "> verified ✓", cls: "text-emerald-300" },
      ],
      [
        { text: "$ chess --depth=12", cls: "text-[#B4D4F7]" },
        { text: "> eval: +2.45 (Nf6)", cls: "text-amber-300" },
        { text: "> pruning 1.4M nodes", cls: "text-slate-300" },
        { text: "> best move found ✓", cls: "text-emerald-300" },
      ],
    ];

    let currentIdx = 0;
    let typingTimers = [];

    laptopBtn.addEventListener("click", () => {
      typingTimers.forEach((t) => clearTimeout(t));
      typingTimers = [];

      currentIdx = (currentIdx + 1) % snippets.length;
      const lines = snippets[currentIdx];
      terminalEl.innerHTML = "";

      lines.forEach((line, i) => {
        const timer = setTimeout(() => {
          const div = document.createElement("div");
          div.className = line.cls;
          const isLast = i === lines.length - 1;
          div.innerHTML = isLast ? `${line.text} <span class="anim-blink">█</span>` : line.text;
          terminalEl.appendChild(div);
        }, i * 160);
        typingTimers.push(timer);
      });
    });
  }
}

/* =========================================================
   4. LENIS SMOOTH SCROLL & GSAP ANIMATIONS
========================================================= */
let lenisInstance = null;

function initSmoothScroll() {
  if (typeof Lenis !== "undefined") {
    lenisInstance = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      const el = document.querySelector(targetId);
      if (el) {
        e.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(el, { offset: -120 });
        } else {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
}

function initScrollAnimations() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".reveal-header").forEach((header) => {
    gsap.from(header, {
      y: 24,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: { trigger: header, start: "top 86%", once: true },
    });
  });

  [".comp-card", ".proj-card", ".skill-card"].forEach((selector) => {
    gsap.from(selector, {
      y: 28,
      opacity: 0,
      duration: 0.58,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: { trigger: selector, start: "top 88%", once: true },
    });
  });

  document.querySelectorAll(".count-up").forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";
    const obj = { val: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${Math.floor(obj.val)}${suffix}`;
          },
        });
      },
    });
  });
}

/* =========================================================
   5. MODALS (ELI5, PROOF CERTIFICATES, COMMAND PALETTE)
========================================================= */
function initModals() {
  const eli5Modal = document.getElementById("eli5-modal");
  const proofModal = document.getElementById("proof-modal");
  const cmdModal = document.getElementById("cmd-modal");

  const closeAll = () => {
    [eli5Modal, proofModal, cmdModal].forEach((m) => m.classList.remove("open"));
  };

  document.querySelectorAll(".modal-close").forEach((btn) => btn.addEventListener("click", closeAll));
  [eli5Modal, proofModal, cmdModal].forEach((m) =>
    m.addEventListener("click", (e) => {
      if (e.target === m) closeAll();
    })
  );
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });

  // Project ELI5 Modal
  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-project-id]");
    if (!card) return;
    const proj = PROJECTS.find((p) => p.id === card.dataset.projectId);
    if (!proj) return;

    document.getElementById("eli5-category").textContent = `${proj.emoji} ${proj.category}`;
    document.getElementById("eli5-title").textContent = proj.title.toLowerCase();
    document.getElementById("eli5-analogy").textContent = proj.eli5.analogy;
    document.getElementById("eli5-steps").innerHTML = proj.eli5.steps
      .map(
        (s) => `
      <div class="p-3.5 rounded-xl bg-white border border-black">
        <div class="text-xs font-bold lowercase mb-1">${s.title}</div>
        <p class="text-xs text-[#404040] leading-relaxed">${s.detail}</p>
      </div>`
      )
      .join("");
    document.getElementById("eli5-tags").innerHTML = proj.tags
      .map((t) => `<span class="skill-tag">${t}</span>`)
      .join("");
    document.getElementById("eli5-link").href = proj.link;
    document.getElementById("eli5-link-label").textContent = `open on ${proj.linkLabel.toLowerCase()}`;

    eli5Modal.classList.add("open");
  });

  // Proof Certificate Modal
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-proof]");
    if (!btn) return;
    const type = btn.dataset.proof;
    const content = document.getElementById("proof-content");

    if (type === "amc12") {
      content.innerHTML = `
        <div class="text-center border-2 border-dashed border-black rounded-xl p-6 sm:p-8 bg-[#FFFDF8]">
          <div class="text-xs font-bold tracking-widest uppercase mb-2">Mathematical Association of America • 2025</div>
          <h3 id="proof-title" class="font-hand text-4xl sm:text-5xl font-bold text-black mb-1">Certificate of Distinction</h3>
          <p class="text-xs text-[#525252] mb-5">American Mathematics Competition 12 (AMC 12)</p>
          <div class="text-4xl font-bold text-black mb-3" style="font-family: 'Dancing Script', cursive;">Archit Choudhary</div>
          <p class="text-xs sm:text-sm text-[#404040] max-w-md mx-auto mb-6">
            Awarded for achieving a score of <strong>127.5</strong> — placing in the <strong>Top 5% Globally</strong> on the 2025 AMC 12.
          </p>
          <div class="grid grid-cols-3 gap-2 pt-4 border-t border-dashed border-black text-[11px] text-[#525252]">
            <div><div style="font-family: 'Dancing Script', cursive;" class="text-base font-bold text-black">Jenna P. Carpenter</div><div>MAA President</div></div>
            <div><div style="font-family: 'Dancing Script', cursive;" class="text-base font-bold text-black">Carl R. Yerger</div><div>AMC Chair</div></div>
            <div><div style="font-family: 'Dancing Script', cursive;" class="text-base font-bold text-black">Gary Gordon</div><div>Competition Director</div></div>
          </div>
        </div>`;
    } else if (type === "northeastern") {
      content.innerHTML = `
        <div class="bg-[#FFFDF8] rounded-xl p-4 sm:p-6 border border-black">
          <div class="flex items-center justify-between mb-4">
            <div>
              <div class="text-xs font-bold uppercase tracking-wider">Northeastern University • SkillStack</div>
              <h3 id="proof-title" class="font-hand text-3xl font-bold text-black">Future You: Leveraging AI for Success</h3>
            </div>
            <span class="dashed-pill">100% (126/126)</span>
          </div>
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b-2 border-black">
                <th class="py-2">Assessment</th>
                <th class="py-2 text-right">Score</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-black/15">
              <tr><td class="py-2.5">Academic Integrity Attestation</td><td class="py-2.5 text-right font-bold">10 / 10</td></tr>
              <tr><td class="py-2.5">Module 1–5 Quizzes & Labs</td><td class="py-2.5 text-right font-bold">96 / 96</td></tr>
              <tr><td class="py-2.5">Final AI Strategy Assignment</td><td class="py-2.5 text-right font-bold">20 / 20</td></tr>
              <tr class="bg-[#B4D4F7] font-bold"><td class="py-3 px-2">Total Grade</td><td class="py-3 px-2 text-right">126.00 / 126.00 (100%)</td></tr>
            </tbody>
          </table>
        </div>`;
    }
    proofModal.classList.add("open");
  });

  // Command Palette (⌘K)
  const cmdItems = [
    { label: "01 / visit archit’s room", action: () => scrollToSection("#room-hero"), tag: "room" },
    { label: "02 / about & fall 2027 story", action: () => scrollToSection("#about"), tag: "bio" },
    { label: "03 / competitions & proofs", action: () => scrollToSection("#competitions"), tag: "honors" },
    { label: "04 / selected projects (eli5)", action: () => scrollToSection("#projects"), tag: "builds" },
    { label: "05 / skills & schoolhouse teaching", action: () => scrollToSection("#skills"), tag: "stack" },
    { label: "06 / get in touch", action: () => scrollToSection("#contact"), tag: "contact" },
    { label: "copy email (architchoudhary099@gmail.com)", action: () => copyEmail(), tag: "action" },
    { label: "open github profile", action: () => window.open("https://github.com/XPE-8", "_blank"), tag: "link" },
  ];

  function scrollToSection(id) {
    closeAll();
    const el = document.querySelector(id);
    if (el && lenisInstance) lenisInstance.scrollTo(el, { offset: -120 });
    else if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function renderCmdList(filter = "") {
    const list = document.getElementById("cmd-list");
    const filtered = cmdItems.filter((i) => i.label.toLowerCase().includes(filter.toLowerCase()));
    list.innerHTML = filtered
      .map(
        (item, idx) => `
      <button data-cmd-idx="${idx}" class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs font-bold hover:bg-[#B4D4F7] transition">
        <span>${item.label}</span>
        <span class="dashed-pill text-[10px]">${item.tag}</span>
      </button>`
      )
      .join("");

    list.querySelectorAll("[data-cmd-idx]").forEach((btn, idx) => {
      btn.addEventListener("click", () => filtered[idx].action());
    });
  }

  document.getElementById("cmd-trigger-btn").addEventListener("click", () => {
    renderCmdList();
    cmdModal.classList.add("open");
    setTimeout(() => document.getElementById("cmd-input").focus(), 80);
  });

  document.getElementById("cmd-input").addEventListener("input", (e) => renderCmdList(e.target.value));

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      renderCmdList();
      cmdModal.classList.add("open");
      setTimeout(() => document.getElementById("cmd-input").focus(), 80);
    }
  });
}

/* =========================================================
   6. COPY EMAIL & CONTACT FORM
========================================================= */
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("translate-y-20", "opacity-0");
  setTimeout(() => {
    toast.classList.add("translate-y-20", "opacity-0");
  }, 2400);
}

function copyEmail() {
  const btn = document.getElementById("copy-email-btn");
  navigator.clipboard.writeText("architchoudhary099@gmail.com").then(() => {
    showToast("✓ email copied to clipboard!");
    if (btn) {
      const orig = btn.innerHTML;
      btn.innerHTML = "<span>✓ copied to clipboard!</span>";
      setTimeout(() => {
        btn.innerHTML = orig;
      }, 2000);
    }
  });
}

function initUtilities() {
  document.getElementById("copy-email-btn").addEventListener("click", copyEmail);

  document.getElementById("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const msg = document.getElementById("sender-msg").value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name}`);
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=architchoudhary099@gmail.com&su=${subject}&body=${body}`, "_blank");
    showToast("✓ opening gmail composer...");
  });
}

/* =========================================================
   BOOT APP
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderCompetitions();
  renderProjects("all");
  initProjectFilters();
  renderSkills();
  initDrawerAndRoom();
  initSmoothScroll();
  initScrollAnimations();
  initModals();
  initUtilities();
  runPreloader();
});
