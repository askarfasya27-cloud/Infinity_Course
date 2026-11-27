/* ==========================================================================
   Infinity Course — Tentor & Pembayaran Controller
   ========================================================================== */

(function () {
  'use strict';

  window.InfinityShell.initAppShell('pembayaran');

  const {
    getTutors,
    addTutor,
    deleteTutor,
    getStudents,
    updateStudent,
    formatRupiah,
    escapeHTML,
    showToast,
    ICONS
  } = window.InfinityStore;

  const tutorsGrid = document.getElementById('tutors-grid');
  const paymentsBody = document.getElementById('payments-table-body');
  const filterStatusEl = document.getElementById('filter-status-bayar');
  const searchInputEl = document.getElementById('payment-search-input');

  // Tutor Modal
  const tutorBackdrop = document.getElementById('tutor-modal-backdrop');
  const tutorForm = document.getElementById('tutor-form');

  // Payment Modal
  const payBackdrop = document.getElementById('payment-modal-backdrop');
  const payForm = document.getElementById('payment-form');
  const payIdField = document.getElementById('pay-stu-id');
  const payNameLabel = document.getElementById('pay-stu-label');
  const payNimLabel = document.getElementById('pay-stu-nim');
  const payPeriodeField = document.getElementById('pay-periode');
  const payBiayaField = document.getElementById('pay-biaya');
  const payDibayarField = document.getElementById('pay-dibayar');

  function payBadgeClass(statusBayar) {
    if (statusBayar === 'Lunas') return 'pay-badge--lunas';
    if (statusBayar === 'Sebagian') return 'pay-badge--sebagian';
    return 'pay-badge--belum';
  }

  function renderTutors() {
    const tutors = getTutors();
    tutorsGrid.innerHTML = tutors
      .map(
        (t) => `
        <article class="tutor-card">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <div class="owner-avatar" style="width: 38px; height: 38px;">
              ${escapeHTML(t.nama.replace(/^(Ms\.|Mr\.)\s*/i, '').slice(0, 2).toUpperCase())}
            </div>
            <button type="button" class="btn-icon btn-icon--danger" data-action="delete-tutor" data-id="${escapeHTML(t.id)}" title="Hapus tentor" aria-label="Hapus ${escapeHTML(t.nama)}">
              ${ICONS.trash}
            </button>
          </div>
          <div class="tutor-card__name">${escapeHTML(t.nama)}</div>
          <div class="tutor-card__spec">${escapeHTML(t.spesialisasi)}</div>
          <div class="tutor-card__meta">
            <div><strong>Kelas:</strong> ${escapeHTML(t.kelasDiampu)}</div>
            <div><strong>Telp:</strong> ${escapeHTML(t.telepon)}</div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderPayments() {
    const statusFilter = filterStatusEl.value;
    const query = searchInputEl.value.trim().toLowerCase();

    const filtered = getStudents().filter((s) => {
      if (statusFilter && s.statusBayar !== statusFilter) return false;
      if (query) {
        const hit =
          s.nim.toLowerCase().includes(query) ||
          s.nama.toLowerCase().includes(query) ||
          s.kelas.toLowerCase().includes(query);
        if (!hit) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      paymentsBody.innerHTML = `
        <tr>
          <td colspan="9">
            <div class="empty-state">
              <div class="empty-state__title">Data pembayaran tidak ditemukan</div>
              <div>Coba ubah filter status atau kata kunci pencarian.</div>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    paymentsBody.innerHTML = filtered
      .map((s) => {
        const biaya = Number(s.biayaKursus) || 0;
        const dibayar = Number(s.sudahDibayar) || 0;
        const sisa = Math.max(0, biaya - dibayar);
        return `
          <tr>
            <td class="cell-code">${escapeHTML(s.nim)}</td>
            <td class="cell-strong">${escapeHTML(s.nama)}</td>
            <td>${escapeHTML(s.kelas)}</td>
            <td>${escapeHTML(s.periodeBayar || 'November 2026')}</td>
            <td class="cell-code">${escapeHTML(formatRupiah(biaya))}</td>
            <td class="cell-code" style="color: var(--status-active-text);">${escapeHTML(formatRupiah(dibayar))}</td>
            <td class="cell-code" style="color: ${sisa > 0 ? 'var(--status-inactive-text)' : 'var(--navy)'};">${escapeHTML(formatRupiah(sisa))}</td>
            <td>
              <span class="pay-badge ${payBadgeClass(s.statusBayar)}">${escapeHTML(s.statusBayar)}</span>
            </td>
            <td>
              <div class="actions-cell">
                <button type="button" class="btn-icon" data-action="edit-pay" data-id="${escapeHTML(s.id)}" title="Edit nominal pembayaran" aria-label="Edit pembayaran ${escapeHTML(s.nama)}">
                  ${ICONS.edit}
                </button>
                ${
                  s.statusBayar !== 'Lunas'
                    ? `<button type="button" class="btn btn--soft btn--sm" data-action="mark-paid" data-id="${escapeHTML(s.id)}" style="padding: 5px 10px; font-size: 11.5px;">Lunasi</button>`
                    : ''
                }
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  // Tutor Modal Events
  document.getElementById('btn-add-tutor').addEventListener('click', () => {
    tutorForm.reset();
    tutorBackdrop.classList.add('is-open');
  });
  document.getElementById('btn-close-tutor-modal').addEventListener('click', () => tutorBackdrop.classList.remove('is-open'));
  document.getElementById('btn-cancel-tutor-modal').addEventListener('click', () => tutorBackdrop.classList.remove('is-open'));
  tutorBackdrop.addEventListener('click', (e) => {
    if (e.target === tutorBackdrop) tutorBackdrop.classList.remove('is-open');
  });

  tutorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addTutor({
      nama: document.getElementById('tut-nama').value,
      spesialisasi: document.getElementById('tut-spec').value,
      kelasDiampu: document.getElementById('tut-kelas').value,
      telepon: document.getElementById('tut-telp').value
    });
    tutorBackdrop.classList.remove('is-open');
    renderTutors();
    showToast('Tentor baru berhasil ditambahkan');
  });

  tutorsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="delete-tutor"]');
    if (!btn) return;
    deleteTutor(btn.getAttribute('data-id'));
    renderTutors();
    showToast('Data tentor dihapus', 'danger');
  });

  // Payment Modal & Actions
  function openPaymentModal(student) {
    payIdField.value = student.id;
    payNameLabel.textContent = student.nama;
    payNimLabel.textContent = `${student.nim} • ${student.kelas}`;
    payPeriodeField.value = student.periodeBayar || 'November 2026';
    payBiayaField.value = student.biayaKursus || 0;
    payDibayarField.value = student.sudahDibayar || 0;
    payBackdrop.classList.add('is-open');
  }

  document.getElementById('btn-close-payment-modal').addEventListener('click', () => payBackdrop.classList.remove('is-open'));
  document.getElementById('btn-cancel-payment-modal').addEventListener('click', () => payBackdrop.classList.remove('is-open'));
  payBackdrop.addEventListener('click', (e) => {
    if (e.target === payBackdrop) payBackdrop.classList.remove('is-open');
  });

  payForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = payIdField.value;
    updateStudent(id, {
      periodeBayar: payPeriodeField.value,
      biayaKursus: Number(payBiayaField.value) || 0,
      sudahDibayar: Number(payDibayarField.value) || 0
    });
    payBackdrop.classList.remove('is-open');
    renderPayments();
    showToast('Data pembayaran siswa diperbarui');
  });

  paymentsBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.getAttribute('data-id');
    const action = btn.getAttribute('data-action');
    const student = getStudents().find((s) => s.id === id);
    if (!student) return;

    if (action === 'edit-pay') {
      openPaymentModal(student);
    } else if (action === 'mark-paid') {
      updateStudent(id, { sudahDibayar: student.biayaKursus });
      renderPayments();
      showToast(`Pembayaran ${student.nama} ditandai Lunas`);
    }
  });

  filterStatusEl.addEventListener('change', renderPayments);
  searchInputEl.addEventListener('input', renderPayments);

  renderTutors();
  renderPayments();
})();
