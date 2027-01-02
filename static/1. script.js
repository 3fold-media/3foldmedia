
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


    /* The country code sits in its own box: +971, unless the visitor changes it */

    const codeBox = $('#phoneCode');

    const readCode = () => codeBox.value.replace(/\D/g, '').replace(/^0+/, '');

    const showCode = () => {

      const code = readCode() || '971';

      codeBox.value = '+' + code;
      form.elements.phone.placeholder = code === '971' ? '50 000 0000' : 'Your number';

    };

    codeBox.addEventListener('focus', () => codeBox.select());
    codeBox.addEventListener('blur', showCode);
    form.addEventListener('reset', () => setTimeout(showCode));

    const fullNumber = (text) => {

      const whole = /^\s*(\+|00)/.test(text);       // typed with its own country code
      const code = readCode() || '971';
      let digits = text.replace(/\D/g, '').replace(/^0+/, '');

      if (!whole && !(code === '971' && /^971\d{8,9}$/.test(digits))) digits = code + digits;

      if (digits.startsWith('971')) {

        digits = '971' + digits.slice(3).replace(/^0+/, '');

        if (!/^971(5\d{8}|[2-9]\d{7})$/.test(digits)) return '';

      }

      return digits.length >= 8 && digits.length <= 15 ? '+' + digits : '';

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


      payload.phone = fullNumber(payload.phone);

      if (!payload.phone) {

        setStatus(codeBox.value === '+971' ? 'Please check your number, for example 50 000 0000.' : 'Please check your country code and number.', 'error');

        form.elements.phone.focus();

        return;

      }


      /* Open our WhatsApp with the whole request written out. It has to
         happen right at the click, or the browser blocks the new window. */

      const chat = 'https://wa.me/971524437976?text=' + encodeURIComponent(
        `Hi 3FoldMedia, I'm ${payload.name}.\n${payload.message}\nMy number: ${payload.phone}`
      );

      const opened = window.open(chat, '_blank');

      if (opened) opened.opener = null;

      const finish = (words, kind) => {

        setStatus(words + ' ', kind);

        const link = document.createElement('a');

        link.href = chat;
        link.target = '_blank';
        link.rel = 'noopener';
        link.className = 'form__chat';
        link.textContent = 'Open WhatsApp';

        status.append(link);

        if (!opened) location.href = chat;      // new windows are not allowed here

      };


      /* Begin submission */

      isSubmitting = true;

      setLoading(true);


      try {

        const response = await fetch(ENDPOINT, {

          method: 'POST',

          keepalive: true,       // still arrives when WhatsApp covers the page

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

          finish('Last step: press send in WhatsApp. Did it not open?', 'success');

        }


        /* Server error */

        else {

          if (response.status === 400 && result && result.message) setStatus(result.message, 'error');

          else finish('Press send in WhatsApp and we have it. Did it not open?', 'success');

        }

      } catch (error) {

        console.error(
          'Quotation submission failed:',
          error
        );

        finish('Press send in WhatsApp and we have it. Did it not open?', 'success');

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
