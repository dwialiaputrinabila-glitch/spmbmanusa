/**
 * MASBY.RENTAL — SCRIPT UTAMA & INTERAKSI (5 SLIDE LENGKAP)
 */
document.addEventListener("DOMContentLoaded", () => {
  /* 1. CAROUSEL HERO (4 Dot Otomatis & Interaktif) */
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  let currentSlide = 0;

  function goToSlide(index) {
    if (!slides.length) return;
    slides.forEach((s) => s.classList.remove("is-active"));
    dots.forEach((d) => d.classList.remove("is-active"));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("is-active");
    if (dots[currentSlide]) dots[currentSlide].classList.add("is-active");
  }

  if (slides.length) {
    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => goToSlide(idx));
    });
    setInterval(() => goToSlide(currentSlide + 1), 3500);
  }

  /* 2. HAMBURGER -> X & SLOW IN / SLOW OUT PANEL MENU */
  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const active = hamburger.classList.toggle("is-active");
      navMenu.classList.toggle("is-open", active);
      hamburger.setAttribute("aria-expanded", String(active));
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("is-active");
        navMenu.classList.remove("is-open");
      });
    });
  }

  /* 3. FOLLOW THROUGH & OVERLAPPING (Stagger Scroll Reveal) */
  const revealEls = document.querySelectorAll(".reveal-item");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* 4. SHARED ELEMENT TRANSITION (Foto Mobil -> Halaman Sewa) */
  document.querySelectorAll('a[href*="sewa.html"]').forEach((link) => {
    link.addEventListener("click", () => {
      const card = link.closest(".card");
      const img = card ? card.querySelector("img") : null;
      if (img) {
        document.querySelectorAll("img").forEach((i) => {
          i.style.viewTransitionName = "";
        });
        img.style.viewTransitionName = "foto-mobil-aktif";
      }
    });
  });

  /* 5. FADE THROUGH (Tab yang tidak berhubungan) */
  const tabBtns = document.querySelectorAll("[data-tab-target]");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab-target");
      const targetPanel = document.getElementById(targetId);
      if (!targetPanel) return;

      tabBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      const allPanels = targetPanel.parentElement
        ? Array.from(targetPanel.parentElement.querySelectorAll("[data-tab-panel]"))
        : [];

      allPanels.forEach((panel) => {
        if (panel !== targetPanel && !panel.hidden) {
          panel.classList.add("fade-through-exit");
          setTimeout(() => {
            panel.hidden = true;
            panel.classList.remove("fade-through-exit");
            targetPanel.hidden = false;
            targetPanel.classList.add("fade-through-enter");
          }, 150);
        }
      });
    });
  });

  /* 6. MICROINTERACTION: LIKE MEMANTUL + ARC PARTICLE */
  document.querySelectorAll(".masby-like-btn").forEach((btn, idx) => {
    const key = `masby_like_${btn.dataset.carId || idx}`;
    if (localStorage.getItem(key) === "1") {
      btn.classList.add("is-liked");
      btn.innerHTML = "♥";
      btn.setAttribute("aria-pressed", "true");
    }

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const liked = btn.classList.toggle("is-liked");
      btn.innerHTML = liked ? "♥" : "♡";
      btn.setAttribute("aria-pressed", String(liked));
      localStorage.setItem(key, liked ? "1" : "0");

      if (liked) {
        const rect = btn.getBoundingClientRect();
        const particle = document.createElement("span");
        particle.className = "masby-arc-particle";
        particle.textContent = "♥";
        particle.style.color = "#ef4444";
        particle.style.left = `${rect.left + rect.width / 2}px`;
        particle.style.top = `${rect.top + rect.height / 2}px`;
        document.body.appendChild(particle);

        requestAnimationFrame(() => {
          particle.style.left = `${rect.left - 44}px`;
          particle.style.top = `${rect.top - 54}px`;
          particle.style.transform = "scale(0.5)";
          particle.style.opacity = "0";
        });
        setTimeout(() => particle.remove(), 550);
      }
    });
  });

  /* 7. SWITCH ON/OFF BERUBAH WARNA */
  const driverSwitch = document.getElementById("driverSwitch");
  const driverLabel = document.getElementById("driverSwitchLabel");
  if (driverSwitch && driverLabel) {
    driverSwitch.addEventListener("change", () => {
      driverLabel.textContent = driverSwitch.checked
        ? "Dengan Driver (+Rp 150.000/hari)"
        : "Lepas Kunci";
      if (typeof window.updateSewaTotal === "function") {
        window.updateSewaTotal();
      }
    });
  }

  /* 8. SECONDARY ACTION: KONFETI MINI */
  window.masbyLaunchConfetti = function (originEl) {
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const colors = ["#f97316", "#0f766e", "#eab308", "#3b82f6", "#ef4444"];

    for (let i = 0; i < 14; i++) {
      const dot = document.createElement("span");
      dot.className = "masby-confetti";
      dot.style.backgroundColor = colors[i % colors.length];
      dot.style.left = `${rect.left + rect.width / 2}px`;
      dot.style.top = `${rect.top + rect.height / 2}px`;
      const angle = (Math.PI * 2 * i) / 14;
      const dist = 36 + Math.random() * 44;
      dot.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      dot.style.setProperty("--ty", `${Math.sin(angle) * dist - 16}px`);
      dot.style.setProperty("--rot", `${Math.round(Math.random() * 360)}deg`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 750);
    }
  };

  /* 9. STAGING MODAL */
  const modalBackdrop = document.getElementById("stagingModal");
  const modalClose = document.getElementById("closeModalBtn");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");

  document.querySelectorAll("[data-open-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!modalBackdrop) return;
      modalTitle.textContent = btn.dataset.title || "Detail Armada";
      modalDesc.textContent = btn.dataset.desc || "";
      modalBackdrop.classList.add("is-open");
    });
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop || e.target === modalClose) {
        modalBackdrop.classList.remove("is-open");
      }
    });
  }

  /* 10. PULL-TO-REFRESH DENGAN IKON BERPUTAR */
  const ptr = document.createElement("div");
  ptr.className = "masby-ptr-indicator";
  ptr.innerHTML = `<span class="masby-ptr-icon">↻</span><span>Memperbarui ketersediaan...</span>`;
  document.body.appendChild(ptr);

  let touchStartY = 0;
  window.addEventListener("touchstart", (e) => {
    if (window.scrollY === 0) touchStartY = e.touches[0].clientY;
  }, { passive: true });
  window.addEventListener("touchmove", (e) => {
    if (window.scrollY === 0 && touchStartY > 0 && e.touches[0].clientY - touchStartY > 75) {
      ptr.classList.add("is-visible");
    }
  }, { passive: true });
  window.addEventListener("touchend", () => {
    if (ptr.classList.contains("is-visible")) {
      setTimeout(() => ptr.classList.remove("is-visible"), 900);
    }
    touchStartY = 0;
  });

  /* 11. LOADING: SKELETON SHIMMER */
  const katalogGrid = document.getElementById("katalogGrid");
  if (katalogGrid) {
    const cards = katalogGrid.querySelectorAll(".card");
    cards.forEach((c) => c.classList.add("masby-skeleton"));
    setTimeout(() => {
      cards.forEach((c) => c.classList.remove("masby-skeleton"));
    }, 1100);
  }

  /* 12. FORM SEWA: FOTO DINAMIS, SHAKE ERROR, SPINNER, PROGRESS BAR, & CENTANG */
  const sewaForm = document.getElementById("sewaForm");
  if (sewaForm) {
    const params = new URLSearchParams(window.location.search);
    const mobilParam = params.get("mobil") || "Toyota Avanza";
    const hargaParam = parseInt(params.get("harga") || "350000", 10);
    const fotoParam = params.get("foto");

    const summaryCar = document.getElementById("summaryCar");
    const summaryPrice = document.getElementById("summaryPrice");
    const summaryImg = document.getElementById("summaryImg");
    const durasiInput = document.getElementById("durasiHari");

    if (summaryCar) summaryCar.textContent = mobilParam;
    if (summaryImg && fotoParam) {
      summaryImg.src = fotoParam;
      summaryImg.alt = mobilParam;
    }

    window.updateSewaTotal = function () {
      const hari = Math.max(1, parseInt(durasiInput?.value || "1", 10));
      const driverFee = driverSwitch?.checked ? 150000 * hari : 0;
      const total = hargaParam * hari + driverFee;
      if (summaryPrice) {
        summaryPrice.textContent = "Rp " + total.toLocaleString("id-ID");
      }
    };
    window.updateSewaTotal();
    if (durasiInput) durasiInput.addEventListener("input", window.updateSewaTotal);

    const uploadInput = document.getElementById("dokumenSim");
    const progressWrap = document.getElementById("uploadProgressWrap");
    const progressFill = document.getElementById("uploadProgressFill");
    const progressPct = document.getElementById("uploadProgressPct");
    const progressEta = document.getElementById("uploadProgressEta");
    const uploadErr = document.getElementById("uploadErrorBox");

    if (uploadInput && progressWrap) {
      uploadInput.addEventListener("change", () => {
        const file = uploadInput.files[0];
        if (!file) return;
        uploadErr.hidden = true;

        if (file.size > 5 * 1024 * 1024) {
          uploadErr.hidden = false;
          uploadErr.textContent =
            "Ukuran file melebihi 5 MB. Solusi: kompres foto SIM/KTP Anda di bawah 5 MB lalu unggah kembali.";
          uploadInput.value = "";
          return;
        }

        progressWrap.hidden = false;
        let pct = 0;
        const timer = setInterval(() => {
          pct += 10;
          progressFill.style.width = `${pct}%`;
          progressPct.textContent = `${pct}%`;
          const sisa = Math.max(0, Math.round((100 - pct) / 10));
          progressEta.textContent = pct < 100 ? `Estimasi ${sisa} detik` : "Selesai";
          if (pct >= 100) clearInterval(timer);
        }, 250);
      });
    }

    sewaForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const requiredFields = sewaForm.querySelectorAll("[required]");
      const errBox = document.getElementById("formErrorBox");
      let valid = true;

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          valid = false;
          field.classList.remove("is-error-shake");
          void field.offsetWidth;
          field.classList.add("is-error-shake");
        } else {
          field.classList.remove("is-error-shake");
        }
      });

      if (!valid) {
        if (errBox) {
          errBox.hidden = false;
          errBox.textContent =
            "Mohon lengkapi semua kolom wajib yang ditandai merah sebelum mengirim pesanan.";
        }
        return;
      }

      if (errBox) errBox.hidden = true;
      const submitBtn = document.getElementById("submitSewaBtn");
      const oriText = submitBtn.innerHTML;
      submitBtn.innerHTML = `<span class="masby-spinner"></span> Memproses pesanan...`;

      setTimeout(() => {
        submitBtn.classList.add("is-sent-success");
        submitBtn.innerHTML = "✓ Pesanan Terkirim";
        window.masbyLaunchConfetti(submitBtn);
        setTimeout(() => {
          submitBtn.classList.remove("is-sent-success");
          submitBtn.innerHTML = oriText;
        }, 3000);
      }, 650);
    });
  }
});