(function () {
  /* 1. Sticky transparent-to-dark header (yizkonjac.com behavior) */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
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

  /* 3. Full-bleed Hero Carousel */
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

  /* 4. Hero Search Bar -> highlight matching products & scroll smoothly */
  const heroSearchForm = document.getElementById("heroSearchForm");
  const heroSearchInput = document.getElementById("heroSearchInput");
  const productCards = Array.from(document.querySelectorAll(".series-card"));

  if (heroSearchForm && heroSearchInput) {
    heroSearchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = heroSearchInput.value.trim().toLowerCase();
      let firstMatch = null;
      productCards.forEach((card) => {
        const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
        const match = q && keywords.includes(q);
        card.classList.toggle("is-highlighted", Boolean(match));
        if (match && !firstMatch) firstMatch = card;
      });
      const target = firstMatch || document.getElementById("products");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* 5. Product card "Request Wholesale / Sample" CTA -> prefill inquiry */
  const productSelect = document.getElementById("productSelect");
  document.querySelectorAll(".inquire-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const product = btn.getAttribute("data-product");
      if (productSelect && product) {
        productSelect.value = product;
      }
      const target = document.getElementById("inquiry");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* 6. Export Inquiry Form -> POST /api/inquiries (Firestore savorkj-db) */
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
