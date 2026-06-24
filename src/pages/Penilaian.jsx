import { useNavigate } from 'react-router-dom';

export default function Penilaian() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Page Content */}
      <div className="flex-1 p-[20px] px-[24px] max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
      <h2 className="font-h2 text-[28px] text-on-surface font-semibold">Daftar Penilaian</h2>
      <p className="font-body-md text-[14px] text-secondary mt-1">Kelola dan pantau ulasan dari pengunjung istana.</p>
      </div>
      <button className="bg-primary-container text-white px-4 py-2 rounded hover:bg-primary-container/90 transition-colors shadow-sm font-label-md text-[14px] flex items-center gap-2 self-start md:self-auto h-10">
      <span className="material-symbols-outlined text-[18px]">download</span>
                          Export Data
                      </button>
      </div>
      {/* Stat Bar (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
      {/* Stat Card 1 */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex justify-between items-start">
      <div>
      <p className="font-label-sm text-[11px] text-secondary uppercase tracking-wider mb-1">Total Penilaian</p>
      <h3 className="font-h2 text-[24px] text-on-surface">2,450</h3>
      </div>
      <div className="p-2 bg-[#F9FAFB] rounded text-secondary">
      <span className="material-symbols-outlined">reviews</span>
      </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[12px]">
      <span className="text-primary-container flex items-center font-medium"><span className="material-symbols-outlined text-[14px] mr-0.5">trending_up</span>+12%</span>
      <span className="text-secondary">vs bulan lalu</span>
      </div>
      </div>
      {/* Stat Card 2 */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex justify-between items-start">
      <div>
      <p className="font-label-sm text-[11px] text-secondary uppercase tracking-wider mb-1">Rata-rata Skor</p>
      <h3 className="font-h2 text-[24px] text-primary-container">4.8<span className="text-[14px] text-secondary font-normal">/5</span></h3>
      </div>
      <div className="p-2 bg-[#F9FAFB] rounded text-primary-container">
      <span className="material-symbols-outlined fill text-inverse-primary">star</span>
      </div>
      </div>
      <div className="mt-4 flex gap-1">
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#E5E7EB] text-[16px]">star_half</span>
      </div>
      </div>
      {/* Stat Card 3 */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex justify-between items-start">
      <div>
      <p className="font-label-sm text-[11px] text-secondary uppercase tracking-wider mb-1">Bulan Ini</p>
      <h3 className="font-h2 text-[24px] text-on-surface">342</h3>
      </div>
      <div className="p-2 bg-[#F9FAFB] rounded text-secondary">
      <span className="material-symbols-outlined">calendar_month</span>
      </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[12px]">
      <div className="w-full bg-[#E5E7EB] rounded-full h-1.5">
      <div className="bg-primary-container h-1.5 rounded-full" style={{width: "70%"}}></div>
      </div>
      <span className="text-secondary min-w-[30px] text-right">70%</span>
      </div>
      </div>
      {/* Stat Card 4 */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex justify-between items-start">
      <div>
      <p className="font-label-sm text-[11px] text-secondary uppercase tracking-wider mb-1">Perlu Respons</p>
      <h3 className="font-h2 text-[24px] text-error">15</h3>
      </div>
      <div className="p-2 bg-error/5 rounded text-error">
      <span className="material-symbols-outlined">mark_chat_unread</span>
      </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-[12px]">
      <span className="text-error flex items-center font-medium">Saran tertunda</span>
      <a className="ml-auto text-primary-container hover:underline font-medium" href="#">Lihat »</a>
      </div>
      </div>
      </div>
      {/* Main Content Area (Table Wrapper) */}
      <div className="bg-white rounded-lg shadow-sm border border-[#E5E7EB] overflow-hidden flex flex-col">
      {/* Action Bar */}
      <div className="p-4 border-b border-[#E5E7EB] flex flex-col xl:flex-row gap-4 justify-between bg-white">
      {/* Search & Filter Left */}
      <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
      {/* Search */}
      <div className="relative w-full sm:w-64">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[20px]">search</span>
      <input className="w-full pl-10 pr-4 py-2 bg-white border border-[#D1D5DB] rounded focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container font-body-sm text-[14px] h-10 transition-colors" placeholder="Cari nama, email..." type="text"/>
      </div>
      {/* Date Filter */}
      <div className="relative w-full sm:w-48">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[20px]">calendar_today</span>
      <input className="w-full pl-10 pr-4 py-2 bg-white border border-[#D1D5DB] rounded focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container font-body-sm text-[14px] text-on-surface h-10 transition-colors" type="date"/>
      </div>
      {/* Guide Dropdown */}
      <div className="relative w-full sm:w-48">
      <select className="w-full pl-4 pr-10 py-2 bg-white border border-[#D1D5DB] rounded focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container font-body-sm text-[14px] text-on-surface appearance-none h-10 cursor-pointer transition-colors">
      <option value="">Semua Pemandu</option>
      <option value="1">Budi Santoso</option>
      <option value="2">Siti Aminah</option>
      <option value="3">Agus Pratama</option>
      </select>
      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-[20px]">arrow_drop_down</span>
      </div>
      </div>
      {/* Filter Pills Right */}
      <div className="relative w-full sm:w-48">
      <select className="w-full pl-4 pr-10 py-2 bg-white border border-[#D1D5DB] rounded focus:outline-none focus:ring-1 focus:ring-primary-container focus:border-primary-container font-body-sm text-[14px] text-on-surface appearance-none h-10 cursor-pointer transition-colors">
      <option value="">Semua Penilaian</option>
      <option value="all">Semua</option>
      <option value="5">Sangat Puas (5)</option>
      <option value="4">Puas (4)</option>
      <option value="3">Biasa (3)</option>
      <option value="2">Kurang (2)</option>
      <option value="1">Sangat Kurang (1)</option>
      </select>
      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-[20px]">arrow_drop_down</span>
      </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB] font-label-md text-[13px] text-secondary h-[44px]">
      <th className="px-6 font-semibold w-16">No</th>
      <th className="px-6 font-semibold min-w-[200px]">Pengunjung</th>
      <th className="px-6 font-semibold min-w-[150px]">Pemandu</th>
      <th className="px-6 font-semibold">Rata-rata</th>
      <th className="px-6 font-semibold min-w-[150px]">Penilaian Detail</th>
      <th className="px-6 font-semibold min-w-[300px]">Saran / Komentar</th>
      <th className="px-6 font-semibold w-24 text-center">Aksi</th>
      </tr>
      </thead>
      <tbody className="font-body-sm text-[14px] text-on-surface divide-y divide-[#E5E7EB]">
      {/* Row 1 */}
      <tr className="hover:bg-[#F9FAFB] transition-colors h-[64px] md:h-[72px]">
      <td className="px-6 text-secondary">1</td>
      <td className="px-6">
      <div className="flex flex-col">
      <span className="font-medium text-on-surface">Rina Melati</span>
      <span className="text-[12px] text-secondary mt-0.5">12 Okt 2024</span>
      </div>
      </td>
      <td className="px-6">Budi Santoso</td>
      <td className="px-6">
      <div className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-primary-container/10 border border-primary-container/20">
      <span className="font-semibold text-[13px] text-primary-container">5.0</span>
      </div>
      </td>
      <td className="px-6">
      <div className="flex gap-0.5">
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      </div>
      </td>
      <td className="px-6 py-2">
      <p className="italic text-secondary line-clamp-2 leading-relaxed" title="Pelayanan sangat memuaskan, pemandu sangat berpengetahuan luas tentang sejarah istana. Fasilitas bersih dan terawat.">"Pelayanan sangat memuaskan, pemandu sangat berpengetahuan luas tentang sejarah istana..."</p>
      </td>
      <td className="px-6">
      <div className="flex items-center justify-center gap-1">
      <button className="p-1.5 text-secondary hover:text-primary-container rounded-full hover:bg-primary-container/10 transition-colors" title="Lihat Detail">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
      </button>
      <button className="p-1.5 text-secondary hover:text-error rounded-full hover:bg-error/10 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 2 */}
      <tr className="hover:bg-[#F9FAFB] transition-colors h-[64px] md:h-[72px]">
      <td className="px-6 text-secondary">2</td>
      <td className="px-6">
      <div className="flex flex-col">
      <span className="font-medium text-on-surface">SMA N 1 Bandung (Grup)</span>
      <span className="text-[12px] text-secondary mt-0.5">11 Okt 2024</span>
      </div>
      </td>
      <td className="px-6">Siti Aminah</td>
      <td className="px-6">
      <div className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-primary-container/10 border border-primary-container/20">
      <span className="font-semibold text-[13px] text-primary-container">4.5</span>
      </div>
      </td>
      <td className="px-6">
      <div className="flex gap-0.5">
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[#E5E7EB] text-[16px]">star_half</span>
      </div>
      </td>
      <td className="px-6 py-2">
      <p className="italic text-secondary line-clamp-2 leading-relaxed" title="Anak-anak sangat senang. Hanya saja area parkir bus agak sempit di akhir pekan.">"Anak-anak sangat senang. Hanya saja area parkir bus agak sempit di akhir pekan."</p>
      </td>
      <td className="px-6">
      <div className="flex items-center justify-center gap-1">
      <button className="p-1.5 text-secondary hover:text-primary-container rounded-full hover:bg-primary-container/10 transition-colors" title="Lihat Detail">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
      </button>
      <button className="p-1.5 text-secondary hover:text-error rounded-full hover:bg-error/10 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 3 (Negative) */}
      <tr className="hover:bg-[#F9FAFB] transition-colors bg-error/5 h-[64px] md:h-[72px]">
      <td className="px-6 text-secondary">3</td>
      <td className="px-6">
      <div className="flex flex-col">
      <span className="font-medium text-on-surface">Joko Widodo (Bukan Presiden)</span>
      <span className="text-[12px] text-secondary mt-0.5">10 Okt 2024</span>
      </div>
      </td>
      <td className="px-6">Agus Pratama</td>
      <td className="px-6">
      <div className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-error/10 border border-error/20">
      <span className="font-semibold text-[13px] text-error">2.0</span>
      </div>
      </td>
      <td className="px-6">
      <div className="flex gap-0.5">
      <span className="material-symbols-outlined fill text-error text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-error text-[16px]">star</span>
      <span className="material-symbols-outlined text-[#E5E7EB] text-[16px]">star</span>
      <span className="material-symbols-outlined text-[#E5E7EB] text-[16px]">star</span>
      <span className="material-symbols-outlined text-[#E5E7EB] text-[16px]">star</span>
      </div>
      </td>
      <td className="px-6 py-2">
      <div className="flex flex-col gap-1">
      <span className="inline-block px-2 py-0.5 bg-error text-white text-[10px] uppercase rounded-sm self-start font-bold">Perlu Respons</span>
      <p className="italic text-secondary line-clamp-2 leading-relaxed" title="Waktu tunggu terlalu lama karena pemandu telat. Mohon diperbaiki kedisiplinannya.">"Waktu tunggu terlalu lama karena pemandu telat. Mohon diperbaiki..."</p>
      </div>
      </td>
      <td className="px-6">
      <div className="flex items-center justify-center gap-1">
      <button className="p-1.5 text-secondary hover:text-primary-container rounded-full hover:bg-primary-container/10 transition-colors" title="Lihat Detail">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
      </button>
      <button className="p-1.5 text-secondary hover:text-error rounded-full hover:bg-error/10 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 4 */}
      <tr className="hover:bg-[#F9FAFB] transition-colors h-[64px] md:h-[72px]">
      <td className="px-6 text-secondary">4</td>
      <td className="px-6">
      <div className="flex flex-col">
      <span className="font-medium text-on-surface">Delegasi Kemenparekraf</span>
      <span className="text-[12px] text-secondary mt-0.5">09 Okt 2024</span>
      </div>
      </td>
      <td className="px-6">Budi Santoso</td>
      <td className="px-6">
      <div className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-primary-container/10 border border-primary-container/20">
      <span className="font-semibold text-[13px] text-primary-container">5.0</span>
      </div>
      </td>
      <td className="px-6">
      <div className="flex gap-0.5">
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-inverse-primary text-[16px]">star</span>
      </div>
      </td>
      <td className="px-6 py-2">
      <p className="italic text-secondary line-clamp-2 leading-relaxed" title="-">Tidak ada komentar.</p>
      </td>
      <td className="px-6">
      <div className="flex items-center justify-center gap-1">
      <button className="p-1.5 text-secondary hover:text-primary-container rounded-full hover:bg-primary-container/10 transition-colors" title="Lihat Detail">
      <span className="material-symbols-outlined text-[18px]">visibility</span>
      </button>
      <button className="p-1.5 text-secondary hover:text-error rounded-full hover:bg-error/10 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[18px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      {/* Pagination */}
      <div className="p-4 border-t border-[#E5E7EB] flex items-center justify-between bg-white text-[13px] text-secondary">
      <div className="">
                              Menampilkan 1 hingga 4 dari 2,450 data
                          </div>
      <div className="flex gap-1">
      <button className="w-8 h-8 flex items-center justify-center rounded border border-[#D1D5DB] hover:bg-[#F9FAFB] disabled:opacity-50 transition-colors" disabled="">
      <span className="material-symbols-outlined text-[18px]">chevron_left</span>
      </button>
      <button className="w-8 h-8 flex items-center justify-center rounded bg-primary-container text-white font-medium">1</button>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-[#D1D5DB] hover:bg-[#F9FAFB] font-medium transition-colors">2</button>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-[#D1D5DB] hover:bg-[#F9FAFB] font-medium transition-colors">3</button>
      <span className="w-8 h-8 flex items-center justify-center">...</span>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-[#D1D5DB] hover:bg-[#F9FAFB] transition-colors">
      <span className="material-symbols-outlined text-[18px]">chevron_right</span>
      </button>
      </div>
      </div>
      </div>
      </div>
      {/* Footer */}
    </div>
  );
}
