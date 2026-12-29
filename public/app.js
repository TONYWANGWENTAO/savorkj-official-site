(function () {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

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
