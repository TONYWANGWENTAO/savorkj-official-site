(function () {
  /* 1. Sticky transparent-to-dark header */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Mobile navigation toggle */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. EN / 中文 Language Toggle */
  const i18n = {
    en: {
      navHome: "Home",
      navAbout: "About Us",
      navOrigin: "Konjac Origin",
      navProducts: "Products",
      navScience: "R&D & Quality",
      navAdvantages: "Advantages",
      navInquiry: "Export Inquiry",
      heroTitle: "Everyday Rice,<br />Reimagined with Pure Konjac",
      heroSub: "2,000+ Mu Proprietary Highland Farms · Halal & FDA Approved · 0 Fat · 0 Sugar · Ready in 8–10 Mins",
      heroSearchBtn: "Explore",
      aboutTitle: "About SAVOR KJ",
      aboutCopy: "SAVOR KJ is the global export brand backed by <strong>Shenzhen Yuyan Health Technology Co., Ltd.</strong> and <strong>Sichuan Yanbian Jinyujian Biotechnology Co., Ltd.</strong> From seed breeding across 2,000+ Mu highland plantations to our Panzhihua KGM processing center and joint university labs, we deliver clean-label, room-temperature stable konjac staples and pure herbal teas to Southeast Asia, Africa, and global partners.",
      learnMore: "Learn More",
      originTitle: "Pure Konjac Origin",
      productsTitle: "Flagship Product Series",
      requestCatalog: "Request Export Catalog",
      requestSample: "Request Wholesale / Sample",
      scienceTitle: "R&D & Quality",
      advantagesTitle: "Core Advantages",
      inquiryTitle: "Direct Export Desk",
      submitBtn: "Submit Export Inquiry",
    },
    zh: {
      navHome: "首页",
      navAbout: "关于我们",
      navOrigin: "魔芋产区",
      navProducts: "产品系列",
      navScience: "研发与品控",
      navAdvantages: "核心优势",
      navInquiry: "外贸询盘",
      heroTitle: "纯净魔芋，<br />重塑全球日常健康主食",
      heroSub: "2,000+ 亩自有高原种植基地 · Halal 与 FDA 认证 · 0 脂肪 · 0 蔗糖 · 沸水 8–10 分钟即食",
      heroSearchBtn: "搜索产品",
      aboutTitle: "关于 SAVOR KJ",
      aboutCopy: "SAVOR KJ 是由<strong>深圳语颜健康科技有限公司</strong>与<strong>四川盐边金芋健生物科技有限公司</strong>联合打造的全球出口品牌。从 2,000+ 亩自有高原种源基地，到攀枝花魔芋葡甘聚糖（KGM）精深加工中心及高校联合实验室，我们为东南亚、非洲及全球合作伙伴提供常温稳定、清洁标签的魔芋米与天然草本茶。",
      learnMore: "了解更多",
      originTitle: "纯净魔芋产区",
      productsTitle: "核心出口产品系列",
      requestCatalog: "索取出口目录",
      requestSample: "申请批发报价 / 寄样",
      scienceTitle: "学术研发与质量体系",
      advantagesTitle: "企业核心优势",
      inquiryTitle: "外贸与达人合作直通车",
      submitBtn: "提交出口询盘",
    },
  };

  let currentLang = "en";
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "zh" : "en";
      const dict = i18n[currentLang];
      document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
      langToggle.textContent = currentLang === "en" ? "中" : "EN";
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
      });
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (dict[key]) el.innerHTML = dict[key];
      });
    });
  }

  /* 4. Full-bleed Hero Carousel */
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".slider-dot"));
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");
  const slider = document.getElementById("heroSlider");
  let currentSlide = 0;
  let slideTimer = null;

  function goToSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  if (slides.length > 1) {
    if (prevBtn) prevBtn.addEventListener("click", () => { goToSlide(currentSlide - 1); startAutoSlide(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { goToSlide(currentSlide + 1); startAutoSlide(); });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide || 0));
        startAutoSlide();
      });
    });
    if (slider) {
      slider.addEventListener("mouseenter", stopAutoSlide);
      slider.addEventListener("mouseleave", startAutoSlide);
    }
    startAutoSlide();
  }

  /* 5. Hero Search Bar -> highlight matching products + clear feedback */
  const heroSearchForm = document.getElementById("heroSearchForm");
  const heroSearchInput = document.getElementById("heroSearchInput");
  const searchFeedback = document.getElementById("searchFeedback");
  const productCards = Array.from(document.querySelectorAll(".series-card"));

  if (heroSearchForm && heroSearchInput) {
    heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = heroSearchInput.value.trim();
      const q = raw.toLowerCase();
      let firstMatch = null;
      let matchCount = 0;

      productCards.forEach((card) => {
        const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
        const match = q && keywords.includes(q);
        card.classList.toggle("is-highlighted", Boolean(match));
        if (match) {
          matchCount += 1;
          if (!firstMatch) firstMatch = card;
        }
      });

      if (searchFeedback) {
        if (!q) {
          searchFeedback.textContent = "";
        } else if (matchCount > 0) {
          searchFeedback.textContent = `Found ${matchCount} matching product${matchCount > 1 ? "s" : ""} for "${raw}".`;
        } else {
          searchFeedback.textContent = `No exact match for "${raw}". Showing all flagship products below.`;
        }
      }

      const target = firstMatch || document.getElementById("products");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* 6. Product card "Request Wholesale / Sample" CTA -> prefill inquiry dropdown */
  const productSelect = document.getElementById("productSelect");
  document.querySelectorAll(".inquire-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.getAttribute("data-product");
      if (productSelect && product) {
        const opt = Array.from(productSelect.options).find((o) => o.value === product);
        if (opt) {
          productSelect.value = opt.value;
          productSelect.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }
      const target = document.getElementById("inquiry");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* 7. Export Inquiry Form -> POST /api/inquiries (Firestore savorkj-db) */
  const form = document.getElementById("inquiryForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "Submitting your inquiry...";
      submitBtn.disabled = true;

      const data = Object.fromEntries(new FormData(form).entries());
      try {
        const res = await fetch("/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json();
        if (res.ok && json.ok) {
          statusEl.className = "form-status ok";
          statusEl.textContent = `Thank you! Inquiry received (Ref: ${json.id}). Our export team will reply within 24 business hours.`;
          form.reset();
        } else {
          throw new Error(json.error || "Submission failed");
        }
      } catch (err) {
        statusEl.className = "form-status err";
        statusEl.textContent = "Could not reach the inquiry server right now. Please try again in a moment.";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
})();
