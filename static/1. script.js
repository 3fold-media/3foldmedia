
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

    const select = form.querySelector(
      'select[name="service"]'
    );

    if (!select) return;

    const match = Array.from(select.options).find(
      (option) => option.value === service
    );

    if (!match) return;

    select.value = service;

    const notice = $('#selectionNotice');

    if (notice) {

      notice.textContent =
        'You selected: ' +
        match.textContent.trim() +
        '. Tell us about your requirements to request a custom quotation.';

      notice.hidden = false;

      select.addEventListener('change', () => {

        const selected = select.selectedOptions[0];

        if (!select.value || !selected) {

          notice.hidden = true;

          return;

        }

        notice.textContent =
          'You selected: ' +
          selected.textContent.trim() +
          '. Tell us about your requirements to request a custom quotation.';

        notice.hidden = false;

      });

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

      const name = read(fd, 'name');
      const email = read(fd, 'email');
      const phone = read(fd, 'phone');
      const company = read(fd, 'company');
      const website = read(fd, 'website');
      const service = read(fd, 'service');
      const budget = read(fd, 'budget');
      const timeline = read(fd, 'timeline');
      const details = read(fd, 'message');


      /* Required field validation */

      if (!name || !email || !service || !details) {

        setStatus(
          'Please complete all required fields.',
          'error'
        );

        return;

      }


      /* Validate optional website */

      if (website) {

        try {

          const parsed = new URL(website);

          if (
            !['http:', 'https:'].includes(parsed.protocol) ||
            !parsed.hostname ||
            parsed.username ||
            parsed.password
          ) {

            throw new Error('Invalid website');

          }

        } catch {

          setStatus(
            'Please enter a valid website beginning with https:// or http://.',
            'error'
          );

          return;

        }

      }


      /* Format quotation for existing CRM */

      const quotation = [

        'QUOTATION REQUEST',

        '------------------------------',

        `Company: ${company || 'Not provided'}`,

        `Website: ${website || 'Not provided'}`,

        `Service: ${service}`,

        `Budget: ${budget || 'Not specified'}`,

        `Timeline: ${timeline || 'Not specified'}`,

        '',

        'PROJECT REQUIREMENTS',

        '------------------------------',

        details

      ];

      const message = quotation.join('\n');


      /* Respect existing backend limits */

      if (
        name.length > 150 ||
        email.length > 254 ||
        phone.length > 50 ||
        service.length > 150 ||
        message.length > 5000
      ) {

        setStatus(
          'Some information is too long. Please shorten your input.',
          'error'
        );

        return;

      }


      /* Build API payload */

      const payload = {

        name,
        email,
        service,
        message

      };

      if (phone) {
        payload.phone = phone;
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

            'Your quotation request has been received. Our team will contact you shortly.',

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
