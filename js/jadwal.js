/* ==========================================================================
   Infinity Course — Rekap Jadwal Controller (Tabel & Kalender)
   ========================================================================== */

(function () {
  'use strict';

  const session = window.InfinityShell.initAppShell('jadwal');
  if (!session) return;

  const {
    getSchedules,
    addSchedule,
    updateSchedule,
    deleteSchedule,
    getHariID,
    formatTanggalShort,
    escapeHTML,
    showToast,
    ICONS
  } = window.InfinityStore;

  let currentView = 'table'; // 'table' | 'calendar'
  let pendingDeleteId = null;

  const tableViewEl = document.getElementById('schedule-table-view');
  const calendarViewEl = document.getElementById('schedule-calendar-view');
  const calendarGridEl = document.getElementById('schedule-calendar-grid');
  const tableBodyEl = document.getElementById('schedules-table-body');

  const btnViewTable = document.getElementById('view-btn-table');
  const btnViewCalendar = document.getElementById('view-btn-calendar');
  const filterKelasEl = document.getElementById('filter-kelas');
  const filterHariEl = document.getElementById('filter-hari');
  const searchInputEl = document.getElementById('schedule-search-input');

  // Add/Edit Modal Elements
  const modalBackdrop = document.getElementById('schedule-modal-backdrop');
  const modalTitle = document.getElementById('schedule-modal-title');
  const scheduleForm = document.getElementById('schedule-form');
  const idField = document.getElementById('sch-id');
  const kelasField = document.getElementById('sch-kelas');
  const guruField = document.getElementById('sch-guru');
  const tanggalField = document.getElementById('sch-tanggal');
  const hariField = document.getElementById('sch-hari');
  const jamMulaiField = document.getElementById('sch-jam-mulai');
  const jamSelesaiField = document.getElementById('sch-jam-selesai');
  const levelField = document.getElementById('sch-level');
  const keteranganField = document.getElementById('sch-keterangan');

  // Delete Modal Elements
  const deleteBackdrop = document.getElementById('delete-schedule-backdrop');
  const deleteNameEl = document.getElementById('delete-schedule-name');

  function populateClassFilter() {
    const prev = filterKelasEl.value;
    const classes = [...new Set(getSchedules().map((s) => s.kelas))].sort();
    filterKelasEl.innerHTML = '<option value="">Semua Kelas</option>';
    classes.forEach((cls) => {
      const opt = new Option(cls, cls);
      filterKelasEl.add(opt);
    });
    if (classes.includes(prev)) {
      filterKelasEl.value = prev;
    }
  }

  function getFilteredSchedules() {
    const kelasFilter = filterKelasEl.value;
    const hariFilter = filterHariEl.value;
    const query = searchInputEl.value.trim().toLowerCase();

    return getSchedules()
      .filter((item) => {
        if (kelasFilter && item.kelas !== kelasFilter) return false;
        if (hariFilter && item.hari !== hariFilter) return false;
        if (query) {
          const hit =
            item.kelas.toLowerCase().includes(query) ||
            item.guru.toLowerCase().includes(query) ||
            item.level.toLowerCase().includes(query) ||
            item.keterangan.toLowerCase().includes(query);
          if (!hit) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const d = String(a.tanggalISO || '').localeCompare(String(b.tanggalISO || ''));
        if (d !== 0) return d;
        return String(a.jamMulai || '').localeCompare(String(b.jamMulai || ''));
      });
  }

  function renderTableView(items) {
    if (items.length === 0) {
      tableBodyEl.innerHTML = `
        <tr>
          <td colspan="9">
            <div class="empty-state">
              <div class="empty-state__title">Tidak ada jadwal yang sesuai</div>
              <div>Coba ubah filter kelas, hari, atau tambahkan jadwal baru.</div>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    tableBodyEl.innerHTML = items
      .map(
        (sch) => `
        <tr>
          <td class="cell-strong">${escapeHTML(sch.kelas)}</td>
          <td>${escapeHTML(sch.guru)}</td>
          <td class="cell-strong" style="font-weight: 600;">${escapeHTML(sch.hari)}</td>
          <td>${escapeHTML(formatTanggalShort(sch.tanggalISO))}</td>
          <td class="cell-code">${escapeHTML(sch.jamMulai)}</td>
          <td class="cell-code">${escapeHTML(sch.jamSelesai)}</td>
          <td>${escapeHTML(sch.level)}</td>
          <td>${escapeHTML(sch.keterangan)}</td>
          <td>
            <div class="actions-cell">
              <button
                type="button"
                class="btn-icon"
                data-action="edit"
                data-id="${escapeHTML(sch.id)}"
                title="Edit jadwal ${escapeHTML(sch.kelas)}"
                aria-label="Edit jadwal ${escapeHTML(sch.kelas)}"
              >
                ${ICONS.edit}
              </button>
              <button
                type="button"
                class="btn-icon btn-icon--danger"
                data-action="delete"
                data-id="${escapeHTML(sch.id)}"
                title="Hapus jadwal ${escapeHTML(sch.kelas)}"
                aria-label="Hapus jadwal ${escapeHTML(sch.kelas)}"
              >
                ${ICONS.trash}
              </button>
            </div>
          </td>
        </tr>
      `
      )
      .join('');
  }

  function renderCalendarView(items) {
    const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const hasSunday = items.some((i) => i.hari === 'Minggu');
    if (hasSunday) days.push('Minggu');

    calendarGridEl.style.gridTemplateColumns = `repeat(${days.length}, minmax(180px, 1fr))`;

    calendarGridEl.innerHTML = days
      .map((day) => {
        const dayItems = items.filter((i) => i.hari === day);
        return `
          <div class="calendar-col">
            <div class="calendar-col__header">
              <span class="calendar-col__day">${day}</span>
              <span class="calendar-col__count">${dayItems.length}</span>
            </div>
            <div class="calendar-col__body">
              ${
                dayItems.length === 0
                  ? '<div class="calendar-empty">Tidak ada kelas</div>'
                  : dayItems
                      .map(
                        (sch) => `
                  <div class="calendar-event" data-action="edit" data-id="${escapeHTML(sch.id)}" title="Klik untuk edit jadwal">
                    <div class="calendar-event__time">${escapeHTML(sch.jamMulai)} – ${escapeHTML(sch.jamSelesai)}</div>
                    <div class="calendar-event__title">${escapeHTML(sch.kelas)}</div>
                    <div class="calendar-event__meta">
                      <div>${escapeHTML(sch.guru)}</div>
                      <div>${escapeHTML(formatTanggalShort(sch.tanggalISO))}</div>
                      <div>${escapeHTML(sch.keterangan)}</div>
                    </div>
                  </div>
                `
                      )
                      .join('')
              }
            </div>
          </div>
        `;
      })
      .join('');
  }

  function render() {
    populateClassFilter();
    const filtered = getFilteredSchedules();
    if (currentView === 'table') {
      tableViewEl.style.display = 'block';
      calendarViewEl.style.display = 'none';
      renderTableView(filtered);
    } else {
      tableViewEl.style.display = 'none';
      calendarViewEl.style.display = 'block';
      renderCalendarView(filtered);
    }
  }

  function setView(view) {
    currentView = view;
    btnViewTable.classList.toggle('is-active', view === 'table');
    btnViewTable.setAttribute('aria-selected', String(view === 'table'));
    btnViewCalendar.classList.toggle('is-active', view === 'calendar');
    btnViewCalendar.setAttribute('aria-selected', String(view === 'calendar'));
    render();
  }

  function openAddModal() {
    idField.value = '';
    modalTitle.textContent = 'Tambah Jadwal';
    kelasField.value = '';
    guruField.value = '';
    tanggalField.value = '2026-11-25';
    hariField.value = getHariID('2026-11-25');
    jamMulaiField.value = '15:30';
    jamSelesaiField.value = '17:00';
    levelField.value = 'Intermediate (B1)';
    keteranganField.value = 'Tatap Muka - Ruang 1';
    modalBackdrop.classList.add('is-open');
    setTimeout(() => kelasField.focus(), 50);
  }

  function openEditModal(sch) {
    idField.value = sch.id;
    modalTitle.textContent = 'Edit Jadwal';
    kelasField.value = sch.kelas;
    guruField.value = sch.guru;
    tanggalField.value = sch.tanggalISO;
    hariField.value = sch.hari || getHariID(sch.tanggalISO);
    jamMulaiField.value = sch.jamMulai;
    jamSelesaiField.value = sch.jamSelesai;
    levelField.value = sch.level;
    keteranganField.value = sch.keterangan;
    modalBackdrop.classList.add('is-open');
    setTimeout(() => kelasField.focus(), 50);
  }

  function closeScheduleModal() {
    modalBackdrop.classList.remove('is-open');
  }

  function openDeleteModal(sch) {
    pendingDeleteId = sch.id;
    deleteNameEl.textContent = `${sch.kelas} (${sch.hari}, ${sch.jamMulai})`;
    deleteBackdrop.classList.add('is-open');
  }

  function closeDeleteModal() {
    pendingDeleteId = null;
    deleteBackdrop.classList.remove('is-open');
  }

  // Event Listeners
  btnViewTable.addEventListener('click', () => setView('table'));
  btnViewCalendar.addEventListener('click', () => setView('calendar'));
  filterKelasEl.addEventListener('change', render);
  filterHariEl.addEventListener('change', render);
  searchInputEl.addEventListener('input', render);

  tanggalField.addEventListener('change', () => {
    hariField.value = getHariID(tanggalField.value);
  });

  document.getElementById('btn-add-schedule').addEventListener('click', openAddModal);
  document.getElementById('btn-close-schedule-modal').addEventListener('click', closeScheduleModal);
  document.getElementById('btn-cancel-schedule-modal').addEventListener('click', closeScheduleModal);
  document.getElementById('btn-close-delete-schedule').addEventListener('click', closeDeleteModal);
  document.getElementById('btn-cancel-delete-schedule').addEventListener('click', closeDeleteModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeScheduleModal();
  });
  deleteBackdrop.addEventListener('click', (e) => {
    if (e.target === deleteBackdrop) closeDeleteModal();
  });

  scheduleForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      kelas: kelasField.value,
      guru: guruField.value,
      tanggalISO: tanggalField.value,
      hari: getHariID(tanggalField.value),
      jamMulai: jamMulaiField.value,
      jamSelesai: jamSelesaiField.value,
      level: levelField.value,
      keterangan: keteranganField.value
    };

    if (idField.value) {
      updateSchedule(idField.value, payload);
      showToast('Jadwal berhasil diperbarui');
    } else {
      addSchedule(payload);
      showToast('Jadwal baru berhasil ditambahkan');
    }

    closeScheduleModal();
    render();
  });

  tableBodyEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.getAttribute('data-id');
    const action = btn.getAttribute('data-action');
    const sch = getSchedules().find((item) => item.id === id);
    if (!sch) return;

    if (action === 'edit') {
      openEditModal(sch);
    } else if (action === 'delete') {
      openDeleteModal(sch);
    }
  });

  calendarGridEl.addEventListener('click', (e) => {
    const card = e.target.closest('.calendar-event[data-id]');
    if (!card) return;
    const id = card.getAttribute('data-id');
    const sch = getSchedules().find((item) => item.id === id);
    if (sch) openEditModal(sch);
  });

  document.getElementById('btn-confirm-delete-schedule').addEventListener('click', () => {
    if (!pendingDeleteId) return;
    deleteSchedule(pendingDeleteId);
    closeDeleteModal();
    render();
    showToast('Jadwal berhasil dihapus', 'danger');
  });

  render();
})();
