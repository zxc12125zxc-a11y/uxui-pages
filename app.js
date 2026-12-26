(() => {
  const html = document.documentElement;
  const progressBar = document.getElementById("reading-progress");
  const tocPercent = document.getElementById("toc-percent");
  const bookmarkBtn = document.getElementById("bookmark-btn");
  const tocToggle = document.getElementById("toc-toggle");
  const tocAside = document.getElementById("toc-aside");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  /* ------------------------------------------------------------------------
     Theme Switcher (Warm Paper / Pure Light / Dark Ink)
     ------------------------------------------------------------------------ */
  const themeButtons = document.querySelectorAll("[data-theme-set]");

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeSet === theme));
    });
    try {
      localStorage.setItem("uxui-pages-theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.themeSet);
    });
  });

  try {
    const savedTheme = localStorage.getItem("uxui-pages-theme");
    if (savedTheme && ["warm", "light", "dark"].includes(savedTheme)) {
      applyTheme(savedTheme);
    }
  } catch {
    // Ignore storage errors
  }

  /* ------------------------------------------------------------------------
     Font Size Switcher (sm / md / lg)
     ------------------------------------------------------------------------ */
  const fontButtons = document.querySelectorAll("[data-font]");

  function applyFontSize(size) {
    html.setAttribute("data-font-size", size);
    fontButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.font === size));
    });
    try {
      localStorage.setItem("uxui-pages-font-size", size);
    } catch {
      // Ignore storage errors
    }
  }

  fontButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFontSize(btn.dataset.font);
    });
  });

  try {
    const savedFont = localStorage.getItem("uxui-pages-font-size");
    if (savedFont && ["sm", "md", "lg"].includes(savedFont)) {
      applyFontSize(savedFont);
    }
  } catch {
    // Ignore storage errors
  }

  /* ------------------------------------------------------------------------
     Bookmark Toggle
     ------------------------------------------------------------------------ */
  function setBookmarkState(saved) {
    if (!bookmarkBtn) return;
    bookmarkBtn.setAttribute("aria-pressed", String(saved));
    const label = bookmarkBtn.querySelector(".bookmark-label");
    if (label) {
      label.textContent = saved ? "บันทึกแล้ว" : "บันทึก";
    }
  }

  try {
    setBookmarkState(localStorage.getItem("uxui-pages-bookmarked") === "1");
  } catch {
    // Ignore storage errors
  }

  if (bookmarkBtn) {
    bookmarkBtn.addEventListener("click", () => {
      const next = bookmarkBtn.getAttribute("aria-pressed") !== "true";
      setBookmarkState(next);
      try {
        localStorage.setItem("uxui-pages-bookmarked", next ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
      showToast(next ? "บันทึกบทความไว้อ่านภายหลังแล้ว" : "นำออกจากรายการที่บันทึกแล้ว");
    });
  }

  /* ------------------------------------------------------------------------
     Mobile TOC Toggle
     ------------------------------------------------------------------------ */
  if (tocToggle && tocAside) {
    tocToggle.addEventListener("click", () => {
      const isOpen = tocAside.classList.toggle("is-open");
      tocToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* ------------------------------------------------------------------------
     Reading Progress Bar & Scroll-Spy TOC
     ------------------------------------------------------------------------ */
  const tocLinks = Array.from(document.querySelectorAll(".toc-link"));
  const sections = tocLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function updateReadingProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;
    if (progressBar) {
      progressBar.style.width = `${pct}%`;
    }
    if (tocPercent) {
      tocPercent.textContent = `${pct}%`;
    }
  }

  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress, { passive: true });
  updateReadingProgress();

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            tocLinks.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${activeId}`;
              link.classList.toggle("is-active", isMatch);
            });
          }
        });
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  tocLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 820 && tocAside && tocToggle) {
        tocAside.classList.remove("is-open");
        tocToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Archify-inspired Workflow Diagram
     ------------------------------------------------------------------------ */
  const NODE_DATA = {
    "agent-skills": {
      title: "agent-skills (Addy Osmani)",
      role: "จัดระเบียบการทำงานของ AI เป็นขั้นตอนชัดเจน ตั้งแต่การเขียนสเปก แตกงาน ลงมือสร้าง ทดสอบ ไปจนถึงปล่อยงานจริง",
      tip: "ตัวอย่างในหน้านี้: เอกสาร SPEC.md และรายการ acceptance criteria ที่กำหนดก่อนลงมือเขียน CSS/JS",
      stars: "126,823 ★",
      url: "https://github.com/addyosmani/agent-skills",
    },
    "ui-ux-pro-max": {
      title: "UI UX Pro Max (nextlevelbuilder)",
      role: "ค้นหาสไตล์ คู่สี คู่ฟอนต์ และกฎ UX ด้วยสคริปต์ Python ในเครื่อง เพื่อสร้าง Design System ก่อนเขียนโค้ด",
      tip: "ตัวอย่างในหน้านี้: ชุดสี #FFFBEB / #0F172A / #D97706 / #2563EB และระยะห่างแบบ Swiss Minimalism",
      stars: "172,409 ★",
      url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    },
    archify: {
      title: "Archify (tt-a1i)",
      role: "เปลี่ยนไอเดีย แผน หรือโค้ดเบสให้เป็นแผนภาพเชิงโต้ตอบที่คลิกสำรวจความสัมพันธ์และใช้สื่อสารในทีมได้ทันที",
      tip: "ตัวอย่างในหน้านี้: แผนภาพ 4-Skill Delivery Pipeline แบบ SVG ที่ปรับสีตามธีมและกดเปลี่ยนรายละเอียดได้",
      stars: "114,270 ★",
      url: "https://github.com/tt-a1i/archify",
    },
    gstack: {
      title: "gstack (Garry Tan)",
      role: "ช่วยท้าทายสมมติฐาน ค้นหาบั๊ก และเปิดเบราว์เซอร์จริงทดลองกดใช้งานก่อนตัดสินใจปล่อยงาน",
      tip: "ตัวอย่างในหน้านี้: กล่องข้อควรระวังเชิงวิพากษ์ และการทดสอบหน้าจริงบนเบราว์เซอร์ก่อน push ขึ้น GitHub",
      stars: "145,866 ★",
      url: "https://github.com/garrytan/gstack",
    },
  };

  const wfNodes = document.querySelectorAll(".wf-node");
  const ddTitle = document.getElementById("dd-title");
  const ddRole = document.getElementById("dd-role");
  const ddTip = document.getElementById("dd-tip");
  const ddStars = document.getElementById("dd-stars");
  const ddLink = document.getElementById("dd-link");

  function selectWorkflowNode(nodeKey) {
    const data = NODE_DATA[nodeKey];
    if (!data) return;

    wfNodes.forEach((node) => {
      const active = node.dataset.node === nodeKey;
      node.classList.toggle("is-selected", active);
      node.setAttribute("aria-pressed", String(active));
    });

    if (ddTitle) ddTitle.textContent = data.title;
    if (ddRole) ddRole.textContent = data.role;
    if (ddTip) {
      ddTip.innerHTML = `<strong>ตัวอย่างในหน้านี้:</strong> ${data.tip.replace("ตัวอย่างในหน้านี้: ", "")}`;
    }
    if (ddStars) ddStars.textContent = data.stars;
    if (ddLink) ddLink.setAttribute("href", data.url);
  }

  wfNodes.forEach((node) => {
    node.addEventListener("click", () => selectWorkflowNode(node.dataset.node));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectWorkflowNode(node.dataset.node);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Copy Command Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(text);
        showToast("คัดลอกคำสั่งเรียบร้อยแล้ว");
      } catch {
        showToast("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาคัดลอกเอง");
      }
    });
  });

  /* ------------------------------------------------------------------------
     QA Checklist Persistence
     ------------------------------------------------------------------------ */
  const checklistInputs = document.querySelectorAll('#qa-checklist input[type="checkbox"]');
  checklistInputs.forEach((input) => {
    const key = `uxui-pages-check-${input.dataset.check}`;
    const label = input.closest(".check-label");

    try {
      const checked = localStorage.getItem(key) === "1";
      input.checked = checked;
      if (label) label.classList.toggle("is-checked", checked);
    } catch {
      // Ignore storage errors
    }

    input.addEventListener("change", () => {
      if (label) label.classList.toggle("is-checked", input.checked);
      try {
        localStorage.setItem(key, input.checked ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
    });
  });
})();
