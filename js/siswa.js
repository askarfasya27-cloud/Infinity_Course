/* ==========================================================================
   Infinity Course — Pencatatan Data Siswa Controller
   ========================================================================== */

(function () {
  'use strict';

  window.InfinityShell.initAppShell('siswa');

  const {
    CLASS_DEFAULTS,
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent,
    generateNextNIM,
    formatRupiah,
    escapeHTML,
    showToast,
    ICONS
  } = window.InfinityStore;

  const searchInput = document.getElementById('student-search-input');
  const countLabel = document.getElementById('student-count-label');
  const tableBody = document.getElementById('students-table-body');

  const modalBackdrop = document.getElementById('student-modal-backdrop');
  const modalTitle = document.getElementById('student-modal-title');
  const studentForm = document.getElementById('student-form');
  const idField = document.getElementById('stu-id');
  const nimField = document.getElementById('stu-nim');
  const namaField = document.getElementById('stu-nama');
  const genderField = document.getElementById('stu-gender');
  const teleponField = document.getElementById('stu-telepon');
  const kelasField = document.getElementById('stu-kelas');
  const levelField = document.getElementById('stu-level');
  const tentorField = document.getElementById('stu-tentor');
  const jadwalField = document.getElementById('stu-jadwal');
  const biayaField = document.getElementById('stu-biaya');
  const dibayarField = document.getElementById('stu-dibayar');
  const periodeField = document.getElementById('stu-periode');
  const statusField = document.getElementById('stu-status');

  const deleteBackdrop = document.getElementById('delete-student-backdrop');
  const deleteNameEl = document.getElementById('delete-student-name');
  let pendingDeleteId = null;

  kelasField.addEventListener('change', () => {
    const def = CLASS_DEFAULTS[kelasField.value];
    if (!idField.value && def) {
      levelField.value = def.level;
      tentorField.value = def.tentor;
      jadwalField.value = def.jadwalRingkas;
      biayaField.value = def.biayaKursus;
    }
  });

  function statusBadgeClass(status) {
    if (status === 'Aktif') return 'status-badge--aktif';
    if (status === 'Cuti') return 'status-badge--cuti';
    return 'status-badge--nonaktif';
  }

  function payBadgeClass(statusBayar) {
    if (statusBayar === 'Lunas') return 'pay-badge--lunas';
    if (statusBayar === 'Sebagian') return 'pay-badge--sebagian';
    return 'pay-badge--belum';
  }

  function renderTable() {
    const query = searchInput.value.trim().toLowerCase();
    const allStudents = getStudents();
    const filtered = allStudents.filter((s) => {
      if (!query) return true;
      return (
        s.nama.toLowerCase().includes(query) ||
        s.nim.toLowerCase().includes(query) ||
        s.kelas.toLowerCase().includes(query) ||
        String(s.tentor || '').toLowerCase().includes(query)
      );
    });

    countLabel.textContent = `Menampilkan ${filtered.length} siswa`;

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="9">
            <div class="empty-state">
              <div class="empty-state__title">Data siswa tidak ditemukan</div>
              <div>Coba ubah kata kunci pencarian atau tambahkan siswa baru.</div>
            </div>
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered
      .map(
        (s) => `
        <tr>
          <td class="cell-code">${escapeHTML(s.nim)}</td>
          <td>
            <div class="cell-strong">${escapeHTML(s.nama)}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${escapeHTML(s.jenisKelamin)}</div>
          </td>
          <td>${escapeHTML(s.telepon)}</td>
          <td>
            <div class="cell-strong" style="font-weight: 600;">${escapeHTML(s.kelas)}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${escapeHTML(s.level)}</div>
          </td>
          <td>
            <div>${escapeHTML(s.tentor || '-')}</div>
            <div style="font-size: 11.5px; color: var(--text-muted);">${escapeHTML(s.jadwalRingkas || '-')}</div>
          </td>
          <td>
            <div class="cell-code">${escapeHTML(formatRupiah(s.biayaKursus))}</div>
            <div style="font-size: 11.5px; color: var(--text-muted);">Dibayar: ${escapeHTML(formatRupiah(s.sudahDibayar))}</div>
          </td>
          <td>
            <span class="pay-badge ${payBadgeClass(s.statusBayar)}">${escapeHTML(s.statusBayar || 'Belum Lunas')}</span>
          </td>
          <td>
            <span class="status-badge ${statusBadgeClass(s.status)}">${escapeHTML(s.status)}</span>
          </td>
          <td>
            <div class="actions-cell">
              <button
                type="button"
                class="btn-icon"
                data-action="edit"
                data-id="${escapeHTML(s.id)}"
                title="Edit ${escapeHTML(s.nama)}"
                aria-label="Edit ${escapeHTML(s.nama)}"
              >
                ${ICONS.edit}
              </button>
              <button
                type="button"
                class="btn-icon btn-icon--danger"
                data-action="delete"
                data-id="${escapeHTML(s.id)}"
                title="Hapus ${escapeHTML(s.nama)}"
                aria-label="Hapus ${escapeHTML(s.nama)}"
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

  function openAddModal() {
    const def = CLASS_DEFAULTS['Kids Starter A'];
    idField.value = '';
    modalTitle.textContent = 'Tambah Data Siswa';
    nimField.value = generateNextNIM();
    namaField.value = '';
    genderField.value = 'Perempuan';
    teleponField.value = '';
    kelasField.value = 'Kids Starter A';
    levelField.value = def.level;
    tentorField.value = def.tentor;
    jadwalField.value = def.jadwalRingkas;
    biayaField.value = def.biayaKursus;
    dibayarField.value = 0;
    periodeField.value = 'November 2026';
    statusField.value = 'Aktif';
    modalBackdrop.classList.add('is-open');
    setTimeout(() => namaField.focus(), 50);
  }

  function openEditModal(student) {
    idField.value = student.id;
    modalTitle.textContent = 'Edit Data Siswa';
    nimField.value = student.nim;
    namaField.value = student.nama;
    genderField.value = student.jenisKelamin;
    teleponField.value = student.telepon;

    if (![...kelasField.options].some((o) => o.value === student.kelas)) {
      kelasField.add(new Option(student.kelas, student.kelas));
    }
    kelasField.value = student.kelas;
    levelField.value = student.level;
    tentorField.value = student.tentor || '';
    jadwalField.value = student.jadwalRingkas || '';
    biayaField.value = student.biayaKursus || 0;
    dibayarField.value = student.sudahDibayar || 0;
    periodeField.value = student.periodeBayar || 'November 2026';
    statusField.value = student.status;
    modalBackdrop.classList.add('is-open');
    setTimeout(() => namaField.focus(), 50);
  }

  function closeStudentModal() {
    modalBackdrop.classList.remove('is-open');
  }

  function openDeleteModal(student) {
    pendingDeleteId = student.id;
    deleteNameEl.textContent = `${student.nama} (${student.nim})`;
    deleteBackdrop.classList.add('is-open');
  }

  function closeDeleteModal() {
    pendingDeleteId = null;
    deleteBackdrop.classList.remove('is-open');
  }

  searchInput.addEventListener('input', renderTable);
  document.getElementById('btn-add-student').addEventListener('click', openAddModal);
  document.getElementById('btn-close-student-modal').addEventListener('click', closeStudentModal);
  document.getElementById('btn-cancel-student-modal').addEventListener('click', closeStudentModal);
  document.getElementById('btn-close-delete-student').addEventListener('click', closeDeleteModal);
  document.getElementById('btn-cancel-delete-student').addEventListener('click', closeDeleteModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeStudentModal();
  });
  deleteBackdrop.addEventListener('click', (e) => {
    if (e.target === deleteBackdrop) closeDeleteModal();
  });

  studentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      nim: nimField.value,
      nama: namaField.value,
      jenisKelamin: genderField.value,
      telepon: teleponField.value,
      kelas: kelasField.value,
      level: levelField.value,
      tentor: tentorField.value,
      jadwalRingkas: jadwalField.value,
      biayaKursus: Number(biayaField.value) || 0,
      sudahDibayar: Number(dibayarField.value) || 0,
      periodeBayar: periodeField.value,
      status: statusField.value
    };

    if (idField.value) {
      updateStudent(idField.value, payload);
      showToast('Data siswa berhasil diperbarui');
    } else {
      addStudent(payload);
      showToast('Data siswa baru berhasil ditambahkan');
    }

    closeStudentModal();
    renderTable();
  });

  tableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const id = btn.getAttribute('data-id');
    const action = btn.getAttribute('data-action');
    const student = getStudents().find((s) => s.id === id);
    if (!student) return;

    if (action === 'edit') {
      openEditModal(student);
    } else if (action === 'delete') {
      openDeleteModal(student);
    }
  });

  document.getElementById('btn-confirm-delete-student').addEventListener('click', () => {
    if (!pendingDeleteId) return;
    deleteStudent(pendingDeleteId);
    closeDeleteModal();
    renderTable();
    showToast('Data siswa berhasil dihapus', 'danger');
  });

  renderTable();
})();
