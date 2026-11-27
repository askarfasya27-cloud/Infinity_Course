/* ==========================================================================
   Infinity Course — Owner App Shell Navigation (Tanpa Login)
   ========================================================================== */

(function (global) {
  'use strict';

  const { OWNER_PROFILE, getBrandLogoHTML, ICONS, escapeHTML } = global.InfinityStore;

  function initAppShell(activeKey) {
    const navItems = [
      { key: 'dashboard', label: 'Dashboard', href: 'dashboard.html', icon: ICONS.dashboard },
      { key: 'siswa', label: 'Pencatatan Data Siswa', href: 'siswa.html', icon: ICONS.students },
      { key: 'jadwal', label: 'Rekap Jadwal', href: 'jadwal.html', icon: ICONS.calendar },
      { key: 'pembayaran', label: 'Tentor & Pembayaran', href: 'pembayaran.html', icon: ICONS.wallet }
    ];

    const sidebarMount = document.getElementById('app-sidebar');
    if (sidebarMount) {
      sidebarMount.innerHTML = `
        <div>
          <div class="sidebar__brand">
            <a href="index.html" title="Lihat Katalog / Company Profile">
              ${getBrandLogoHTML({ variant: 'horizontal', context: 'sidebar' })}
            </a>
          </div>
          <nav class="sidebar__nav" aria-label="Menu Owner">
            ${navItems
              .map(
                (item) => `
              <a href="${item.href}" class="sidebar__link ${item.key === activeKey ? 'is-active' : ''}">
                ${item.icon}
                <span>${item.label}</span>
              </a>
            `
              )
              .join('')}
          </nav>
        </div>
        <div class="sidebar__footer">
          <div class="owner-badge">
            <div class="owner-avatar">${escapeHTML(OWNER_PROFILE.initials)}</div>
            <div>
              <div class="owner-info__name">${escapeHTML(OWNER_PROFILE.name)}</div>
              <div class="owner-info__role">${escapeHTML(OWNER_PROFILE.role)}</div>
            </div>
          </div>
          <a href="index.html" class="btn btn--outline btn--full" style="height: 38px; padding: 0 12px;">
            ${ICONS.home}
            <span>Lihat Company Profile</span>
          </a>
        </div>
      `;
    }

    const mobileTopbar = document.getElementById('mobile-topbar');
    if (mobileTopbar) {
      mobileTopbar.innerHTML = `
        <a href="dashboard.html">${getBrandLogoHTML({ variant: 'horizontal', context: 'mobile' })}</a>
        <button type="button" id="btn-mobile-menu" class="btn-icon" aria-label="Buka Menu">
          ${ICONS.menu}
        </button>
      `;
    }

    const backdrop = document.getElementById('sidebar-backdrop');
    const menuBtn = document.getElementById('btn-mobile-menu');

    function closeDrawer() {
      if (sidebarMount) sidebarMount.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
    }

    if (menuBtn && sidebarMount) {
      menuBtn.addEventListener('click', () => {
        sidebarMount.classList.toggle('is-open');
        if (backdrop) backdrop.classList.toggle('is-open');
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeDrawer);
    }

    return OWNER_PROFILE;
  }

  global.InfinityShell = { initAppShell };
})(window);
