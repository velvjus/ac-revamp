/**
 * Auto-City Corporate Subpages Interaction Engine
 * Lightweight vanilla JS for About Us, CSR, and Achievements & Endorsements
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Hardware-Accelerated Scroll Reveal
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-reveal-delay');
          if (delay) {
            entry.target.style.transitionDelay = `${delay}ms`;
          }
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 2. Interactive Heritage Timeline (About Us)
  const timelineTabs = document.querySelectorAll('[data-timeline-tab]');
  const milestoneCards = document.querySelectorAll('[data-milestone-era]');
  if (timelineTabs.length > 0 && milestoneCards.length > 0) {
    const setActiveEra = (era) => {
      timelineTabs.forEach((tab) => {
        const isMatch = tab.getAttribute('data-timeline-tab') === era;
        tab.classList.toggle('active', isMatch);
        tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
      milestoneCards.forEach((card) => {
        const isMatch = card.getAttribute('data-milestone-era') === era;
        card.classList.toggle('active', isMatch);
      });
    };

    timelineTabs.forEach((tab) => {
      tab.addEventListener('click', () => setActiveEra(tab.getAttribute('data-timeline-tab')));
    });

    milestoneCards.forEach((card) => {
      card.addEventListener('click', () => setActiveEra(card.getAttribute('data-milestone-era')));
    });
  }

  // 3. Filterable Grids (CSR Archive & Achievements)
  const filterGroups = document.querySelectorAll('[data-filter-group]');
  filterGroups.forEach((group) => {
    const targetSelector = group.getAttribute('data-filter-target');
    const items = document.querySelectorAll(targetSelector);
    const buttons = group.querySelectorAll('[data-filter-value]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-filter-value');
        buttons.forEach((b) => b.classList.toggle('active', b === btn));

        items.forEach((item) => {
          const cat = item.getAttribute('data-category') || '';
          const match = val === 'all' || cat.split(' ').includes(val);
          item.style.display = match ? '' : 'none';
        });
      });
    });
  });

  // 4. Lightweight Modal Controller (CSR Partner / Volunteer & Certificate Lightbox)
  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.getAttribute('data-open-modal');
      const modalEl = document.getElementById(modalId);
      if (!modalEl) return;

      // Optional pre-fill for CSR program interest
      const programName = trigger.getAttribute('data-program-name');
      const programInput = modalEl.querySelector('#csrProgramField');
      if (programInput && programName) {
        programInput.value = programName;
      }

      // Optional pre-fill for Certificate Lightbox
      const certTitle = trigger.getAttribute('data-cert-title');
      const certIssuer = trigger.getAttribute('data-cert-issuer');
      const certYear = trigger.getAttribute('data-cert-year');
      const certNote = trigger.getAttribute('data-cert-note');
      const certBadge = trigger.getAttribute('data-cert-badge');

      if (certTitle) {
        const titleEl = modalEl.querySelector('#lightboxCertTitle');
        const issuerEl = modalEl.querySelector('#lightboxCertIssuer');
        const yearEl = modalEl.querySelector('#lightboxCertYear');
        const noteEl = modalEl.querySelector('#lightboxCertNote');
        const imgEl = modalEl.querySelector('#lightboxCertBadge');
        if (titleEl) titleEl.textContent = certTitle;
        if (issuerEl) issuerEl.textContent = certIssuer || '';
        if (yearEl) yearEl.textContent = certYear || '';
        if (noteEl) noteEl.textContent = certNote || '';
        if (imgEl && certBadge) {
          imgEl.src = certBadge;
          imgEl.alt = certIssuer || certTitle;
        }
      }

      openModal(modalEl);
    });
  });

  document.querySelectorAll('.corp-modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
    backdrop.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(backdrop));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.corp-modal-backdrop.open').forEach((m) => closeModal(m));
    }
  });

  // 5. Prototype CSR Form Feedback
  const csrForm = document.getElementById('csrInquiryForm');
  if (csrForm) {
    csrForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const statusBox = document.getElementById('csrFormStatus');
      if (statusBox) {
        statusBox.style.display = 'block';
      }
      csrForm.reset();
    });
  }
});
