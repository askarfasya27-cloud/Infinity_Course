/* ==========================================================================
   Infinity Course — Data Store, Brand Logo & UI Helpers
   (Tanpa Login — Katalog/Company Profile + Dashboard Owner)
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    STUDENTS: 'infinity_course_students_v2',
    SCHEDULES: 'infinity_course_schedules_v2',
    TUTORS: 'infinity_course_tutors_v2',
    REMINDERS: 'infinity_course_reminders_v2'
  };

  const OWNER_PROFILE = {
    name: 'Rina Wijaya',
    initials: 'RW',
    role: 'Owner'
  };

  const INITIAL_STUDENTS = [
    {
      id: 'stu-1',
      nim: 'INF-2026-001',
      nama: 'Nadia Kusuma',
      jenisKelamin: 'Perempuan',
      telepon: '0812-3456-7890',
      kelas: 'Speaking Club A',
      level: 'Intermediate (B1)',
      tentor: 'Ms. Clara Wijaya',
      jadwalRingkas: 'Senin & Kamis, 15:30 - 17:00',
      biayaKursus: 650000,
      sudahDibayar: 650000,
      statusBayar: 'Lunas',
      periodeBayar: 'November 2026',
      status: 'Aktif',
      isNew: false
    },
    {
      id: 'stu-2',
      nim: 'INF-2026-002',
      nama: 'Rafi Pratama',
      jenisKelamin: 'Laki-laki',
      telepon: '0813-9876-5432',
      kelas: 'Teen Grammar B',
      level: 'Elementary (A2)',
      tentor: 'Mr. Daniel Hartono',
      jadwalRingkas: 'Selasa, 16:00 - 17:30',
      biayaKursus: 550000,
      sudahDibayar: 550000,
      statusBayar: 'Lunas',
      periodeBayar: 'November 2026',
      status: 'Aktif',
      isNew: false
    },
    {
      id: 'stu-3',
      nim: 'INF-2026-003',
      nama: 'Aulia Zahra',
      jenisKelamin: 'Perempuan',
      telepon: '0856-1122-3344',
      kelas: 'Kids Starter A',
      level: 'Beginner (A1)',
      tentor: 'Ms. Sarah Amelia',
      jadwalRingkas: 'Senin & Jumat, 16:00 - 17:30',
      biayaKursus: 450000,
      sudahDibayar: 250000,
      statusBayar: 'Sebagian',
      periodeBayar: 'November 2026',
      status: 'Aktif',
      isNew: false
    },
    {
      id: 'stu-4',
      nim: 'INF-2026-004',
      nama: 'Dimas Saputra',
      jenisKelamin: 'Laki-laki',
      telepon: '0819-4455-6677',
      kelas: 'TOEFL Prep C',
      level: 'Upper-Int (B2)',
      tentor: 'Mr. Kevin Santoso',
      jadwalRingkas: 'Rabu & Sabtu, 18:30 - 20:00',
      biayaKursus: 850000,
      sudahDibayar: 850000,
      statusBayar: 'Lunas',
      periodeBayar: 'November 2026',
      status: 'Aktif',
      isNew: false
    },
    {
      id: 'stu-5',
      nim: 'INF-2026-005',
      nama: 'Keisha Putri',
      jenisKelamin: 'Perempuan',
      telepon: '0821-7788-9900',
      kelas: 'Speaking Club A',
      level: 'Intermediate (B1)',
      tentor: 'Ms. Clara Wijaya',
      jadwalRingkas: 'Senin & Kamis, 15:30 - 17:00',
      biayaKursus: 650000,
      sudahDibayar: 0,
      statusBayar: 'Belum Lunas',
      periodeBayar: 'November 2026',
      status: 'Aktif',
      isNew: false
    },
    {
      id: 'stu-6',
      nim: 'INF-2026-006',
      nama: 'Farhan Ramadhan',
      jenisKelamin: 'Laki-laki',
      telepon: '0817-2233-4455',
      kelas: 'Teen Grammar B',
      level: 'Elementary (A2)',
      tentor: 'Mr. Daniel Hartono',
      jadwalRingkas: 'Selasa, 16:00 - 17:30',
      biayaKursus: 550000,
      sudahDibayar: 0,
      statusBayar: 'Belum Lunas',
      periodeBayar: 'November 2026',
      status: 'Cuti',
      isNew: false
    },
    {
      id: 'stu-7',
      nim: 'INF-2026-007',
      nama: 'Salsabila Maharani',
      jenisKelamin: 'Perempuan',
      telepon: '0815-6677-8899',
      kelas: 'TOEFL Prep C',
      level: 'Upper-Int (B2)',
      tentor: 'Mr. Kevin Santoso',
      jadwalRingkas: 'Rabu & Sabtu, 18:30 - 20:00',
      biayaKursus: 850000,
      sudahDibayar: 850000,
      statusBayar: 'Lunas',
      periodeBayar: 'November 2026',
      status: 'Aktif',
      isNew: true
    },
    {
      id: 'stu-8',
      nim: 'INF-2026-008',
      nama: 'Bintang Mahendra',
      jenisKelamin: 'Laki-laki',
      telepon: '0852-3344-5566',
      kelas: 'Kids Starter A',
      level: 'Beginner (A1)',
      tentor: 'Ms. Sarah Amelia',
      jadwalRingkas: 'Senin & Jumat, 16:00 - 17:30',
      biayaKursus: 450000,
      sudahDibayar: 0,
      statusBayar: 'Belum Lunas',
      periodeBayar: 'November 2026',
      status: 'Nonaktif',
      isNew: true
    }
  ];

  const INITIAL_SCHEDULES = [
    {
      id: 'sch-1',
      kelas: 'Speaking Club A',
      guru: 'Ms. Clara Wijaya',
      hari: 'Senin',
      tanggalISO: '2026-11-24',
      jamMulai: '15:30',
      jamSelesai: '17:00',
      level: 'Intermediate (B1)',
      keterangan: 'Tatap Muka - Ruang 1'
    },
    {
      id: 'sch-2',
      kelas: 'Kids Starter A',
      guru: 'Ms. Sarah Amelia',
      hari: 'Senin',
      tanggalISO: '2026-11-24',
      jamMulai: '16:00',
      jamSelesai: '17:30',
      level: 'Beginner (A1)',
      keterangan: 'Tatap Muka - Ruang 2'
    },
    {
      id: 'sch-3',
      kelas: 'Teen Grammar B',
      guru: 'Mr. Daniel Hartono',
      hari: 'Selasa',
      tanggalISO: '2026-11-25',
      jamMulai: '16:00',
      jamSelesai: '17:30',
      level: 'Elementary (A2)',
      keterangan: 'Tatap Muka - Ruang 1'
    },
    {
      id: 'sch-4',
      kelas: 'TOEFL Prep C',
      guru: 'Mr. Kevin Santoso',
      hari: 'Rabu',
      tanggalISO: '2026-11-26',
      jamMulai: '18:30',
      jamSelesai: '20:00',
      level: 'Upper-Int (B2)',
      keterangan: 'Online - Zoom'
    },
    {
      id: 'sch-5',
      kelas: 'Speaking Club A',
      guru: 'Ms. Clara Wijaya',
      hari: 'Kamis',
      tanggalISO: '2026-11-27',
      jamMulai: '15:30',
      jamSelesai: '17:00',
      level: 'Intermediate (B1)',
      keterangan: 'Tatap Muka - Ruang 1'
    },
    {
      id: 'sch-6',
      kelas: 'Kids Starter A',
      guru: 'Ms. Sarah Amelia',
      hari: 'Jumat',
      tanggalISO: '2026-11-28',
      jamMulai: '15:00',
      jamSelesai: '16:30',
      level: 'Beginner (A1)',
      keterangan: 'Tatap Muka - Ruang 2'
    },
    {
      id: 'sch-7',
      kelas: 'Private - Nadia Kusuma',
      guru: 'Ms. Clara Wijaya',
      hari: 'Sabtu',
      tanggalISO: '2026-11-29',
      jamMulai: '09:30',
      jamSelesai: '11:00',
      level: 'Intermediate (B1)',
      keterangan: 'Tatap Muka - Ruang 3'
    },
    {
      id: 'sch-8',
      kelas: 'TOEFL Prep C',
      guru: 'Mr. Kevin Santoso',
      hari: 'Sabtu',
      tanggalISO: '2026-11-29',
      jamMulai: '13:00',
      jamSelesai: '14:30',
      level: 'Upper-Int (B2)',
      keterangan: 'Tatap Muka - Ruang 1'
    }
  ];

  const INITIAL_TUTORS = [
    {
      id: 'tut-1',
      nama: 'Ms. Clara Wijaya',
      spesialisasi: 'Speaking & Conversation (B1)',
      kelasDiampu: 'Speaking Club A, Private',
      telepon: '0811-2233-4455',
      status: 'Aktif'
    },
    {
      id: 'tut-2',
      nama: 'Ms. Sarah Amelia',
      spesialisasi: 'Kids English & Phonics (A1)',
      kelasDiampu: 'Kids Starter A',
      telepon: '0812-3344-5566',
      status: 'Aktif'
    },
    {
      id: 'tut-3',
      nama: 'Mr. Daniel Hartono',
      spesialisasi: 'Teen Grammar & Reading (A2)',
      kelasDiampu: 'Teen Grammar B',
      telepon: '0813-4455-6677',
      status: 'Aktif'
    },
    {
      id: 'tut-4',
      nama: 'Mr. Kevin Santoso',
      spesialisasi: 'TOEFL & Academic Prep (B2)',
      kelasDiampu: 'TOEFL Prep C',
      telepon: '0815-5566-7788',
      status: 'Aktif'
    }
  ];

  const INITIAL_REMINDERS = [
    {
      id: 'rem-1',
      text: 'Follow up pelunasan SPP November untuk Keisha Putri (INF-2026-005)',
      tag: 'Pembayaran',
      done: false
    },
    {
      id: 'rem-2',
      text: 'Konfirmasi sisa cicilan Aulia Zahra (INF-2026-003) ke orang tua',
      tag: 'Pembayaran',
      done: false
    },
    {
      id: 'rem-3',
      text: 'Siapkan link Zoom TOEFL Prep C bersama Mr. Kevin Santoso',
      tag: 'Jadwal',
      done: false
    }
  ];

  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  const CLASS_DEFAULTS = {
    'Kids Starter A': {
      level: 'Beginner (A1)',
      tentor: 'Ms. Sarah Amelia',
      jadwalRingkas: 'Senin & Jumat, 16:00 - 17:30',
      biayaKursus: 450000
    },
    'Teen Grammar B': {
      level: 'Elementary (A2)',
      tentor: 'Mr. Daniel Hartono',
      jadwalRingkas: 'Selasa, 16:00 - 17:30',
      biayaKursus: 550000
    },
    'Speaking Club A': {
      level: 'Intermediate (B1)',
      tentor: 'Ms. Clara Wijaya',
      jadwalRingkas: 'Senin & Kamis, 15:30 - 17:00',
      biayaKursus: 650000
    },
    'TOEFL Prep C': {
      level: 'Upper-Int (B2)',
      tentor: 'Mr. Kevin Santoso',
      jadwalRingkas: 'Rabu & Sabtu, 18:30 - 20:00',
      biayaKursus: 850000
    },
    'Private Class': {
      level: 'Intermediate (B1)',
      tentor: 'Ms. Clara Wijaya',
      jadwalRingkas: 'Sabtu, 09:30 - 11:00',
      biayaKursus: 950000
    }
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
      }
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // ignore
    }
  }

  function computePaymentStatus(biaya, dibayar) {
    const total = Number(biaya) || 0;
    const paid = Number(dibayar) || 0;
    if (total > 0 && paid >= total) return 'Lunas';
    if (paid > 0 && paid < total) return 'Sebagian';
    return 'Belum Lunas';
  }

  // Students CRUD & NIM Lookup
  function getStudents() {
    return readStorage(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS);
  }

  function saveStudents(list) {
    writeStorage(STORAGE_KEYS.STUDENTS, list);
  }

  function findStudentByNIM(nimCode) {
    const clean = String(nimCode || '').trim().toUpperCase();
    if (!clean) return null;
    return getStudents().find((s) => String(s.nim || '').toUpperCase() === clean) || null;
  }

  function generateNextNIM() {
    const students = getStudents();
    let maxNum = 0;
    students.forEach((s) => {
      const match = String(s.nim || '').match(/INF-\d{4}-(\d+)/);
      if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) maxNum = num;
      }
    });
    const next = String(maxNum + 1).padStart(3, '0');
    return `INF-2026-${next}`;
  }

  function addStudent(data) {
    const list = getStudents();
    const biaya = Number(data.biayaKursus) || 0;
    const dibayar = Number(data.sudahDibayar) || 0;
    const record = {
      id: 'stu-' + Date.now(),
      nim: (data.nim || generateNextNIM()).trim().toUpperCase(),
      nama: data.nama.trim(),
      jenisKelamin: data.jenisKelamin,
      telepon: data.telepon.trim(),
      kelas: data.kelas.trim(),
      level: data.level,
      tentor: (data.tentor || 'Ms. Clara Wijaya').trim(),
      jadwalRingkas: (data.jadwalRingkas || '-').trim(),
      biayaKursus: biaya,
      sudahDibayar: dibayar,
      statusBayar: computePaymentStatus(biaya, dibayar),
      periodeBayar: (data.periodeBayar || 'November 2026').trim(),
      status: data.status,
      isNew: true
    };
    list.push(record);
    saveStudents(list);
    return record;
  }

  function updateStudent(id, data) {
    const list = getStudents();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    const biaya = data.biayaKursus !== undefined ? Number(data.biayaKursus) : list[idx].biayaKursus;
    const dibayar = data.sudahDibayar !== undefined ? Number(data.sudahDibayar) : list[idx].sudahDibayar;

    list[idx] = {
      ...list[idx],
      nim: (data.nim !== undefined ? data.nim : list[idx].nim).trim().toUpperCase(),
      nama: (data.nama !== undefined ? data.nama : list[idx].nama).trim(),
      jenisKelamin: data.jenisKelamin !== undefined ? data.jenisKelamin : list[idx].jenisKelamin,
      telepon: (data.telepon !== undefined ? data.telepon : list[idx].telepon).trim(),
      kelas: (data.kelas !== undefined ? data.kelas : list[idx].kelas).trim(),
      level: data.level !== undefined ? data.level : list[idx].level,
      tentor: (data.tentor !== undefined ? data.tentor : list[idx].tentor).trim(),
      jadwalRingkas: (data.jadwalRingkas !== undefined ? data.jadwalRingkas : list[idx].jadwalRingkas).trim(),
      biayaKursus: biaya,
      sudahDibayar: dibayar,
      statusBayar: computePaymentStatus(biaya, dibayar),
      periodeBayar: (data.periodeBayar !== undefined ? data.periodeBayar : list[idx].periodeBayar).trim(),
      status: data.status !== undefined ? data.status : list[idx].status
    };
    saveStudents(list);
    return list[idx];
  }

  function deleteStudent(id) {
    const list = getStudents().filter((s) => s.id !== id);
    saveStudents(list);
    return list;
  }

  // Schedules CRUD
  function getSchedules() {
    return readStorage(STORAGE_KEYS.SCHEDULES, INITIAL_SCHEDULES);
  }

  function saveSchedules(list) {
    writeStorage(STORAGE_KEYS.SCHEDULES, list);
  }

  function addSchedule(data) {
    const list = getSchedules();
    const record = {
      id: 'sch-' + Date.now(),
      kelas: data.kelas.trim(),
      guru: data.guru.trim(),
      hari: data.hari || getHariID(data.tanggalISO),
      tanggalISO: data.tanggalISO,
      jamMulai: data.jamMulai,
      jamSelesai: data.jamSelesai,
      level: data.level,
      keterangan: data.keterangan.trim()
    };
    list.push(record);
    saveSchedules(list);
    return record;
  }

  function updateSchedule(id, data) {
    const list = getSchedules();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    list[idx] = {
      ...list[idx],
      kelas: data.kelas.trim(),
      guru: data.guru.trim(),
      hari: data.hari || getHariID(data.tanggalISO),
      tanggalISO: data.tanggalISO,
      jamMulai: data.jamMulai,
      jamSelesai: data.jamSelesai,
      level: data.level,
      keterangan: data.keterangan.trim()
    };
    saveSchedules(list);
    return list[idx];
  }

  function deleteSchedule(id) {
    const list = getSchedules().filter((s) => s.id !== id);
    saveSchedules(list);
    return list;
  }

  // Tutors CRUD
  function getTutors() {
    return readStorage(STORAGE_KEYS.TUTORS, INITIAL_TUTORS);
  }

  function saveTutors(list) {
    writeStorage(STORAGE_KEYS.TUTORS, list);
  }

  function addTutor(data) {
    const list = getTutors();
    const record = {
      id: 'tut-' + Date.now(),
      nama: data.nama.trim(),
      spesialisasi: data.spesialisasi.trim(),
      kelasDiampu: data.kelasDiampu.trim(),
      telepon: data.telepon.trim(),
      status: data.status || 'Aktif'
    };
    list.push(record);
    saveTutors(list);
    return record;
  }

  function deleteTutor(id) {
    const list = getTutors().filter((t) => t.id !== id);
    saveTutors(list);
    return list;
  }

  // Reminders CRUD (Remember feature for Dashboard Owner)
  function getReminders() {
    return readStorage(STORAGE_KEYS.REMINDERS, INITIAL_REMINDERS);
  }

  function saveReminders(list) {
    writeStorage(STORAGE_KEYS.REMINDERS, list);
  }

  function addReminder(text, tag = 'Catatan') {
    const list = getReminders();
    const item = {
      id: 'rem-' + Date.now(),
      text: text.trim(),
      tag,
      done: false
    };
    list.unshift(item);
    saveReminders(list);
    return item;
  }

  function toggleReminder(id) {
    const list = getReminders();
    const idx = list.findIndex((r) => r.id === id);
    if (idx !== -1) {
      list[idx].done = !list[idx].done;
      saveReminders(list);
    }
    return list;
  }

  function deleteReminder(id) {
    const list = getReminders().filter((r) => r.id !== id);
    saveReminders(list);
    return list;
  }

  // Date & Currency Formatting Helpers
  function parseISODate(iso) {
    if (!iso) return null;
    const parts = String(iso).split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function getHariID(iso) {
    const d = parseISODate(iso);
    if (!d) return 'Senin';
    return DAYS_ID[d.getDay()];
  }

  function formatTanggalShort(iso) {
    const d = parseISODate(iso);
    if (!d) return iso || '-';
    return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
  }

  function formatTanggalLong(dateObj) {
    const d = dateObj || new Date();
    return `${DAYS_ID[d.getDay()]}, ${d.getDate()} ${MONTHS_LONG[d.getMonth()]} ${d.getFullYear()}`;
  }

  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'success') {
    let container = document.getElementById('ic-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'ic-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(6px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  function getBrandLogoHTML(options = {}) {
    const { stacked = false, variant = stacked ? 'square' : 'horizontal', context = 'header' } = options;

    if (variant === 'square') {
      return `
        <div class="brand-logo brand-logo--square brand-logo--${context}">
          <img
            src="assets/logo-square.jpg"
            alt="INFINI.COURSE Private Tutoring"
            class="brand-logo__img brand-logo__img--square"
          />
        </div>
      `;
    }

    return `
      <div class="brand-logo brand-logo--horizontal brand-logo--${context}">
        <img
          src="assets/logo-horizontal.jpg"
          alt="INFINI.COURSE Private Tutoring"
          class="brand-logo__img brand-logo__img--horizontal"
        />
      </div>
    `;
  }

  const ICONS = {
    dashboard: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    students: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    calendar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    edit: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>',
    trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
  };

  global.InfinityStore = {
    OWNER_PROFILE,
    CLASS_DEFAULTS,
    getStudents,
    findStudentByNIM,
    addStudent,
    updateStudent,
    deleteStudent,
    generateNextNIM,
    computePaymentStatus,
    getSchedules,
    addSchedule,
    updateSchedule,
    deleteSchedule,
    getTutors,
    addTutor,
    deleteTutor,
    getReminders,
    addReminder,
    toggleReminder,
    deleteReminder,
    getHariID,
    formatTanggalShort,
    formatTanggalLong,
    formatRupiah,
    escapeHTML,
    showToast,
    getBrandLogoHTML,
    ICONS
  };
})(window);
