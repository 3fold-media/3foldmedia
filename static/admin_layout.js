
/* =========================================================
   3FoldMedia — Shared Admin Workspace
   Sidebar and responsive navigation
   ========================================================= */

(function () {
  'use strict';

  function initAdminLayout() {
    const sidebar = document.getElementById('sidebar');
    const toggle = document.getElementById('sidebarToggle');
    const backdrop = document.getElementById('sidebarBackdrop');

    if (!sidebar || !toggle || !backdrop) return;

    const desktop = window.matchMedia('(min-width: 900px)');

    function syncToggle() {
      const expanded = desktop.matches
        ? !document.body.classList.contains('sidebar-collapsed')
        : document.body.classList.contains('sidebar-open');

      toggle.setAttribute('aria-expanded', String(expanded));
    }

    function closeMobileSidebar() {
      document.body.classList.remove('sidebar-open');
      syncToggle();
    }

    toggle.addEventListener('click', () => {
      if (desktop.matches) {
        document.body.classList.toggle('sidebar-collapsed');
      } else {
        document.body.classList.toggle('sidebar-open');
      }

      syncToggle();
    });

    backdrop.addEventListener('click', () => {
      closeMobileSidebar();
      toggle.focus();
    });

    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        document.body.classList.contains('sidebar-open')
      ) {
        closeMobileSidebar();
        toggle.focus();
      }
    });

    sidebar.querySelectorAll('nav a').forEach((link) => {
      link.addEventListener('click', () => {
        if (!desktop.matches) {
          closeMobileSidebar();
        }
      });
    });

    function resetLayout() {
      document.body.classList.remove(
        'sidebar-open',
        'sidebar-collapsed'
      );

      syncToggle();
    }

    if (desktop.addEventListener) {
      desktop.addEventListener('change', resetLayout);
    } else {
      desktop.addListener(resetLayout);
    }

    syncToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initAdminLayout
    );
  } else {
    initAdminLayout();
  }

})();
