import { NavLink, useNavigate } from 'react-router-dom';

const navItems = [
  { label: 'Dashboard', icon: 'dashboard', to: null },
];

const groups = [
  {
    label: 'Data Kunjungan',
    items: [
      { label: 'Buku Tamu', icon: 'book', to: '/buku-tamu' },
      { label: 'Pemandu', icon: 'person_pin', to: '/pemandu' },
      { label: 'Penilaian', icon: 'star', to: '/penilaian' },
      { label: 'Kuesioner', icon: 'description', to: '/kuesioner' },
      { label: 'Pertanyaan', icon: 'quiz', to: '/pertanyaan' },
    ],
  },
  {
    label: 'Konten',
    items: [
      { label: 'Album & Galeri', icon: 'photo_library', to: '/galeri' },
      { label: 'Banner', icon: 'ad_units', to: '/banner' },
      { label: 'Sejarah & Profil Istana', icon: 'history', to: '/sejarah-profil' },
      { label: 'Tata Tertib', icon: 'gavel', to: '/tata-tertib' },
      { label: 'Tentang Istana', icon: 'info', to: '/tentang-istana' },
    ],
  },
  {
    label: 'Pengaturan',
    items: [
      { label: 'Media Sosial',      icon: 'share',        to: '/media-sosial' },
      { label: 'Pengaturan Sistem', icon: 'settings',     to: '/pengaturan-sistem' },
      { label: 'Pengguna',          icon: 'group',        to: '/pengguna' },
      { label: 'Cadangan & Log',    icon: 'backup_table', to: '/cadangan-log' },
    ],
  },
];

const linkBase =
  'flex items-center h-[42px] px-3 gap-[10px] rounded-lg transition-colors';
const linkActive =
  'bg-[rgba(201,168,76,0.10)] border-l-[3px] border-[#C9A84C]';
const linkInactive = 'hover:bg-[#F9F9F9]';

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="px-4 pt-6 pb-5 flex flex-col items-center border-b border-[#E5E7EB]">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C9A84C] to-[#a8863c] flex items-center justify-center mb-3 shadow-sm">
          <span className="material-symbols-outlined text-white text-[22px]">account_balance</span>
        </div>
        <p className="text-[16px] font-bold text-[#1A1A1A] tracking-widest leading-none">ISTANA</p>
        <p className="text-[9px] font-semibold text-[#C9A84C] tracking-[0.22em] mt-1 text-center leading-snug uppercase">
          Kepresidenan Cipanas
        </p>
        <p className="text-[11px] text-[#9CA3AF] mt-2.5">Super Admin</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto sidebar-scroll py-3 flex flex-col gap-0.5">
        <div className="px-4 py-4 flex flex-col gap-6">
          {/* Dashboard link */}
          <div className="flex flex-col gap-1">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : linkInactive}`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`material-symbols-outlined text-[18px] ${isActive ? 'text-[#C9A84C]' : 'text-[#374151]'}`}>dashboard</span>
                  <span className={`text-[13px] ${isActive ? 'text-[#C9A84C] font-bold' : 'text-[#374151] font-medium'}`}>Dashboard</span>
                </>
              )}
            </NavLink>
          </div>

          {groups.map((group) => (
            <div key={group.label} className="flex flex-col gap-1">
              <p className="text-[10px] font-bold text-[#9CA3AF] uppercase px-3 mb-1">
                {group.label}
              </p>
              {group.items.map((item) =>
                item.to ? (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `${linkBase} ${isActive ? linkActive : linkInactive}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`material-symbols-outlined ${isActive ? 'fill' : ''} text-[18px] ${isActive ? 'text-[#C9A84C]' : 'text-[#374151]'}`}
                        >
                          {item.icon}
                        </span>
                        <span
                          className={`text-[13px] ${isActive ? 'text-[#C9A84C] font-bold' : 'text-[#374151]'}`}
                        >
                          {item.label}
                        </span>
                      </>
                    )}
                  </NavLink>
                ) : (
                  <button
                    key={item.label}
                    className={`${linkBase} ${linkInactive} w-full text-left`}
                  >
                    <span className="material-symbols-outlined text-[18px] text-[#374151]">
                      {item.icon}
                    </span>
                    <span className="text-[13px] text-[#374151]">{item.label}</span>
                  </button>
                )
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-[#E5E7EB] mt-auto">
        <button
          onClick={() => navigate('/login')}
          className="w-full h-[40px] flex items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] hover:bg-[#F9F9F9] transition-colors"
        >
          <span className="material-symbols-outlined text-[20px] text-[#C9A84C]">logout</span>
          <span className="text-[13px] font-bold text-[#374151] uppercase">Keluar</span>
        </button>
      </div>
    </div>
  );
}
