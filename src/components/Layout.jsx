import { useState } from 'react';
import { Outlet, useLocation, NavLink } from 'react-router-dom';
import Sidebar from './Sidebar';

const breadcrumbMap = {
  '/dashboard': ['Dashboard'],
  '/buku-tamu': ['Buku Tamu'],
  '/buku-tamu/tambah': ['Buku Tamu', 'Tambah Kunjungan'],
  '/pemandu': ['Pemandu'],
  '/pemandu/detail': ['Pemandu', 'Detail'],
  '/pemandu/form': ['Pemandu', 'Form'],
  '/penilaian': ['Penilaian'],
  '/penilaian/form': ['Penilaian', 'Form'],
  '/kuesioner': ['Kuesioner'],
  '/kuesioner/form': ['Kuesioner', 'Form'],
  '/kuesioner/jawaban': ['Kuesioner', 'Daftar Jawaban'],
  '/pertanyaan': ['Pertanyaan'],
  '/galeri': ['Album & Galeri'],
  '/galeri/gedung': ['Album & Galeri', 'Detail Gedung'],
  '/galeri/tambah': ['Album & Galeri', 'Tambah Foto'],
  '/sejarah-profil': ['Sejarah & Profil Istana'],
  '/banner': ['Banner'],
  '/tata-tertib': ['Tata Tertib'],
  '/tentang-istana': ['Tentang Istana'],
  '/media-sosial': ['Media Sosial'],
  '/pengaturan-sistem': ['Pengaturan Sistem'],
  '/pengguna': ['Pengguna'],
  '/cadangan-log': ['Cadangan & Log'],
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const crumbs = breadcrumbMap[location.pathname] || [location.pathname.slice(1)];

  return (
    <div className="min-h-screen flex bg-[#F5F7FA] text-on-surface font-body-sm selection:bg-primary-container selection:text-white">
      {/* Overlay */}
      {!sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav
        className="fixed left-0 top-0 h-full w-[240px] flex flex-col overflow-y-auto bg-white border-r border-[#E5E7EB] z-50"
        style={{
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.25s ease',
        }}
      >
        <Sidebar />
      </nav>

      {/* Main content */}
      <div
        className="flex-1 flex flex-col min-h-screen"
        style={{
          marginLeft: sidebarOpen ? '240px' : '0px',
          transition: 'margin-left 0.25s ease',
        }}
      >
        {/* Topbar */}
        <header className="bg-white border-b border-[#E5E7EB] flex justify-between items-center px-6 h-[64px] z-40 sticky top-0 w-full">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#6B7280] hover:bg-[#F3F4F6] transition-colors flex-shrink-0"
              aria-label="Toggle Sidebar"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
            {/* Breadcrumb */}
            <NavLink
              to="/buku-tamu"
              className="hover:text-[#C9A84C] cursor-pointer transition-colors text-[#6B7280] text-[14px]"
            >
              Dashboard
            </NavLink>
            {crumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-[#6B7280]">chevron_right</span>
                <span
                  className={
                    i === crumbs.length - 1
                      ? 'text-[#C9A84C] font-bold text-[13px]'
                      : 'text-[#6B7280] text-[14px] hover:text-[#C9A84C] cursor-pointer transition-colors'
                  }
                >
                  {crumb}
                </span>
              </span>
            ))}
          </div>

          {/* Right: notifications + avatar */}
          <div className="flex items-center gap-4">
            <button className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center text-white text-[13px] font-bold">
              NA
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="w-full bg-white border-t border-[#E5E7EB] py-4 px-8 flex flex-col md:flex-row justify-between items-center gap-2 text-[13px] text-[#6B7280]">
          <span>© 2024 Istana Kepresidenan Cipanas. Semua hak dilindungi.</span>
          <span className="font-mono text-[12px] text-[#9CA3AF]">v1.0.0</span>
        </footer>
      </div>
    </div>
  );
}
