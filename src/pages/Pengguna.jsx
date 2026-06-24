const USERS = [
  { id: '01', initials: 'NA', name: 'Neni Aprilianti', email: 'neni@istanacipanas.go.id',  role: 'Super Admin',      created: '1 Jan 2024',  lastLogin: 'Hari ini · 14:35' },
  { id: '02', initials: 'BS', name: 'Budi Santoso',    email: 'budi@istanacipanas.go.id',  role: 'Admin Konten',     created: '5 Mar 2024',  lastLogin: 'Kemarin' },
  { id: '03', initials: 'DR', name: 'Dewi Rahayu',     email: 'dewi@istanacipanas.go.id',  role: 'Admin Kunjungan',  created: '10 Jun 2024', lastLogin: '3 hari lalu' },
];

const ROLE_INFO = {
  'Super Admin':     'Akses penuh ke semua fitur, pengaturan, dan manajemen pengguna.',
  'Admin Konten':    'Dapat mengelola galeri, banner, sejarah, tata tertib, dan tentang istana.',
  'Admin Kunjungan': 'Dapat mengelola buku tamu, pemandu, penilaian, dan kuesioner.',
};

function Avatar({ initials, size = 'md' }) {
  const cls = size === 'sm'
    ? 'w-7 h-7 text-[11px]'
    : 'w-8 h-8 text-[12px]';
  return (
    <div className={`${cls} rounded-full bg-[#C9A84C] flex items-center justify-center text-white font-bold flex-shrink-0`}>
      {initials}
    </div>
  );
}

function RoleBadge({ role }) {
  if (role === 'Super Admin')
    return <span className="inline-flex px-3 py-1 bg-[#C9A84C] text-white text-[11px] font-bold rounded-full whitespace-nowrap">{role}</span>;
  if (role === 'Admin Konten')
    return <span className="inline-flex px-3 py-1 border border-[#C9A84C] text-[#C9A84C] text-[11px] font-semibold rounded-full whitespace-nowrap">{role}</span>;
  return <span className="inline-flex px-3 py-1 bg-gray-100 text-gray-500 text-[11px] font-semibold rounded-full whitespace-nowrap">{role}</span>;
}

export default function Pengguna() {
  return (
    <div className="p-6 md:p-8">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-[24px] font-bold text-[#111827]">Pengguna</h1>
          <p className="text-[14px] text-[#6B7280] mt-1">Kelola akun pengguna sistem admin Istana Cipanas.</p>
        </div>
        <button className="h-[40px] px-5 bg-[#C9A84C] text-white font-bold text-[13px] rounded-lg flex items-center gap-2 hover:bg-[#b59542] transition-colors shadow-sm">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Tambah Pengguna
        </button>
      </div>

      {/* Tabel Pengguna */}
      <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-gray-200 text-[#6B7280] text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3 px-5 w-12">NO.</th>
                <th className="py-3 px-5">NAMA</th>
                <th className="py-3 px-5">EMAIL</th>
                <th className="py-3 px-5">ROLE</th>
                <th className="py-3 px-5">DIBUAT</th>
                <th className="py-3 px-5">TERAKHIR MASUK</th>
                <th className="py-3 px-5 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {USERS.map(u => (
                <tr key={u.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-4 px-5 text-[#9CA3AF] text-[13px]">{u.id}</td>
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <Avatar initials={u.initials} />
                      <span className="font-semibold text-[14px] text-[#111827]">{u.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-[13px] text-[#6B7280]">{u.email}</td>
                  <td className="py-4 px-5"><RoleBadge role={u.role} /></td>
                  <td className="py-4 px-5 text-[13px] text-[#6B7280]">{u.created}</td>
                  <td className="py-4 px-5 text-[13px] text-[#6B7280]">{u.lastLogin}</td>
                  <td className="py-4 px-5">
                    <div className="flex items-center justify-end gap-1">
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#C9A84C] transition-colors" title="Edit">
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#C9A84C] transition-colors" title="Reset Password">
                        <span className="material-symbols-outlined text-[18px]">key</span>
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6B7280] hover:bg-red-50 hover:text-red-500 transition-colors" title="Hapus">
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Tambah / Edit */}
      <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border-t-[3px] border-t-[#C9A84C] max-w-[500px]">
        <div className="px-6 py-4 border-b border-[#F3F4F6]">
          <h2 className="font-bold text-[15px] text-[#111827]">Tambah / Edit Pengguna</h2>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4">
          {[
            { label: 'Nama',                type: 'text' },
            { label: 'Email',               type: 'email' },
            { label: 'Password',            type: 'password' },
            { label: 'Konfirmasi Password', type: 'password' },
          ].map(f => (
            <div key={f.label}>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">
                {f.label} <span className="text-red-500">*</span>
              </label>
              <input
                type={f.type}
                className="w-full h-[40px] px-3 border border-[#E5E7EB] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C]"
              />
            </div>
          ))}
          <div>
            <label className="block text-[12px] font-semibold text-[#374151] mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <select className="w-full h-[40px] px-3 border border-[#E5E7EB] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] bg-white">
              <option>Super Admin</option>
              <option>Admin Konten</option>
              <option>Admin Kunjungan</option>
            </select>
            <div className="mt-2 p-3 bg-[#F9FAFB] rounded-lg border border-[#F3F4F6]">
              <p className="text-[12px] text-[#6B7280]">
                <span className="font-semibold text-[#374151]">Super Admin</span> — {ROLE_INFO['Super Admin']}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#F3F4F6]">
          <button className="h-[40px] px-5 border border-[#E5E7EB] text-[#6B7280] text-[13px] font-semibold rounded-lg hover:bg-[#F9FAFB] transition-colors">
            Batal
          </button>
          <button className="h-[40px] px-6 bg-[#C9A84C] text-white font-bold text-[13px] rounded-lg hover:bg-[#b59542] transition-colors">
            Simpan Pengguna
          </button>
        </div>
      </div>
    </div>
  );
}
