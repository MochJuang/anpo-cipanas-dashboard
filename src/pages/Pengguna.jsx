import { useState } from 'react';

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

function Avatar({ initials }) {
  return (
    <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center text-white text-[12px] font-bold flex-shrink-0">
      {initials}
    </div>
  );
}

function RoleBadge({ role }) {
  if (role === 'Super Admin')
    return <span className="inline-flex px-3 py-1 bg-[#C9A84C] text-white text-[11px] font-bold rounded-full whitespace-nowrap">{role}</span>;
  if (role === 'Admin Konten')
    return <span className="inline-flex px-3 py-1 border border-[#C9A84C] text-[#C9A84C] text-[11px] font-semibold rounded-full whitespace-nowrap">{role}</span>;
  return <span className="inline-flex px-3 py-1 bg-[#F3F4F6] text-[#6B7280] text-[11px] font-semibold rounded-full whitespace-nowrap">{role}</span>;
}

function Modal({ user, onClose }) {
  const [role, setRole] = useState(user?.role ?? 'Super Admin');
  const isEdit = !!user;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-[480px] mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB]">
          <h2 className="text-[15px] font-bold text-[#1A1A1A]">{isEdit ? 'Edit Pengguna' : 'Tambah Pengguna'}</h2>
          <button onClick={onClose} className="text-[#9CA3AF] hover:text-[#374151] p-1 transition-colors">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-4">
          {[
            { label: 'Nama Lengkap', type: 'text',     def: user?.name  },
            { label: 'Email',        type: 'email',    def: user?.email },
            { label: 'Password',     type: 'password', def: ''          },
            { label: 'Konfirmasi Password', type: 'password', def: '' },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-[12px] font-semibold text-[#374151] mb-1">
                {f.label} <span className="text-red-500">*</span>
              </label>
              <input
                type={f.type}
                defaultValue={f.def}
                className="w-full h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C]"
              />
            </div>
          ))}
          <div>
            <label className="block text-[12px] font-semibold text-[#374151] mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] bg-white"
            >
              {Object.keys(ROLE_INFO).map((r) => <option key={r}>{r}</option>)}
            </select>
            <div className="mt-2 p-3 bg-[#F9FAFB] rounded-lg border border-[#F3F4F6]">
              <p className="text-[12px] text-[#6B7280]">
                <span className="font-semibold text-[#374151]">{role}</span> — {ROLE_INFO[role]}
              </p>
            </div>
          </div>
        </div>
        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-[#E5E7EB]">
          <button onClick={onClose} className="h-10 px-5 border border-[#E5E7EB] text-[#6B7280] text-[13px] font-semibold rounded-lg hover:bg-[#F9FAFB] transition-colors">Batal</button>
          <button className="h-10 px-6 bg-[#C9A84C] hover:bg-[#b8973d] text-white font-bold text-[13px] rounded-lg transition-colors shadow-sm">
            {isEdit ? 'Simpan Perubahan' : 'Tambah Pengguna'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Pengguna() {
  const [modal, setModal] = useState(null);

  return (
    <div className="p-6 md:p-8">
      {modal !== null && <Modal user={modal === 'new' ? null : modal} onClose={() => setModal(null)} />}

      {/* Page Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Pengguna</h1>
          <p className="text-[13px] text-[#6B7280] mt-1">Kelola akun pengguna sistem admin Istana Cipanas.</p>
        </div>
        <button
          onClick={() => setModal('new')}
          className="h-10 px-5 bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] rounded-lg flex items-center gap-2 transition-colors shadow-sm flex-shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Tambah Pengguna
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm px-5 py-4 mb-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[18px]">search</span>
          <input
            className="w-full pl-10 pr-4 h-10 border border-[#E5E7EB] rounded-lg text-[13px] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none"
            placeholder="Cari nama atau email..."
            type="text"
          />
        </div>
        <select className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none">
          <option value="">Semua Role</option>
          <option value="super-admin">Super Admin</option>
          <option value="admin-konten">Admin Konten</option>
          <option value="admin-kunjungan">Admin Kunjungan</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#6B7280] text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3 px-5 w-12">No.</th>
                <th className="py-3 px-5">Nama</th>
                <th className="py-3 px-5">Email</th>
                <th className="py-3 px-5">Role</th>
                <th className="py-3 px-5">Dibuat</th>
                <th className="py-3 px-5">Terakhir Masuk</th>
                <th className="py-3 px-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {USERS.map((u) => (
                <tr key={u.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">{u.id}</td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <Avatar initials={u.initials} />
                      <span className="font-semibold text-[13px] text-[#1A1A1A]">{u.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280]">{u.email}</td>
                  <td className="py-3.5 px-5"><RoleBadge role={u.role} /></td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280]">{u.created}</td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280]">{u.lastLogin}</td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setModal(u)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#C9A84C] transition-colors"
                        title="Edit"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#C9A84C] transition-colors" title="Reset Password">
                        <span className="material-symbols-outlined text-[18px]">key</span>
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9CA3AF] hover:bg-red-50 hover:text-red-500 transition-colors" title="Hapus">
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#E5E7EB] flex justify-between items-center text-[12px] text-[#9CA3AF]">
          <span>Menampilkan 1–3 dari 3 pengguna</span>
          <div className="flex gap-1">
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280] disabled:opacity-40" disabled>«</button>
            <button className="px-2.5 py-1 border border-[#C9A84C] bg-[#C9A84C] text-white rounded font-semibold">1</button>
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280]">»</button>
          </div>
        </div>
      </div>
    </div>
  );
}
