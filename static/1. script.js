
/* =========================================================
   3FoldMedia — Public Website JavaScript
   Version 3.0
   Vanilla JavaScript — No dependencies
   ========================================================= */

(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  const $$ = (sel, ctx = document) =>
    Array.from(ctx.querySelectorAll(sel));


  /* =========================================================
     1. STICKY HEADER
     ========================================================= */

  function initHeader() {

    const header = $('#siteHeader');

    if (!header) return;

    const onScroll = () => {
      header.classList.toggle(
        'is-scrolled',
        window.scrollY > 12
      );
    };

    onScroll();

    window.addEventListener('scroll', onScroll, {
      passive: true
    });

  }


  /* =========================================================
     2. MOBILE NAVIGATION
     ========================================================= */

  function initMobileNav() {

    const toggle = $('#navToggle');
    const nav = $('#primaryNav');

    if (!toggle || !nav) return;

    const setOpen = (open) => {

      toggle.setAttribute(
        'aria-expanded',
        String(open)
      );

      toggle.setAttribute(
        'aria-label',
        open ? 'Close menu' : 'Open menu'
      );

      nav.classList.toggle('is-open', open);

      document.body.classList.toggle(
        'nav-open',
        open
      );

    };

    toggle.addEventListener('click', () => {

      const isOpen =
        toggle.getAttribute('aria-expanded') === 'true';

      setOpen(!isOpen);

    });

    nav.addEventListener('click', (event) => {

      if (!(event.target instanceof Element)) return;

      const link = event.target.closest('a');

      if (link) setOpen(false);

    });

    document.addEventListener('keydown', (event) => {

      if (
        event.key === 'Escape' &&
        toggle.getAttribute('aria-expanded') === 'true'
      ) {

        setOpen(false);
        toggle.focus();

      }

    });

    const mq = window.matchMedia('(min-width: 901px)');

    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };

    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
    } else {
      mq.addListener(onChange);
    }

  }


  /* =========================================================
     3. SMOOTH SCROLL
     ========================================================= */

  function initSmoothScroll() {

    $$('a[href^="#"]').forEach((link) => {

      link.addEventListener('click', (event) => {

        const hash = link.getAttribute('href');

        if (!hash || hash === '#') return;

        let id;

        try {
          id = decodeURIComponent(hash.slice(1));
        } catch {
          return;
        }

        const target = document.getElementById(id);

        if (!target) return;

        event.preventDefault();

        const header = $('#siteHeader');

        const offset = header
          ? header.offsetHeight + 16
          : 0;

        const top =
          target.getBoundingClientRect().top +
          window.scrollY -
          offset;

        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;

        window.scrollTo({
          top,
          behavior: reducedMotion ? 'instant' : 'smooth'
        });

        if (history.replaceState) {
          history.replaceState(null, '', hash);
        }

      });

    });

  }


  /* =========================================================
     4. SCROLL REVEAL
     ========================================================= */

  function initReveal() {

    const items = $$('.reveal');

    if (!items.length) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (
      reducedMotion ||
      !('IntersectionObserver' in window)
    ) {

      items.forEach((element) => {
        element.classList.add('is-visible');
      });

      return;

    }

    const viewportH =
      window.innerHeight ||
      document.documentElement.clientHeight;

    const observer = new IntersectionObserver(

      (entries, obs) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) return;

          entry.target.classList.add('is-visible');

          obs.unobserve(entry.target);

        });

      },

      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px'
      }

    );

    const parentIndexes = new WeakMap();

    items.forEach((element) => {

      const rect = element.getBoundingClientRect();

      if (rect.top < viewportH * 0.92) {

        element.classList.add('is-visible');

        return;

      }

      const parent = element.parentElement;

      const index = parent
        ? parentIndexes.get(parent) || 0
        : 0;

      if (parent) {
        parentIndexes.set(parent, index + 1);
      }

      element.style.setProperty(
        '--reveal-delay',
        `${Math.min(index, 5) * 60}ms`
      );

      element.classList.add('is-armed');

      observer.observe(element);

    });

  }


  /* =========================================================
     5. CONTACT SERVICE PRESELECTION
     ========================================================= */

  function initContactPrefill() {

    const form = $('#contactForm');

    if (!form) return;

    const params = new URLSearchParams(
      window.location.search
    );

    const service = params.get('service');

    if (!service) return;

    const field = form.querySelector('input[name="service"]');

    if (!field || service.length > 150) return;

    field.value = service;

    const notice = $('#selectionNotice');

    if (notice) {

      notice.textContent = 'You are asking about: ' + service + '.';

      notice.hidden = false;

    }

  }


  /* =========================================================
     6. QUOTATION REQUEST FORM
     ========================================================= */

  function initForm() {

    const form = $('#contactForm');
    const status = $('#formStatus');

    if (!form || !status) return;

    const button = form.querySelector('.form__submit');

    const originalButtonHTML = button
      ? button.innerHTML
      : '';

    const ENDPOINT = '/api/enquiries';

    let isSubmitting = false;


    /* Form status */

    const setStatus = (message, kind) => {

      status.className =
        'form__status' +
        (kind ? ' is-' + kind : '');

      status.textContent = message || '';

    };


    /* Loading state */

    const setLoading = (loading) => {

      if (!button) return;

      button.disabled = loading;

      button.setAttribute(
        'aria-busy',
        String(loading)
      );

      button.innerHTML = loading

        ? '<span class="btn__spinner" aria-hidden="true"></span> Sending…'

        : originalButtonHTML;

    };


    /* Read and normalize form values */

    const read = (fd, key) => {

      const value = fd.get(key);

      return value == null
        ? ''
        : String(value).trim();

    };


    /* Submit quotation */

    form.addEventListener('submit', async (event) => {

      event.preventDefault();

      if (isSubmitting) return;

      setStatus('', null);


      /* Browser validation */

      if (!form.checkValidity()) {

        form.reportValidity();

        return;

      }


      /* Collect quotation details */

      const fd = new FormData(form);

      const payload = {
        name: read(fd, 'name'),
        phone: read(fd, 'phone'),
        service: read(fd, 'service') || 'General enquiry',
        message: [read(fd, 'picks'), read(fd, 'message')]
          .filter(Boolean)
          .join('\n')
      };

      if (!payload.message) {

        setStatus('Please tap what you need, or write a few words.', 'error');

        return;

      }

      if (!payload.name || !payload.phone) {

        setStatus('Please add your name and WhatsApp number.', 'error');

        return;

      }


      /* Begin submission */

      isSubmitting = true;

      setLoading(true);


      try {

        const response = await fetch(ENDPOINT, {

          method: 'POST',

          headers: {

            'Content-Type': 'application/json',

            'Accept': 'application/json'

          },

          body: JSON.stringify(payload)

        });


        /* Read server response */

        let result = null;

        try {

          result = await response.json();

        } catch {

          // Server returned a non-JSON response.

        }


        /* Successful submission */

        if (response.ok) {

          form.reset();

          const notice = $('#selectionNotice');

          if (notice) {
            notice.hidden = true;
          }

          setStatus(

            'Thank you! We got your message and will reply on WhatsApp soon.',

            'success'

          );

        }


        /* Server error */

        else {

          setStatus(

            (result && result.message) ||

            `Unable to submit your request (HTTP ${response.status}). Please try again.`,

            'error'

          );

        }

      } catch (error) {

        console.error(
          'Quotation submission failed:',
          error
        );

        setStatus(

          'Network error. Please check your connection and try again.',

          'error'

        );

      } finally {

        isSubmitting = false;

        setLoading(false);

      }

    });

  }


  /* =========================================================
     7. AUTOMATIC FOOTER YEAR
     ========================================================= */

  function initYear() {

    const year = $('#year');

    if (year) {

      year.textContent =
        String(new Date().getFullYear());

    }

  }


  /* =========================================================
     8. WEBSITE INITIALIZATION
     ========================================================= */

  function initWebsite() {

    initHeader();

    initMobileNav();

    initSmoothScroll();

    initReveal();

    initContactPrefill();

    initForm();

    initYear();

  }

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      initWebsite
    );

  } else {

    initWebsite();

  }

})();
