/* =========================================================
   3FoldMedia — admin.js
   Fetches real data from /api/enquiries, renders safely
   with textContent, and supports search / filter / PATCH / DELETE.
   Auth + CSRF integrated:
     • Reads CSRF token from <meta name="csrf-token">.
     • Sends X-CSRFToken on PATCH and DELETE.
     • Redirects to /login on HTTP 401.
     • Shows a refresh prompt if the CSRF token expires.
   No hardcoded customer data. No fake statistics.
   ========================================================= */

(function () {
  'use strict';

  /* ---------- CONFIG ---------- */
  const API_BASE = '/api/enquiries';
  const LOGIN_URL = '/login';
  const STATUSES = ['New', 'Contacted', 'Negotiating', 'Converted', 'Lost'];
  const SERVICES = [
    'Web Development',
    'Social Media Management',
    'SEO',
    'Paid Advertising',
    'Video Editing & Content Creation',
    'AI Automation',
    'Branding & Graphic Design'
  ];
  const ACTIVITY_DAYS = 14;

  /* ---------- STATE ---------- */
  const state = {
    enquiries: [],
    filters: { search: '', status: '', service: '' },
    loading: false,
    modalEnquiryId: null
  };

  /* ---------- HELPERS ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  function textOr(v, fallback = '—') {
    return v == null || v === '' ? fallback : String(v);
  }

  function parseDate(value) {
    if (!value) return null;
    if (value instanceof Date) return isNaN(value) ? null : value;
    const str = String(value);
    let d = new Date(str);
    if (!isNaN(d.getTime())) return d;
    d = new Date(str.replace(' ', 'T'));
    if (!isNaN(d.getTime())) return d;
    d = new Date(str.replace(' ', 'T') + 'Z');
    if (!isNaN(d.getTime())) return d;
    return null;
  }

  function formatShortDate(value) {
    const d = parseDate(value);
    if (!d) return '—';
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function formatDayLabel(d) {
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  }

  function dayKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /* ---------- CSRF ---------- */
  function getCsrfToken() {
    const meta = document.querySelector('meta[name="csrf-token"]');
    return meta ? (meta.getAttribute('content') || '') : '';
  }

  /* ---------- AUTH / CSRF RESPONSE HANDLING ---------- */
  /**
   * Returns 'auth'   if the server says we're not logged in (401)
   *         'csrf'   if the server says the CSRF token is invalid/expired
   *         null     otherwise
   */
  function classifyFailure(res, body) {
    if (res.status === 401) return 'auth';

    if (res.status === 400 || res.status === 403) {
      const msg = ((body && body.message) || '').toLowerCase();
      if (
        msg.includes('csrf') ||
        msg.includes('token') ||
        msg.includes('session') ||
        msg.includes('expired')
      ) {
        return 'csrf';
      }
    }
    return null;
  }

  function redirectToLogin() {
    window.location.href = LOGIN_URL;
  }

  function handleCsrfExpired() {
    toast(
      'Your session security token expired. Please refresh the page and try again.',
      'error'
    );
  }

  /* ---------- TOASTS ---------- */
  function toast(message, kind = 'info') {
    const stack = $('#toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast toast--' + kind;
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add('toast--out');
      setTimeout(() => el.remove(), 300);
    }, 3400);
  }

  /* ---------- VIEW SWITCHER ---------- */
  function setView(name) {
    $('#loadingState').hidden      = name !== 'loading';
    $('#errorState').hidden        = name !== 'error';
    $('#dashboardContent').hidden  = name !== 'ready';
  }

  /* ---------- DATA LOAD ---------- */
  async function loadEnquiries() {
    if (state.loading) return;
    state.loading = true;
    setView('loading');

    try {
      const res = await fetch(API_BASE, {
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        credentials: 'same-origin'
      });

      /* Session expired while the tab was open — send user to login. */
      if (res.status === 401) {
        state.loading = false;
        redirectToLogin();
        return;
      }

      if (!res.ok) {
        throw new Error('Server responded with HTTP ' + res.status);
      }

      const data = await res.json();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected response shape from API.');
      }

      state.enquiries = data;
      renderServiceOptions();
      renderAll();
      setView('ready');
      syncModal();
    } catch (err) {
      console.error('Failed to load enquiries:', err);
      $('#errorMessage').textContent =
        'Could not load enquiries. ' + (err && err.message ? err.message : 'Please try again.');
      setView('error');
    } finally {
      state.loading = false;
    }
  }

  /* ---------- RENDER: STATS ---------- */
  function computeStats(list) {
    const total = list.length;
    const counts = { New: 0, Contacted: 0, Negotiating: 0, Converted: 0, Lost: 0 };
    list.forEach(e => {
      if (counts[e.status] != null) counts[e.status]++;
    });
    const conversion = total > 0 ? (counts.Converted / total) * 100 : 0;
    return { total, ...counts, conversion };
  }

  function renderStats() {
    const s = computeStats(state.enquiries);
    $('#statTotal').textContent       = s.total;
    $('#statNew').textContent         = s.New;
    $('#statContacted').textContent   = s.Contacted;
    $('#statNegotiating').textContent = s.Negotiating;
    $('#statConverted').textContent   = s.Converted;
    $('#statLost').textContent        = s.Lost;
    $('#statConversion').textContent  = s.conversion.toFixed(1) + '%';
  }

  /* ---------- RENDER: SERVICE CHART ---------- */
  function renderServiceChart() {
    const container = $('#serviceChart');
    container.replaceChildren();

    const counts = SERVICES.map(name => ({
      name,
      n: state.enquiries.filter(e => e.service === name).length
    }));

    const extra = new Set();
    state.enquiries.forEach(e => {
      if (e.service && !SERVICES.includes(e.service)) extra.add(e.service);
    });
    extra.forEach(name => {
      counts.push({
        name,
        n: state.enquiries.filter(e => e.service === name).length
      });
    });

    const max = Math.max(1, ...counts.map(c => c.n));

    counts.forEach(({ name, n }) => {
      const row = document.createElement('div');
      row.className = 'bar-row';

      const label = document.createElement('span');
      label.className = 'bar-row__label';
      label.textContent = name;
      label.title = name;

      const track = document.createElement('div');
      track.className = 'bar-row__track';
      const fill = document.createElement('div');
      fill.className = 'bar-row__fill';
      fill.style.width = ((n / max) * 100) + '%';
      track.appendChild(fill);

      const value = document.createElement('span');
      value.className = 'bar-row__value';
      value.textContent = n;

      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(value);
      container.appendChild(row);
    });
  }

  /* ---------- RENDER: ACTIVITY CHART ---------- */
  function renderActivityChart() {
    const container = $('#activityChart');
    container.replaceChildren();

    const buckets = new Map();
    state.enquiries.forEach(e => {
      const d = parseDate(e.created_at);
      if (!d) return;
      const k = dayKey(d);
      if (!buckets.has(k)) buckets.set(k, { date: d, n: 0 });
      buckets.get(k).n++;
    });

    const rows = Array.from(buckets.values())
      .sort((a, b) => a.date - b.date)
      .slice(-ACTIVITY_DAYS);

    if (!rows.length) {
      const p = document.createElement('p');
      p.className = 'chart-empty';
      p.textContent = 'No activity yet.';
      container.appendChild(p);
      return;
    }

    const max = Math.max(1, ...rows.map(r => r.n));

    rows.forEach(({ date, n }) => {
      const row = document.createElement('div');
      row.className = 'bar-row';

      const label = document.createElement('span');
      label.className = 'bar-row__label';
      label.textContent = formatDayLabel(date);

      const track = document.createElement('div');
      track.className = 'bar-row__track';
      const fill = document.createElement('div');
      fill.className = 'bar-row__fill';
      fill.style.width = ((n / max) * 100) + '%';
      track.appendChild(fill);

      const value = document.createElement('span');
      value.className = 'bar-row__value';
      value.textContent = n;

      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(value);
      container.appendChild(row);
    });
  }

  /* ---------- RENDER: SERVICE FILTER OPTIONS ---------- */
  function renderServiceOptions() {
    const select = $('#serviceFilter');
    if (!select) return;
    const current = select.value;
    select.replaceChildren();

    const all = document.createElement('option');
    all.value = '';
    all.textContent = 'All services';
    select.appendChild(all);

    const list = new Set(SERVICES);
    state.enquiries.forEach(e => {
      if (e.service) list.add(e.service);
    });

    list.forEach(name => {
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = name;
      select.appendChild(opt);
    });

    select.value = current;
    if (select.value !== current) {
      select.value = '';
      state.filters.service = '';
    }
  }

  /* ---------- FILTER ---------- */
  function applyFilters(list) {
    const q = state.filters.search.trim().toLowerCase();
    const { status, service } = state.filters;
    return list.filter(e => {
      if (status && e.status !== status) return false;
      if (service && e.service !== service) return false;
      if (q) {
        const hay = [e.name, e.email, e.phone, e.service]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  /* ---------- RENDER: TABLE ---------- */
  function renderTable() {
    const tbody = $('#enquiriesBody');
    tbody.replaceChildren();

    const filtered = applyFilters(state.enquiries)
      .slice()
      .sort((a, b) => {
        const da = parseDate(a.created_at) || new Date(0);
        const db = parseDate(b.created_at) || new Date(0);
        return db - da;
      });

    $('#emptyState').hidden = filtered.length > 0;
    $('#enquiriesTable').hidden = filtered.length === 0;

    filtered.forEach(e => {
      const tr = document.createElement('tr');

      /* Name */
      const tdName = document.createElement('td');
      tdName.className = 'table__name';
      tdName.textContent = textOr(e.name);
      tdName.title = textOr(e.name);
      tr.appendChild(tdName);

      /* Email */
      const tdEmail = document.createElement('td');
      tdEmail.className = 'table__email';
      tdEmail.textContent = textOr(e.email);
      tdEmail.title = textOr(e.email);
      tr.appendChild(tdEmail);

      /* Service */
      const tdService = document.createElement('td');
      tdService.className = 'table__service';
      tdService.textContent = textOr(e.service);
      tr.appendChild(tdService);

      /* Status select */
      const tdStatus = document.createElement('td');
      const select = document.createElement('select');
      select.className = 'status-select';
      select.setAttribute('aria-label', 'Update status for ' + textOr(e.name));
      select.dataset.status = e.status;
      select.dataset.id = e.id;
      STATUSES.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        opt.textContent = s;
        if (s === e.status) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener('change', () => updateStatus(e.id, select.value, select));
      tdStatus.appendChild(select);
      tr.appendChild(tdStatus);

      /* Date */
      const tdDate = document.createElement('td');
      tdDate.className = 'table__date';
      tdDate.textContent = formatShortDate(e.created_at);
      tr.appendChild(tdDate);

      /* Actions */
      const tdActions = document.createElement('td');
      const actions = document.createElement('div');
      actions.className = 'table__actions';

      const viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className = 'icon-btn';
      viewBtn.setAttribute('aria-label', 'View enquiry');
      viewBtn.innerHTML =
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>' +
        '<circle cx="12" cy="12" r="3"/></svg>';
      viewBtn.addEventListener('click', () => openModal(e.id));
      actions.appendChild(viewBtn);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-btn icon-btn--danger';
      delBtn.setAttribute('aria-label', 'Delete enquiry');
      delBtn.innerHTML =
        '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polyline points="3 6 5 6 21 6"/>' +
        '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>' +
        '<path d="M10 11v6M14 11v6"/>' +
        '<path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/></svg>';
      delBtn.addEventListener('click', () => deleteEnquiry(e.id));
      actions.appendChild(delBtn);

      tdActions.appendChild(actions);
      tr.appendChild(tdActions);

      tbody.appendChild(tr);
    });
  }

  /* ---------- RENDER ALL ---------- */
  function renderAll() {
    renderStats();
    renderServiceChart();
    renderActivityChart();
    renderTable();
  }

  /* ---------- UPDATE STATUS (PATCH) ---------- */
  async function updateStatus(id, newStatus, sourceSelect) {
    if (!id || !newStatus) return;
    const previous = sourceSelect ? sourceSelect.dataset.status : null;

    if (sourceSelect) sourceSelect.disabled = true;

    try {
      const res = await fetch(API_BASE + '/' + encodeURIComponent(id), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        credentials: 'same-origin',
        body: JSON.stringify({ status: newStatus })
      });

      let result = null;
      try { result = await res.json(); } catch (_) { /* non-JSON body */ }

      /* Auth / CSRF classification */
      const failure = classifyFailure(res, result);
      if (failure === 'auth') {
        redirectToLogin();
        return;
      }
      if (failure === 'csrf') {
        handleCsrfExpired();
        if (sourceSelect) {
          sourceSelect.value = previous || '';
          sourceSelect.dataset.status = previous || '';
        }
        return;
      }

      if (!res.ok || !result || result.success !== true) {
        throw new Error(
          (result && result.message) || 'Server responded with HTTP ' + res.status
        );
      }

      if (sourceSelect) sourceSelect.dataset.status = newStatus;
      toast('Status updated to “' + newStatus + '”.', 'success');
      await loadEnquiries();
    } catch (err) {
      console.error('Status update failed:', err);
      toast('Could not update status. ' + (err.message || ''), 'error');
      if (sourceSelect) {
        sourceSelect.value = previous || '';
        sourceSelect.dataset.status = previous || '';
      }
    } finally {
      if (sourceSelect) sourceSelect.disabled = false;
    }
  }

  /* ---------- DELETE ---------- */
  async function deleteEnquiry(id) {
    if (!id) return;
    const ok = window.confirm('Delete this enquiry permanently? This cannot be undone.');
    if (!ok) return;

    try {
      const res = await fetch(API_BASE + '/' + encodeURIComponent(id), {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        credentials: 'same-origin'
      });

      let result = null;
      try { result = await res.json(); } catch (_) { /* non-JSON body */ }

      const failure = classifyFailure(res, result);
      if (failure === 'auth') {
        redirectToLogin();
        return;
      }
      if (failure === 'csrf') {
        handleCsrfExpired();
        return;
      }

      if (!res.ok || !result || result.success !== true) {
        throw new Error(
          (result && result.message) || 'Server responded with HTTP ' + res.status
        );
      }

      toast('Enquiry deleted.', 'success');
      if (state.modalEnquiryId === id) closeModal();
      await loadEnquiries();
    } catch (err) {
      console.error('Delete failed:', err);
      toast('Could not delete enquiry. ' + (err.message || ''), 'error');
    }
  }

  /* ---------- MODAL ---------- */
  function openModal(id) {
    state.modalEnquiryId = id;
    renderModal();
    $('#modal').hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = $('#modal').querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    state.modalEnquiryId = null;
    $('#modal').hidden = true;
    document.body.style.overflow = '';
  }

  function syncModal() {
    if (state.modalEnquiryId == null) return;
    const stillExists = state.enquiries.some(e => e.id === state.modalEnquiryId);
    if (!stillExists) { closeModal(); return; }
    renderModal();
  }

  function renderModal() {
    const enquiry = state.enquiries.find(e => e.id === state.modalEnquiryId);
    if (!enquiry) { closeModal(); return; }

    $('#modalTitle').textContent = textOr(enquiry.name, 'Enquiry details');

    const body = $('#modalBody');
    body.replaceChildren();

    const fields = [
      ['Name',     textOr(enquiry.name)],
      ['Email',    textOr(enquiry.email)],
      ['Phone',    textOr(enquiry.phone)],
      ['Service',  textOr(enquiry.service)],
      ['Status',   textOr(enquiry.status)],
      ['Received', formatShortDate(enquiry.created_at)]
    ];

    fields.forEach(([label, value]) => {
      const row = document.createElement('div');
      row.className = 'modal__field';

      const lbl = document.createElement('span');
      lbl.className = 'modal__label';
      lbl.textContent = label;

      const val = document.createElement('span');
      val.className = 'modal__value';
      val.textContent = value;

      row.appendChild(lbl);
      row.appendChild(val);
      body.appendChild(row);
    });

    const msgRow = document.createElement('div');
    msgRow.className = 'modal__field modal__field--message';

    const msgLbl = document.createElement('span');
    msgLbl.className = 'modal__label';
    msgLbl.textContent = 'Message';

    const msgVal = document.createElement('p');
    msgVal.className = 'modal__message';
    msgVal.textContent = textOr(enquiry.message);

    msgRow.appendChild(msgLbl);
    msgRow.appendChild(msgVal);
    body.appendChild(msgRow);

    // Re-bind the delete button to avoid duplicate listeners
    const delBtn = $('#modalDeleteBtn');
    const freshDel = delBtn.cloneNode(true);
    delBtn.parentNode.replaceChild(freshDel, delBtn);
    freshDel.addEventListener('click', () => deleteEnquiry(enquiry.id));
  }

  /* ---------- CSV EXPORT ---------- */
  function exportCSV() {
    const rows = applyFilters(state.enquiries);
    if (!rows.length) {
      toast('Nothing to export with current filters.', 'info');
      return;
    }

    const headers = ['ID', 'Name', 'Email', 'Phone', 'Service', 'Status', 'Message', 'Created At'];
    const esc = v => {
      const s = v == null ? '' : String(v);
      return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };

    const lines = [headers.map(esc).join(',')];
    rows.forEach(r => {
      lines.push([
        r.id, r.name, r.email, r.phone, r.service, r.status, r.message, r.created_at
      ].map(esc).join(','));
    });

    const csv = '\uFEFF' + lines.join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    const stamp = new Date().toISOString().slice(0, 10);
    a.download = '3foldmedia-enquiries-' + stamp + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast('Exported ' + rows.length + ' enquir' + (rows.length === 1 ? 'y' : 'ies') + '.', 'success');
  }


  /* ---------- EVENT WIRING ---------- */

  function wireEvents() {

    $('#refreshBtn').addEventListener('click', () => {
      if (state.loading) return;

      loadEnquiries().then(() =>
        toast('Data refreshed.', 'info')
      );
    });

    $('#exportBtn').addEventListener('click', exportCSV);

    $('#retryBtn').addEventListener('click', () =>
      loadEnquiries()
    );

    // Search debounce

    let searchTimer = null;

    $('#searchInput').addEventListener('input', (e) => {
      const v = e.target.value;

      clearTimeout(searchTimer);

      searchTimer = setTimeout(() => {
        state.filters.search = v;
        renderTable();
      }, 160);
    });

    $('#statusFilter').addEventListener('change', (e) => {
      state.filters.status = e.target.value;
      renderTable();
    });

    $('#serviceFilter').addEventListener('change', (e) => {
      state.filters.service = e.target.value;
      renderTable();
    });

    // Modal close buttons

    $('#modal').addEventListener('click', (e) => {
      const target = e.target;

      if (
        target instanceof Element &&
        target.getAttribute('data-close') === 'modal'
      ) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('#modal').hidden) {
        closeModal();
      }
    });
  }

  /* ---------- INIT ---------- */

  function init() {
    wireEvents();
    loadEnquiries();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
