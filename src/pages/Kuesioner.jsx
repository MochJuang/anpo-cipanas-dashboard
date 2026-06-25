export default function Kuesioner() {
  const answers = [
    { no: 1, name: 'Budi Santoso',        date: '12 Okt 2024', survey: 'Survei Kepuasan Pemandu',      rating: 5, comment: 'Pemandu sangat ramah dan informatif, pelayanan memuaskan.' },
    { no: 2, name: 'Siti Rahayu',         date: '11 Okt 2024', survey: 'Evaluasi Fasilitas Kebun',     rating: 4, comment: 'Fasilitas cukup baik, namun toilet perlu diperbanyak.' },
    { no: 3, name: 'Ahmad Fauzi',         date: '10 Okt 2024', survey: 'Survei Kepuasan Pemandu',      rating: 5, comment: 'Luar biasa! Sangat edukatif dan menyenangkan.' },
    { no: 4, name: 'Yayasan Al-Hikmah',   date: '10 Okt 2024', survey: 'Evaluasi Fasilitas Kebun',     rating: 3, comment: 'Area parkir kurang luas untuk rombongan besar.' },
    { no: 5, name: 'Universitas Pakuan',  date: '09 Okt 2024', survey: 'Survei Kepuasan Pemandu',      rating: 5, comment: 'Pemandu menguasai sejarah dengan sangat baik.' },
    { no: 6, name: 'Keluarga Wiranto',    date: '08 Okt 2024', survey: 'Survei Kepuasan Umum',         rating: 4, comment: 'Pengalaman yang tak terlupakan untuk keluarga kami.' },
    { no: 7, name: 'SMA N 1 Bandung',     date: '07 Okt 2024', survey: 'Survei Kepuasan Pemandu',      rating: 4, comment: 'Siswa sangat antusias, pemandu sabar menjelaskan.' },
    { no: 8, name: 'DPRD Jawa Barat',     date: '06 Okt 2024', survey: 'Evaluasi Fasilitas Kebun',     rating: 5, comment: 'Sangat terawat dan bersih, patut dicontoh.' },
  ];

  const stats = [
    { label: 'Total Responden', value: '2,481', icon: 'analytics', color: 'text-[#C9A84C]', bg: 'bg-[#C9A84C]/10' },
    { label: 'Kuesioner Aktif',  value: '3',     icon: 'checklist',  color: 'text-[#3B82F6]', bg: 'bg-[#3B82F6]/10' },
    { label: 'Skor Kepuasan',   value: '4.8',   icon: 'sentiment_satisfied', color: 'text-[#10B981]', bg: 'bg-[#10B981]/10' },
    { label: 'Trend Bulan Ini', value: '+12%',  icon: 'trending_up', color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10' },
  ];

  const stars = (n) => Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={`material-symbols-outlined text-[14px] ${i < n ? 'text-[#C9A84C]' : 'text-[#E5E7EB]'}`}
      style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
  ));

  return (
    <div className="p-6 md:p-8">
      {/* Page Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Jawaban Kuesioner</h1>
          <p className="text-[13px] text-[#6B7280] mt-1">Daftar respons pengunjung terhadap kuesioner kepuasan Istana Kepresidenan Cipanas.</p>
        </div>
        <button className="bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] px-5 h-10 rounded-lg flex items-center gap-2 transition-colors shadow-sm flex-shrink-0">
          <span className="material-symbols-outlined text-[18px]">download</span>
          Ekspor Data
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center flex-shrink-0`}>
              <span className={`material-symbols-outlined text-[20px] ${s.color}`}>{s.icon}</span>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">{s.label}</p>
              <p className="text-[22px] font-bold text-[#1A1A1A] leading-none mt-0.5">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm px-5 py-4 mb-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[18px]">search</span>
          <input className="w-full pl-10 pr-4 h-10 border border-[#E5E7EB] rounded-lg text-[13px] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none" placeholder="Cari nama pengunjung..." type="text" />
        </div>
        <select className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none">
          <option>Semua Kuesioner</option>
          <option>Survei Kepuasan Pemandu</option>
          <option>Evaluasi Fasilitas Kebun</option>
          <option>Survei Kepuasan Umum</option>
        </select>
        <input type="date" className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-10">No.</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Nama Pengunjung</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Tanggal</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Kuesioner</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Rating</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Komentar</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {answers.map((a) => (
                <tr key={a.no} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">{String(a.no).padStart(2, '0')}</td>
                  <td className="py-3.5 px-5 text-[13px] font-medium text-[#1A1A1A]">{a.name}</td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280] whitespace-nowrap">{a.date}</td>
                  <td className="py-3.5 px-5 text-[13px] text-[#374151] max-w-[180px]">
                    <span className="inline-block px-2 py-0.5 bg-[#F3F4F6] text-[#374151] rounded text-[11px] font-medium">{a.survey}</span>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-1">{stars(a.rating)}</div>
                  </td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280] max-w-[240px]">
                    <p className="line-clamp-1">{a.comment}</p>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button className="text-[#9CA3AF] hover:text-[#C9A84C] transition-colors p-1">
                      <span className="material-symbols-outlined text-[20px]">visibility</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#E5E7EB] flex justify-between items-center text-[12px] text-[#9CA3AF]">
          <span>Menampilkan 1–8 dari 2.481 jawaban</span>
          <div className="flex gap-1">
            <button className="p-1 hover:text-[#C9A84C]"><span className="material-symbols-outlined text-[18px]">chevron_left</span></button>
            <button className="p-1 hover:text-[#C9A84C]"><span className="material-symbols-outlined text-[18px]">chevron_right</span></button>
          </div>
        </div>
      </div>
    </div>
  );
}
