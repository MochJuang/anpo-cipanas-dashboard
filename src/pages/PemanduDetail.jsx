import { useNavigate } from 'react-router-dom';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'];
const BARS   = [85, 90, 88, 95, 92, 98];

const REVIEWS = [
  { date: '12 Jun 2024', name: 'Ahmad R.',       score: 5, comment: 'Penjelasan sangat detail dan berwawasan luas tentang sejarah Istana Cipanas. Sangat ramah.' },
  { date: '10 Jun 2024', name: 'Siti Aminah',    score: 4, comment: 'Tur berjalan lancar, namun suara agak kurang terdengar saat di area luar yang ramai.' },
  { date: '08 Jun 2024', name: 'Keluarga Wijaya',score: 5, comment: 'Luar biasa! Anak-anak sangat menikmati cerita sejarah yang dibawakan dengan menarik.' },
  { date: '05 Jun 2024', name: 'Budi P.',        score: 5, comment: 'Sangat profesional dan tepat waktu. Pengetahuan sejarahnya sangat mengesankan.' },
];

function Stars({ score }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((i) => (
        <span
          key={i}
          className={`material-symbols-outlined fill text-[15px] ${i <= score ? 'text-[#C9A84C]' : 'text-[#E5E7EB]'}`}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default function PemanduDetail() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">

      {/* Back */}
      <button
        onClick={() => navigate('/pemandu')}
        className="flex items-center gap-1.5 text-[13px] text-[#6B7280] hover:text-[#C9A84C] transition-colors mb-5"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Kembali ke Daftar Pemandu
      </button>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* ── Left: Profile Card ── */}
        <div className="w-full lg:w-[280px] flex-shrink-0 flex flex-col gap-5">

          {/* Profile */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="h-1 bg-[#C9A84C] w-full" />
            <div className="p-6 flex flex-col items-center text-center">
              <div className="relative mb-5 mt-1">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCypmEHFhUOhBEqHO7aHnmwaF4VD_FamYhzd4IFmkgWPosP4vxrFjJGyblwuqtx1CjxYLl8gerAZDwN9Bj9JQcCQRQHCQrsv3aYwRpHgnoKnY0TYhaMb7q6XZQ_xg1shWDEbU8lOjauU4mNNfFVCIRIizrDj2MZ-bT1mbzngbMMwfilaqZ98WSgQyTZJVcK8yi86NQ2qYBYO1CoahNP-5fEoa84TIE2ZF-ZJM97LWgESkg0mNn5uv8kgIBdgfCNhBn44uR5tzucrG4"
                  alt="Budi Santoso"
                  className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md ring-2 ring-[#C9A84C]"
                />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#C9A84C] text-white px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm whitespace-nowrap">
                  <span className="material-symbols-outlined fill text-[12px]">workspace_premium</span>
                  <span className="text-[9px] font-bold tracking-wider uppercase">Pemandu Terbaik</span>
                </div>
              </div>

              <h2 className="text-[20px] font-bold text-[#1A1A1A] leading-tight mt-2">Budi Santoso</h2>
              <p className="text-[13px] text-[#6B7280] mt-1">Senior Guide · Cipanas Palace</p>

              <div className="flex gap-1 mt-3">
                {[1,2,3,4,5].map((i) => (
                  <span key={i} className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
                ))}
              </div>
              <p className="text-[13px] font-semibold text-[#C9A84C] mt-1">4.9 <span className="text-[#9CA3AF] font-normal">/ 5.0</span></p>

              <span className="mt-3 inline-flex px-3 py-1 bg-[#D1FAE5] text-[#065F46] text-[11px] font-bold rounded-full uppercase tracking-wide">Aktif</span>
            </div>

            <div className="border-t border-[#E5E7EB] divide-y divide-[#F3F4F6]">
              {[
                { icon: 'badge',          label: 'NIP',         value: '198005122005011002' },
                { icon: 'groups',         label: 'Total Tur',   value: '1.245' },
                { icon: 'reviews',        label: 'Ulasan',      value: '892' },
                { icon: 'calendar_today', label: 'Bergabung',   value: 'Oktober 2018' },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between px-5 py-3">
                  <span className="flex items-center gap-2 text-[12px] text-[#6B7280]">
                    <span className="material-symbols-outlined text-[16px] text-[#9CA3AF]">{r.icon}</span>
                    {r.label}
                  </span>
                  <span className="text-[13px] font-semibold text-[#374151]">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-4 flex flex-col gap-2">
            <button
              onClick={() => {}}
              className="w-full h-9 flex items-center gap-2 px-4 rounded-lg bg-[#C9A84C] hover:bg-[#b8973d] text-white text-[13px] font-semibold transition-colors"
            >
              <span className="material-symbols-outlined text-[17px]">edit</span>
              Edit Data Pemandu
            </button>
            <button className="w-full h-9 flex items-center gap-2 px-4 rounded-lg border border-[#E5E7EB] text-[#374151] text-[13px] font-medium hover:bg-[#F9FAFB] transition-colors">
              <span className="material-symbols-outlined text-[17px]">download</span>
              Unduh Laporan
            </button>
          </div>
        </div>

        {/* ── Right: Content ── */}
        <div className="flex-1 flex flex-col gap-5">

          {/* Stat bar */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Rating Bulan Ini', value: '4.9', icon: 'star',          color: 'text-[#C9A84C]', bg: 'bg-[#FFFBF0]' },
              { label: 'Tur Bulan Ini',    value: '42',  icon: 'directions_walk',color: 'text-[#1D4ED8]', bg: 'bg-[#EFF6FF]' },
              { label: 'Ulasan Baru',      value: '18',  icon: 'reviews',        color: 'text-[#065F46]', bg: 'bg-[#F0FDF4]' },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-4 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center flex-shrink-0`}>
                  <span className={`material-symbols-outlined text-[20px] ${s.color}`}>{s.icon}</span>
                </div>
                <div>
                  <p className="text-[11px] text-[#9CA3AF] uppercase tracking-wide">{s.label}</p>
                  <p className={`text-[20px] font-bold leading-tight ${s.color}`}>{s.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-[14px] font-bold text-[#1A1A1A]">Tren Penilaian</h3>
                <p className="text-[12px] text-[#9CA3AF] mt-0.5">6 bulan terakhir</p>
              </div>
              <button className="h-8 px-3 flex items-center gap-1.5 border border-[#E5E7EB] rounded-lg text-[12px] text-[#6B7280] hover:bg-[#F9FAFB] transition-colors">
                <span className="material-symbols-outlined text-[16px]">download</span>
                Export
              </button>
            </div>
            <div className="h-48 flex items-end gap-3 px-1">
              {MONTHS.map((m, i) => (
                <div key={m} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[11px] text-[#C9A84C] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    {BARS[i]}%
                  </span>
                  <div className="w-full bg-[#F3F4F6] rounded-t-md relative" style={{ height: '160px' }}>
                    <div
                      className="absolute bottom-0 w-full bg-[#C9A84C] group-hover:bg-[#b8973d] rounded-t-md transition-colors"
                      style={{ height: `${BARS[i]}%` }}
                    />
                  </div>
                  <span className={`text-[11px] font-medium ${i === 5 ? 'text-[#C9A84C] font-bold' : 'text-[#9CA3AF]'}`}>
                    {m}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews Table */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-[14px] font-bold text-[#1A1A1A]">Ulasan &amp; Saran Terbaru</h3>
              <span className="text-[12px] text-[#9CA3AF]">{REVIEWS.length} ulasan</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                    <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider whitespace-nowrap">Tanggal</th>
                    <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Pengunjung</th>
                    <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Rating</th>
                    <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Saran / Komentar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6]">
                  {REVIEWS.map((r) => (
                    <tr key={r.date + r.name} className="hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-3.5 px-5 text-[13px] text-[#6B7280] whitespace-nowrap">{r.date}</td>
                      <td className="py-3.5 px-5 text-[13px] font-medium text-[#1A1A1A]">{r.name}</td>
                      <td className="py-3.5 px-5"><Stars score={r.score} /></td>
                      <td className="py-3.5 px-5 text-[13px] text-[#6B7280] max-w-[280px]">
                        <p className="line-clamp-2">{r.comment}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 border-t border-[#E5E7EB] flex justify-center">
              <button className="flex items-center gap-1.5 text-[13px] text-[#C9A84C] hover:text-[#b8973d] font-semibold transition-colors">
                Lihat Semua Ulasan
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
