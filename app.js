/* =========================================================
   DONSON MARKETING TECHNOLOGY GROUP LIMITED (https://youreservation.online/)
   Independent Travel Agency — Flights, Train Tickets & Car Rentals
   ========================================================= */

(() => {
  'use strict';

  // ---------------------------------------------------------
  // 1. Generic Multi-Service Travel Catalog
  // ---------------------------------------------------------
  const CATALOG = [
    {
      id: 'flt-01',
      type: 'flight',
      typeLabel: 'Airline Booking',
      provider: 'Flight Booking • Independent Agency',
      title: 'New York (JFK) ↔ London (LHR)',
      meta: 'Nonstop & 1-Stop Options • Economy / Business Cabins',
      tags: ['Carrier Fare Itemized', '24/7 Desk Support', 'e-Ticket by Email'],
      basePrice: 465,
      serviceFee: 25,
      tierKey: 'flight',
      image: 'assets/images/hero-flight.jpg',
      fallback: 'assets/images/service-flight.svg'
    },
    {
      id: 'trn-01',
      type: 'train',
      typeLabel: 'Train Booking',
      provider: 'Train Ticket Booking • Independent Agency',
      title: 'New York (NYP) ↔ Washington, D.C. (WAS)',
      meta: 'Reserved Coach & Business Seats • Frequent Daily Runs',
      tags: ['2 Carry-Ons Allowed', 'Value / Flex Fares', 'Fee Disclosed First'],
      basePrice: 58,
      serviceFee: 20,
      tierKey: 'train',
      image: 'assets/images/hero-rail.jpg',
      fallback: 'assets/images/rail-corridor.svg'
    },
    {
      id: 'car-01',
      type: 'car',
      typeLabel: 'Car Rental',
      provider: 'Car Rental Booking • Independent Agency',
      title: 'Executive Electric Sedan',
      meta: 'Airport & Downtown Station Pickup • Unlimited Mileage',
      tags: ['Terminal Curbside', 'Transparent Insurance', 'Clear Daily Rate'],
      basePrice: 79,
      serviceFee: 18,
      tierKey: 'car',
      image: 'assets/images/service-car.jpg',
      fallback: 'assets/images/service-car.svg'
    },
    {
      id: 'flt-02',
      type: 'flight',
      typeLabel: 'Airline Booking',
      provider: 'Flight Booking • Independent Agency',
      title: 'Chicago (ORD) ↔ Miami (MIA)',
      meta: 'Domestic Direct Flights • Main Cabin & Premium Options',
      tags: ['Clear Baggage Rules', 'Itemized Taxes', 'No Hidden Fees'],
      basePrice: 178,
      serviceFee: 22,
      tierKey: 'flight',
      image: 'assets/images/hero-flight.jpg',
      fallback: 'assets/images/service-flight.svg'
    },
    {
      id: 'trn-02',
      type: 'train',
      typeLabel: 'Train Booking',
      provider: 'Train Ticket Booking • Independent Agency',
      title: 'Boston (BOS) ↔ New York (NYP)',
      meta: 'Quiet Business Coach • Power Outlets & Wi-Fi Equipped',
      tags: ['Downtown Terminals', 'No Airport TSA', 'Itemized Receipt'],
      basePrice: 118,
      serviceFee: 20,
      tierKey: 'train',
      image: 'assets/images/rail-cabin.jpg',
      fallback: 'assets/images/rail-cabin.svg'
    },
    {
      id: 'car-02',
      type: 'car',
      typeLabel: 'Car Rental',
      provider: 'Car Rental Booking • Independent Agency',
      title: 'Mid-Size All-Wheel Touring SUV',
      meta: 'Airport & Rail Terminal Drop-Off • 5–7 Passenger Options',
      tags: ['Spacious Luggage', 'Flexible Dates', 'Upfront Fee Clarity'],
      basePrice: 92,
      serviceFee: 18,
      tierKey: 'car',
      image: 'assets/images/service-car.jpg',
      fallback: 'assets/images/service-car.svg'
    },
    {
      id: 'flt-03',
      type: 'flight',
      typeLabel: 'Airline Booking',
      provider: 'Flight Booking • Independent Agency',
      title: 'Los Angeles (LAX) ↔ Tokyo (HND)',
      meta: 'Long-Haul International Routing • Economy & Lie-Flat Business',
      tags: ['Multi-Carrier Options', 'Rules Shown Upfront', 'Live Phone Help'],
      basePrice: 640,
      serviceFee: 30,
      tierKey: 'flight',
      image: 'assets/images/hero-flight.jpg',
      fallback: 'assets/images/service-flight.svg'
    },
    {
      id: 'trn-03',
      type: 'train',
      typeLabel: 'Train Booking',
      provider: 'Train Ticket Booking • Independent Agency',
      title: 'Los Angeles (LAX) ↔ San Diego (SAN)',
      meta: 'Coastal Reserved Rail Coach • Daily Scenic Departures',
      tags: ['Ocean View Line', 'Reserved Seating', 'Instant Email PNR'],
      basePrice: 44,
      serviceFee: 20,
      tierKey: 'train',
      image: 'assets/images/rail-station.jpg',
      fallback: 'assets/images/rail-station.svg'
    },
    {
      id: 'car-03',
      type: 'car',
      typeLabel: 'Car Rental',
      provider: 'Car Rental Booking • Independent Agency',
      title: 'Full-Size Comfort Sedan',
      meta: 'Express Counter & Keyless Pickup • Unlimited Local Mileage',
      tags: ['24/7 Support Line', 'Clear Tax Breakdown', 'Zero Surprises'],
      basePrice: 68,
      serviceFee: 18,
      tierKey: 'car',
      image: 'assets/images/service-car.jpg',
      fallback: 'assets/images/service-car.svg'
    }
  ];

  const SCROLLY_CONTENT = [
    {
      tag: '01 • AIRLINE BOOKINGS',
      metric: 'INDEPENDENT FLIGHT DESK',
      title: 'Domestic & International Flight Reservations',
      sub: 'Compare routes and cabin classes via authorized air suppliers with full fare & agency fee disclosure before payment.'
    },
    {
      tag: '02 • TRAIN TICKET BOOKING',
      metric: 'CITY-TO-CITY & SCENIC RAIL',
      title: 'Independent Passenger Rail & Coach Reservations',
      sub: 'Reserved coach, quiet business, and sleeper itineraries arranged through third-party rail partners—not carrier direct.'
    },
    {
      tag: '03 • CAR RENTALS',
      metric: 'AIRPORT & TERMINAL PICKUPS',
      title: 'Sedans, EVs & Touring SUVs Worldwide',
      sub: 'Coordinated vehicle rentals with upfront daily supplier rates, local tax transparency, and disclosed agency fees.'
    }
  ];

  const SERVICE_TIERS = {
    flight: { label: 'Airline Ticket', base: 220, fee: 25, flexExtra: 45 },
    train: { label: 'Train Ticket', base: 68, fee: 20, flexExtra: 22 },
    car: { label: 'Car Rental (per day)', base: 74, fee: 18, flexExtra: 16 },
    combo: { label: 'Multi-Modal Travel Package', base: 295, fee: 30, flexExtra: 50 }
  };

  // ---------------------------------------------------------
  // 2. State
  // ---------------------------------------------------------
  const state = {
    filter: 'all',
    sort: 'featured',
    activeScrollyStep: 0,
    calc: {
      tier: 'flight',
      legs: 1,
      pax: 1,
      flex: 'standard'
    }
  };

  // ---------------------------------------------------------
  // 3. DOM References
  // ---------------------------------------------------------
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  const heroBgImg = document.getElementById('heroBgImg');
  const heroFloatCard1 = document.getElementById('heroFloatCard1');
  const heroFloatCard2 = document.getElementById('heroFloatCard2');
  const parallaxEls = document.querySelectorAll('[data-parallax]');

  const kineticSection = document.getElementById('kineticGallery');
  const kineticTrackTop = document.getElementById('kineticTrackTop');
  const kineticTrackBottom = document.getElementById('kineticTrackBottom');

  const scrollySteps = document.querySelectorAll('.scrolly-step');
  const scrollyImages = document.querySelectorAll('[data-stage-img]');
  const scrollyDots = document.querySelectorAll('[data-dot]');
  const scrollyHudTag = document.getElementById('scrollyHudTag');
  const scrollyHudMetric = document.getElementById('scrollyHudMetric');
  const scrollyHudTitle = document.getElementById('scrollyHudTitle');
  const scrollyHudSub = document.getElementById('scrollyHudSub');

  const destParallaxImgs = document.querySelectorAll('.parallax-inner-img');
  const resultsGrid = document.getElementById('resultsGrid');
  const resultsHeading = document.getElementById('resultsHeading');
  const filterPills = document.querySelectorAll('.filter-pill');
  const sortSelect = document.getElementById('sortResults');

  // ---------------------------------------------------------
  // 4. Mobile Navigation Toggle
  // ---------------------------------------------------------
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hasAttribute('hidden');
      if (isHidden) {
        mobileNav.removeAttribute('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileNav.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------------------------------------------------------
  // 5. Smooth Scroll-Driven Motion Loop
  // ---------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentScroll = window.scrollY;
  let targetScroll = window.scrollY;
  let rafId = null;

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function updateScrollEffects() {
    currentScroll += (targetScroll - currentScroll) * 0.14;
    if (Math.abs(targetScroll - currentScroll) < 0.25) {
      currentScroll = targetScroll;
    }

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? clamp((window.scrollY / docHeight) * 100, 0, 100) : 0;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress.toFixed(2)}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 48);
    }

    if (!prefersReducedMotion) {
      if (heroBgImg && currentScroll < window.innerHeight * 1.4) {
        const yOffset = currentScroll * 0.2;
        const scale = 1.06 + clamp(currentScroll / 3200, 0, 0.12);
        heroBgImg.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      }

      if (heroFloatCard1) {
        const shift = clamp(currentScroll * 0.14, 0, 100);
        heroFloatCard1.style.transform = `translate3d(${shift.toFixed(1)}px, ${(-shift * 0.3).toFixed(1)}px, 0)`;
      }
      if (heroFloatCard2) {
        const shift = clamp(currentScroll * 0.18, 0, 120);
        heroFloatCard2.style.transform = `translate3d(${(-shift * 0.55).toFixed(1)}px, ${(shift * 0.22).toFixed(1)}px, 0)`;
      }

      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0');
        const y = clamp(currentScroll * speed, -60, 60);
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });

      if (kineticSection && kineticTrackTop && kineticTrackBottom) {
        const rect = kineticSection.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > -120 && rect.top < vh + 120) {
          const sectionProgress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
          const maxShift = 320;
          const xTop = -sectionProgress * maxShift;
          const xBottom = -200 + sectionProgress * maxShift * 0.85;
          kineticTrackTop.style.transform = `translate3d(${xTop.toFixed(1)}px, 0, 0)`;
          kineticTrackBottom.style.transform = `translate3d(${xBottom.toFixed(1)}px, 0, 0)`;
        }
      }

      destParallaxImgs.forEach((img) => {
        const card = img.closest('.dest-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > 0 && rect.top < vh) {
          const norm = (rect.top + rect.height * 0.5) / vh - 0.5;
          const offset = clamp(norm * -30, -24, 24);
          img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.12)`;
        }
      });
    }

    if (Math.abs(targetScroll - currentScroll) >= 0.25) {
      rafId = requestAnimationFrame(updateScrollEffects);
    } else {
      rafId = null;
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      targetScroll = window.scrollY;
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollEffects);
      }
      updateActiveScrollyStep();
    },
    { passive: true }
  );

  // ---------------------------------------------------------
  // 6. Sticky Scrollytelling Step Synchronization
  // ---------------------------------------------------------
  function setScrollyStep(index) {
    if (state.activeScrollyStep === index) return;
    state.activeScrollyStep = index;

    scrollySteps.forEach((step, idx) => {
      step.classList.toggle('is-active', idx === index);
    });
    scrollyImages.forEach((img, idx) => {
      img.classList.toggle('is-visible', idx === index);
    });
    scrollyDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });

    const meta = SCROLLY_CONTENT[index];
    if (meta) {
      if (scrollyHudTag) scrollyHudTag.textContent = meta.tag;
      if (scrollyHudMetric) scrollyHudMetric.textContent = meta.metric;
      if (scrollyHudTitle) scrollyHudTitle.textContent = meta.title;
      if (scrollyHudSub) scrollyHudSub.textContent = meta.sub;
    }
  }

  function updateActiveScrollyStep() {
    if (!scrollySteps.length) return;
    const viewportMid = window.innerHeight * 0.48;
    let closestIdx = 0;
    let closestDist = Infinity;

    scrollySteps.forEach((step, idx) => {
      const rect = step.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const dist = Math.abs(center - viewportMid);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setScrollyStep(closestIdx);
  }

  // ---------------------------------------------------------
  // 7. Scroll Reveal & Counters
  // ---------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          const counter = entry.target.querySelector('[data-count-to]');
          if (counter && !counter.dataset.counted) {
            animateCounter(counter);
          }
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
  );

  function revealVisibleElements() {
    document.querySelectorAll('.reveal-on-scroll:not(.is-revealed)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60 && rect.bottom > -40) {
        el.classList.add('is-revealed');
        revealObserver.unobserve(el);
      }
    });
  }

  document.querySelectorAll('.reveal-on-scroll').forEach((el) => revealObserver.observe(el));
  window.addEventListener('scroll', revealVisibleElements, { passive: true });
  window.addEventListener('load', revealVisibleElements);

  function animateCounter(el) {
    el.dataset.counted = 'true';
    const target = parseInt(el.dataset.countTo || '0', 10);
    const suffix = el.dataset.suffix || '';
    const duration = 900;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (elapsed < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------
  // 8. Interactive Pre-Payment Fare & Service Fee Calculator
  // ---------------------------------------------------------
  const calcTierBtns = document.querySelectorAll('[data-calc-tier]');
  const calcLegsBtns = document.querySelectorAll('[data-calc-legs]');
  const calcPaxBtns = document.querySelectorAll('[data-calc-pax]');
  const calcFlexBtns = document.querySelectorAll('[data-calc-flex]');

  const outBadge = document.getElementById('calcSummaryBadge');
  const outTotal = document.getElementById('calcTotalDisplay');
  const outBase = document.getElementById('calcCarrierBase');
  const outTax = document.getElementById('calcGovTax');
  const outFee = document.getElementById('calcAgencyFee');
  const outFlexNote = document.getElementById('calcRefundRuleText');

  function updateCalculator() {
    if (!outTotal) return;
    const tier = SERVICE_TIERS[state.calc.tier] || SERVICE_TIERS.flight;
    const flexAddon = state.calc.flex === 'flexible' ? tier.flexExtra : 0;
    const supplierBase = (tier.base + flexAddon) * state.calc.legs * state.calc.pax;
    const taxes = Math.round(supplierBase * 0.09 * 100) / 100;
    const agencyFee = tier.fee * state.calc.pax;
    const grandTotal = supplierBase + taxes + agencyFee;

    const tripLabel = state.calc.legs === 2 ? 'Round-Trip / 2x' : 'One-Way / 1x';
    const paxLabel = state.calc.pax === 1 ? '1 Traveler' : `${state.calc.pax} Travelers`;

    if (outBadge) outBadge.textContent = `${tier.label.toUpperCase()} • ${tripLabel.toUpperCase()} • ${paxLabel.toUpperCase()}`;
    if (outBase) outBase.textContent = `$${supplierBase.toFixed(2)}`;
    if (outTax) outTax.textContent = `$${taxes.toFixed(2)}`;
    if (outFee) outFee.textContent = `$${agencyFee.toFixed(2)} ($${tier.fee}/pax)`;
    outTotal.textContent = `$${grandTotal.toFixed(2)}`;

    if (outFlexNote) {
      if (state.calc.flex === 'flexible') {
        outFlexNote.innerHTML =
          '<strong>Flexible / Refundable Rule Preview:</strong> Travel supplier fare is eligible for refund or change prior to departure per the applicable airline, rail, or rental supplier rules. DONSON MARKETING TECHNOLOGY GROUP LIMITED agency service fee ($' +
          agencyFee.toFixed(2) +
          ') is non-refundable once the booking is confirmed.';
      } else {
        outFlexNote.innerHTML =
          '<strong>Standard / Restricted Fare Rule Preview:</strong> Restricted supplier fares are generally non-refundable to card after ticketing; travel credits or change penalties may apply strictly per supplier fare rules. Agency service fee ($' +
          agencyFee.toFixed(2) +
          ') is non-refundable once confirmed.';
      }
    }
  }

  if (calcTierBtns.length) {
    calcTierBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        calcTierBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        state.calc.tier = btn.dataset.calcTier || 'flight';
        updateCalculator();
      });
    });
    calcLegsBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        calcLegsBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        state.calc.legs = parseInt(btn.dataset.calcLegs || '1', 10);
        updateCalculator();
      });
    });
    calcPaxBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        calcPaxBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        state.calc.pax = parseInt(btn.dataset.calcPax || '1', 10);
        updateCalculator();
      });
    });
    calcFlexBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        calcFlexBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        state.calc.flex = btn.dataset.calcFlex || 'standard';
        updateCalculator();
      });
    });
    updateCalculator();
  }

  // ---------------------------------------------------------
  // 9. Travel Services Catalog & Filtering
  // ---------------------------------------------------------
  function renderResults() {
    if (!resultsGrid) return;
    let items = [...CATALOG];

    if (state.filter !== 'all') {
      items = items.filter((item) => item.type === state.filter);
    }

    if (state.sort === 'price-asc') {
      items.sort((a, b) => a.basePrice + a.serviceFee - (b.basePrice + b.serviceFee));
    } else if (state.sort === 'price-desc') {
      items.sort((a, b) => b.basePrice + b.serviceFee - (a.basePrice + a.serviceFee));
    }

    resultsGrid.innerHTML = items
      .map((item) => {
        const totalEst = item.basePrice + item.serviceFee;
        return `
      <article class="result-card">
        <div class="result-thumb">
          <img src="${item.image}" onerror="this.onerror=null;this.src='${item.fallback}'" alt="${item.title}" loading="lazy" />
          <span class="result-type-badge">${item.typeLabel}</span>
          <span class="result-rating-badge">+$${item.serviceFee} Agency Fee</span>
        </div>
        <div class="result-body">
          <span class="result-provider">${item.provider}</span>
          <h3>${item.title}</h3>
          <p class="result-meta">${item.meta}</p>
          <div class="result-tags">
            ${item.tags.map((tag) => `<span>${tag}</span>`).join('')}
          </div>
          <div class="result-footer">
            <div class="result-price">
              <strong>Est. Total $${totalEst}</strong>
              <small>$${item.basePrice} supplier rate + $${item.serviceFee} agency fee (+taxes)</small>
            </div>
            <button type="button" class="btn btn-dark btn-sm inspect-fare-btn" data-select-tier="${item.tierKey}">
              Breakdown
            </button>
          </div>
        </div>
      </article>
    `;
      })
      .join('');

    resultsGrid.querySelectorAll('.inspect-fare-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tierKey = btn.dataset.selectTier || 'flight';
        const matchBtn = document.querySelector(`[data-calc-tier="${tierKey}"]`);
        if (matchBtn) matchBtn.click();
        document.getElementById('fareTransparencyCalculator')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function setServiceFilter(service, shouldScroll = false) {
    state.filter = service;
    filterPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === service);
    });

    if (resultsHeading) {
      resultsHeading.textContent =
        service === 'flight'
          ? 'Airline Booking Options & Upfront Fee Breakdown'
          : service === 'train'
          ? 'Train Ticket Options & Upfront Fee Breakdown'
          : service === 'car'
          ? 'Car Rental Options & Upfront Fee Breakdown'
          : 'Featured Flights, Train Tickets & Car Rentals';
    }

    renderResults();

    if (shouldScroll) {
      document.getElementById('travelCatalogSection')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      setServiceFilter(pill.dataset.filter || 'all', false);
    });
  });

  sortSelect?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderResults();
  });

  document.querySelectorAll('[data-nav-service]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      setServiceFilter(link.dataset.navService || 'all', true);
    });
  });

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setServiceFilter(btn.dataset.jump || 'all', true);
    });
  });

  // ---------------------------------------------------------
  // 10. Contact Inquiry Form (No Payment Processed)
  // ---------------------------------------------------------
  const contactForm = document.getElementById('contactInquiryForm');
  const contactStatus = document.getElementById('contactFormStatus');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('inqName');
      const emailInput = document.getElementById('inqEmail');
      const name = (nameInput?.value || 'Traveler').trim();
      const email = (emailInput?.value || '').trim();

      contactStatus.hidden = false;
      contactStatus.textContent = `Thank you, ${name}. Your travel inquiry has been logged for follow-up to ${email || 'your email'}. No payment has been charged and no ticket has been issued. For immediate assistance, please call DONSON MARKETING TECHNOLOGY GROUP LIMITED at +1 (844) 305-8101 or email support@youreservation.online.`;
      contactForm.reset();
    });
  }

  // ---------------------------------------------------------
  // 11. Initialize
  // ---------------------------------------------------------
  renderResults();
  updateScrollEffects();
  updateActiveScrollyStep();
})();
