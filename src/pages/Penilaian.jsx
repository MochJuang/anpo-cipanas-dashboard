import { useNavigate } from 'react-router-dom';

export default function Penilaian() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Page Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
      <div>
      <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Daftar Penilaian</h1>
      <p className="text-[13px] text-[#6B7280] mt-1">Kelola dan pantau ulasan dari pengunjung istana.</p>
      </div>
      <button className="bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] px-5 h-10 rounded-lg flex items-center gap-2 transition-colors shadow-sm flex-shrink-0 self-start">
      <span className="material-symbols-outlined text-[18px]">download</span>
      Ekspor Data
      </button>
      </div>
      {/* Stat Bar (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
      {/* Stat Card 1 */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex justify-between items-start">
      <div>
      <p className=" text-[11px] text-[#9CA3AF] uppercase tracking-wider mb-1">Total Penilaian</p>
      <h3 className="text-[24px] font-bold text-[#374151]">2,450</h3>
      </div>
      <div className="p-2 bg-[#F9FAFB] rounded text-[#9CA3AF]">
      <span className="material-symbols-outlined">reviews</span>
      </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[12px]">
      <span className="text-[#C9A84C] flex items-center font-medium"><span className="material-symbols-outlined text-[14px] mr-0.5">trending_up</span>+12%</span>
      <span className="text-[#9CA3AF]">vs bulan lalu</span>
      </div>
      </div>
      {/* Stat Card 2 */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex justify-between items-start">
      <div>
      <p className=" text-[11px] text-[#9CA3AF] uppercase tracking-wider mb-1">Rata-rata Skor</p>
      <h3 className="text-[24px] font-bold text-[#C9A84C]">4.8<span className="text-[14px] text-[#9CA3AF] font-normal">/5</span></h3>
      </div>
      <div className="p-2 bg-[#F9FAFB] rounded text-[#C9A84C]">
      <span className="material-symbols-outlined fill text-[#C9A84C]">star</span>
      </div>
      </div>
      <div className="mt-4 flex gap-1">
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#E5E7EB] text-[16px]">star_half</span>
      </div>
      </div>
      {/* Stat Card 3 */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex justify-between items-start">
      <div>
      <p className=" text-[11px] text-[#9CA3AF] uppercase tracking-wider mb-1">Bulan Ini</p>
      <h3 className="text-[24px] font-bold text-[#374151]">342</h3>
      </div>
      <div className="p-2 bg-[#F9FAFB] rounded text-[#9CA3AF]">
      <span className="material-symbols-outlined">calendar_month</span>
      </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[12px]">
      <div className="w-full bg-[#E5E7EB] rounded-full h-1.5">
      <div className="bg-[#C9A84C] h-1.5 rounded-full" style={{width: "70%"}}></div>
      </div>
      <span className="text-[#9CA3AF] min-w-[30px] text-right">70%</span>
      </div>
      </div>
      {/* Stat Card 4 */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex justify-between items-start">
      <div>
      <p className=" text-[11px] text-[#9CA3AF] uppercase tracking-wider mb-1">Perlu Respons</p>
      <h3 className="text-[24px] font-bold text-red-500">15</h3>
      </div>
      <div className="p-2 bg-red-50 rounded text-red-500">
      <span className="material-symbols-outlined">mark_chat_unread</span>
      </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[12px]">
      <span className="text-red-500 flex items-center font-medium">Saran tertunda</span>
      <a className="ml-auto text-[#C9A84C] hover:underline font-medium" href="#">Lihat »</a>
      </div>
      </div>
      </div>
      {/* Filter bar */}
      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm px-5 py-4 mb-4 flex flex-col sm:flex-row gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[18px]">search</span>
          <input className="w-full pl-10 pr-4 h-10 border border-[#E5E7EB] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] text-[13px]" placeholder="Cari nama pengunjung..." type="text"/>
        </div>
        <input type="date" className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none"/>
        <select className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none">
          <option value="">Semua Pemandu</option>
          <option>Budi Santoso</option>
          <option>Siti Aminah</option>
          <option>Agus Pratama</option>
        </select>
        <select className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none">
          <option value="">Semua Penilaian</option>
          <option value="5">Sangat Puas (5 ★)</option>
          <option value="4">Puas (4 ★)</option>
          <option value="3">Biasa (3 ★)</option>
          <option value="2">Kurang (2 ★)</option>
          <option value="1">Sangat Kurang (1 ★)</option>
        </select>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-16">No.</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider min-w-[200px]">Pengunjung</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider min-w-[150px]">Pemandu</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Rata-rata</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider min-w-[150px]">Penilaian Detail</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider min-w-[300px]">Saran / Komentar</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-24 text-center">Aksi</th>
      </tr>
      </thead>
      <tbody className="divide-y divide-[#F3F4F6]">
      {/* Row 1 */}
      <tr className="hover:bg-[#FAFAFA] transition-colors">
      <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">1</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex flex-col">
      <span className="font-medium text-[#374151]">Rina Melati</span>
      <span className="text-[12px] text-[#9CA3AF] mt-0.5">12 Okt 2024</span>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">Budi Santoso</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20">
      <span className="font-semibold text-[13px] text-[#C9A84C]">5.0</span>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex gap-0.5">
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      </div>
      </td>
      <td className="py-3.5 px-5">
      <p className="italic text-[#9CA3AF] line-clamp-2 leading-relaxed" title="Pelayanan sangat memuaskan, pemandu sangat berpengetahuan luas tentang sejarah istana. Fasilitas bersih dan terawat.">"Pelayanan sangat memuaskan, pemandu sangat berpengetahuan luas tentang sejarah istana..."</p>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex items-center justify-center gap-1">
      <button onClick={() => navigate('/penilaian/detail')} className="p-1.5 text-[#9CA3AF] hover:text-[#C9A84C] rounded-full hover:bg-[#C9A84C]/10 transition-colors" title="Lihat Detail">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
      </button>
      <button className="p-1.5 text-[#9CA3AF] hover:text-red-500 rounded-full hover:bg-red-50 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 2 */}
      <tr className="hover:bg-[#FAFAFA] transition-colors">
      <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">2</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex flex-col">
      <span className="font-medium text-[#374151]">SMA N 1 Bandung (Grup)</span>
      <span className="text-[12px] text-[#9CA3AF] mt-0.5">11 Okt 2024</span>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">Siti Aminah</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20">
      <span className="font-semibold text-[13px] text-[#C9A84C]">4.5</span>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex gap-0.5">
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#E5E7EB] text-[16px]">star_half</span>
      </div>
      </td>
      <td className="py-3.5 px-5">
      <p className="italic text-[#9CA3AF] line-clamp-2 leading-relaxed" title="Anak-anak sangat senang. Hanya saja area parkir bus agak sempit di akhir pekan.">"Anak-anak sangat senang. Hanya saja area parkir bus agak sempit di akhir pekan."</p>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex items-center justify-center gap-1">
      <button onClick={() => navigate('/penilaian/detail')} className="p-1.5 text-[#9CA3AF] hover:text-[#C9A84C] rounded-full hover:bg-[#C9A84C]/10 transition-colors" title="Lihat Detail">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
      </button>
      <button className="p-1.5 text-[#9CA3AF] hover:text-red-500 rounded-full hover:bg-red-50 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 3 (Negative) */}
      <tr className="hover:bg-[#FEF2F2] transition-colors bg-[#FEF2F2]">
      <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">3</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex flex-col">
      <span className="font-medium text-[#374151]">Joko Widodo (Bukan Presiden)</span>
      <span className="text-[12px] text-[#9CA3AF] mt-0.5">10 Okt 2024</span>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">Agus Pratama</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-red-50 border border-red-200">
      <span className="font-semibold text-[13px] text-red-500">2.0</span>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex gap-0.5">
      <span className="material-symbols-outlined fill text-red-500 text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-red-500 text-[16px]">star</span>
      <span className="material-symbols-outlined text-[#E5E7EB] text-[16px]">star</span>
      <span className="material-symbols-outlined text-[#E5E7EB] text-[16px]">star</span>
      <span className="material-symbols-outlined text-[#E5E7EB] text-[16px]">star</span>
      </div>
      </td>
      <td className="py-3.5 px-5">
      <div className="flex flex-col gap-1">
      <span className="inline-block px-2 py-0.5 bg-red-500 text-white text-[10px] uppercase rounded self-start font-bold">Perlu Respons</span>
      <p className="italic text-[#9CA3AF] line-clamp-2 leading-relaxed" title="Waktu tunggu terlalu lama karena pemandu telat. Mohon diperbaiki kedisiplinannya.">"Waktu tunggu terlalu lama karena pemandu telat. Mohon diperbaiki..."</p>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex items-center justify-center gap-1">
      <button onClick={() => navigate('/penilaian/detail')} className="p-1.5 text-[#9CA3AF] hover:text-[#C9A84C] rounded-full hover:bg-[#C9A84C]/10 transition-colors" title="Lihat Detail">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
      </button>
      <button className="p-1.5 text-[#9CA3AF] hover:text-red-500 rounded-full hover:bg-red-50 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 4 */}
      <tr className="hover:bg-[#FAFAFA] transition-colors">
      <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">4</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex flex-col">
      <span className="font-medium text-[#374151]">Delegasi Kemenparekraf</span>
      <span className="text-[12px] text-[#9CA3AF] mt-0.5">09 Okt 2024</span>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">Budi Santoso</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-[#C9A84C]/10 border border-[#C9A84C]/20">
      <span className="font-semibold text-[13px] text-[#C9A84C]">5.0</span>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex gap-0.5">
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#C9A84C] text-[16px]">star</span>
      </div>
      </td>
      <td className="py-3.5 px-5">
      <p className="italic text-[#9CA3AF] line-clamp-2 leading-relaxed" title="-">Tidak ada komentar.</p>
      </td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <div className="flex items-center justify-center gap-1">
      <button onClick={() => navigate('/penilaian/detail')} className="p-1.5 text-[#9CA3AF] hover:text-[#C9A84C] rounded-full hover:bg-[#C9A84C]/10 transition-colors" title="Lihat Detail">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
      </button>
      <button className="p-1.5 text-[#9CA3AF] hover:text-red-500 rounded-full hover:bg-red-50 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      <div className="px-5 py-3 border-t border-[#E5E7EB] flex justify-between items-center text-[12px] text-[#9CA3AF]">
      <span>Menampilkan 1–4 dari 2.450 data</span>
      <div className="flex gap-1">
      <button className="w-8 h-8 flex items-center justify-center rounded border border-[#E5E7EB] hover:bg-[#F9FAFB] disabled:opacity-40 transition-colors" disabled>
      <span className="material-symbols-outlined text-[18px]">chevron_left</span>
      </button>
      <button className="w-8 h-8 flex items-center justify-center rounded bg-[#C9A84C] text-white font-semibold">1</button>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">2</button>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">3</button>
      <span className="w-8 h-8 flex items-center justify-center text-[#9CA3AF]">…</span>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
      <span className="material-symbols-outlined text-[18px]">chevron_right</span>
      </button>
      </div>
      </div>
      </div>
    </div>
  );
}
