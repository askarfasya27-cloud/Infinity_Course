/* ==========================================================================
   Infinity Course — Owner Dashboard Controller
   ========================================================================== */

(function () {
  'use strict';

  const owner = window.InfinityShell.initAppShell('dashboard');

  const {
    getStudents,
    getSchedules,
    getReminders,
    addReminder,
    toggleReminder,
    deleteReminder,
    formatTanggalLong,
    formatTanggalShort,
    formatRupiah,
    escapeHTML,
    showToast,
    ICONS
  } = window.InfinityStore;

  document.getElementById('dashboard-date-text').textContent = formatTanggalLong(new Date());
  document.getElementById('dashboard-owner-badge').innerHTML = `
    <div class="owner-avatar">${escapeHTML(owner.initials)}</div>
    <div>
      <div class="owner-info__name">${escapeHTML(owner.name)}</div>
      <div class="owner-info__role">${escapeHTML(owner.role)}</div>
    </div>
  `;

  function payBadgeClass(statusBayar) {
    if (statusBayar === 'Lunas') return 'pay-badge--lunas';
    if (statusBayar === 'Sebagian') return 'pay-badge--sebagian';
    return 'pay-badge--belum';
  }

  function renderDashboard() {
    const students = getStudents();
    const schedules = getSchedules();

    const totalSiswa = students.length;
    const siswaAktif = students.filter((s) => s.status === 'Aktif').length;
    const jadwalKelas = schedules.length;
    const totalMasuk = students.reduce((sum, s) => sum + (Number(s.sudahDibayar) || 0), 0);

    document.getElementById('kpi-total-siswa').textContent = totalSiswa;
    document.getElementById('kpi-siswa-aktif').textContent = siswaAktif;
    document.getElementById('kpi-jadwal-kelas').textContent = jadwalKelas;
    document.getElementById('kpi-total-bayar').textContent = formatRupiah(totalMasuk);

    // Top 5 Students Table
    const studentsBody = document.getElementById('dashboard-students-body');
    const previewStudents = students.slice(0, 5);

    if (previewStudents.length === 0) {
      studentsBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center; padding: 28px;">Belum ada data siswa.</td>
        </tr>
      `;
    } else {
      studentsBody.innerHTML = previewStudents
        .map(
          (s) => `
          <tr>
            <td class="cell-code">${escapeHTML(s.nim)}</td>
            <td class="cell-strong">${escapeHTML(s.nama)}</td>
            <td>${escapeHTML(s.kelas)}</td>
            <td>${escapeHTML(s.tentor || '-')}</td>
            <td>
              <span class="pay-badge ${payBadgeClass(s.statusBayar)}">${escapeHTML(s.statusBayar || 'Belum Lunas')}</span>
            </td>
          </tr>
        `
        )
        .join('');
    }

    // Top 4 Upcoming Schedules
    const sortedSchedules = [...schedules].sort((a, b) => {
      const dateCmp = String(a.tanggalISO || '').localeCompare(String(b.tanggalISO || ''));
      if (dateCmp !== 0) return dateCmp;
      return String(a.jamMulai || '').localeCompare(String(b.jamMulai || ''));
    });

    const upcomingList = document.getElementById('dashboard-upcoming-list');
    const previewSchedules = sortedSchedules.slice(0, 4);

    if (previewSchedules.length === 0) {
      upcomingList.innerHTML = `<div class="empty-state">Belum ada jadwal kelas terdaftar.</div>`;
    } else {
      upcomingList.innerHTML = previewSchedules
        .map(
          (sch) => `
          <div class="upcoming-item">
            <div class="upcoming-item__top">
              <div class="upcoming-item__title">${escapeHTML(sch.kelas)}</div>
              <span class="upcoming-item__time">${escapeHTML(sch.jamMulai)} - ${escapeHTML(sch.jamSelesai)}</span>
            </div>
            <div class="upcoming-item__teacher">${escapeHTML(sch.guru)}</div>
            <div class="upcoming-item__date">${escapeHTML(sch.hari)}, ${escapeHTML(formatTanggalShort(sch.tanggalISO))}</div>
          </div>
        `
        )
        .join('');
    }
  }

  // Reminders (Remember Widget)
  const reminderForm = document.getElementById('reminder-form');
  const reminderInput = document.getElementById('reminder-input');
  const reminderTag = document.getElementById('reminder-tag');
  const reminderListEl = document.getElementById('reminder-list');

  function renderReminders() {
    const items = getReminders();
    if (items.length === 0) {
      reminderListEl.innerHTML = '<div class="calendar-empty">Belum ada catatan pengingat.</div>';
      return;
    }

    reminderListEl.innerHTML = items
      .map(
        (r) => `
        <div class="reminder-item ${r.done ? 'is-done' : ''}">
          <label class="reminder-item__left" style="cursor: pointer;">
            <input type="checkbox" data-action="toggle" data-id="${escapeHTML(r.id)}" ${r.done ? 'checked' : ''} />
            <div>
              <div class="reminder-item__text">${escapeHTML(r.text)}</div>
              <span class="reminder-item__tag">${escapeHTML(r.tag)}</span>
            </div>
          </label>
          <button type="button" class="btn-icon btn-icon--danger" data-action="delete" data-id="${escapeHTML(r.id)}" title="Hapus pengingat" aria-label="Hapus pengingat">
            ${ICONS.trash}
          </button>
        </div>
      `
      )
      .join('');
  }

  reminderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = reminderInput.value.trim();
    if (!val) return;
    addReminder(val, reminderTag.value);
    reminderInput.value = '';
    renderReminders();
    showToast('Pengingat berhasil ditambahkan');
  });

  reminderListEl.addEventListener('click', (e) => {
    const toggleInput = e.target.closest('input[data-action="toggle"]');
    if (toggleInput) {
      toggleReminder(toggleInput.getAttribute('data-id'));
      renderReminders();
      return;
    }
    const delBtn = e.target.closest('button[data-action="delete"]');
    if (delBtn) {
      deleteReminder(delBtn.getAttribute('data-id'));
      renderReminders();
      showToast('Pengingat dihapus', 'danger');
    }
  });

  renderDashboard();
  renderReminders();
})();
