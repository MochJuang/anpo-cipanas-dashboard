import { useNavigate } from 'react-router-dom';

export default function PemanduDetail() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      <div className="flex items-center gap-2 mb-8 text-on-surface-variant font-body-sm text-body-sm">
      <a className="hover:text-primary transition-colors" href="#">Dashboard</a>
      <span className="material-symbols-outlined text-[16px]">chevron_right</span>
      <a className="hover:text-primary transition-colors" href="#">Pemandu</a>
      <span className="material-symbols-outlined text-[16px]">chevron_right</span>
      <span className="text-on-surface font-medium">Detail Pemandu</span>
      </div>
      {/* Content Grid */}
      <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Column: Profile Card (28%) */}
      <div className="w-full lg:w-[28%] flex flex-col gap-6">
      <div className="glass-card rounded-xl p-6 bg-surface flex flex-col items-center text-center relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-primary-container"></div>
      <div className="relative mb-4 mt-2">
      <img alt="Pemandu Profile" className="w-32 h-32 rounded-full object-cover border-4 border-surface shadow-md" data-alt="A highly detailed professional portrait photograph of an experienced tour guide in formal, traditional Indonesian institutional attire. The subject stands against a soft, classical background reminiscent of a presidential palace with subtle gold and warm white tones. The lighting is distinguished and authoritative, yet warm and inviting, fitting a 'Pemandu Terbaik' (Best Guide) status." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCypmEHFhUOhBEqHO7aHnmwaF4VD_FamYhzd4IFmkgWPosP4vxrFjJGyblwuqtx1CjxYLl8gerAZDwN9Bj9JQcCQRQHCQrsv3aYwRpHgnoKnY0TYhaMb7q6XZQ_xg1shWDEbU8lOjauU4mNNfFVCIRIizrDj2MZ-bT1mbzngbMMwfilaqZ98WSgQyTZJVcK8yi86NQ2qYBYO1CoahNP-5fEoa84TIE2ZF-ZJM97LWgESkg0mNn5uv8kgIBdgfCNhBn44uR5tzucrG4"/>
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary px-3 py-1 rounded-full flex items-center gap-1 shadow-sm whitespace-nowrap">
      <span className="material-symbols-outlined text-[14px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>workspace_premium</span>
      <span className="font-label-sm text-[10px] font-bold tracking-wider uppercase">Pemandu Terbaik</span>
      </div>
      </div>
      <h2 className="font-h2 text-[24px] text-on-surface mt-2 mb-1">Budi Santoso</h2>
      <p className="font-body-sm text-on-surface-variant mb-6">Senior Guide - Cipanas Palace</p>
      <div className="w-full border-t border-outline-variant pt-4 flex flex-col gap-3">
      <div className="flex justify-between items-center py-2">
      <span className="text-on-surface-variant font-body-sm text-body-sm flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">star</span> Rata-rata
                                      </span>
      <span className="font-label-md text-label-md text-on-surface">4.9 / 5.0</span>
      </div>
      <div className="flex justify-between items-center py-2 border-t border-outline-variant/30">
      <span className="text-on-surface-variant font-body-sm text-body-sm flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">groups</span> Total Tur
                                      </span>
      <span className="font-label-md text-label-md text-on-surface">1,245</span>
      </div>
      <div className="flex justify-between items-center py-2 border-t border-outline-variant/30">
      <span className="text-on-surface-variant font-body-sm text-body-sm flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">reviews</span> Ulasan
                                      </span>
      <span className="font-label-md text-label-md text-on-surface">892</span>
      </div>
      <div className="flex justify-between items-center py-2 border-t border-outline-variant/30">
      <span className="text-on-surface-variant font-body-sm text-body-sm flex items-center gap-2">
      <span className="material-symbols-outlined text-[18px]">calendar_today</span> Bergabung
                                      </span>
      <span className="font-label-md text-label-md text-on-surface">Okt 2018</span>
      </div>
      </div>
      </div>
      </div>
      {/* Right Column: Data (72%) */}
      <div className="w-full lg:w-[72%] flex flex-col gap-6">
      {/* Chart Section */}
      <div className="glass-card rounded-xl p-6 bg-surface">
      <div className="flex justify-between items-center mb-6 border-b border-outline-variant pb-4">
      <h3 className="font-h3 text-[20px] text-on-surface">Tren Penilaian (6 Bulan Terakhir)</h3>
      <button className="text-primary font-label-md hover:bg-surface-container p-2 rounded flex items-center gap-1 transition-colors">
      <span className="material-symbols-outlined text-[18px]">download</span> Export
                                  </button>
      </div>
      {/* Simulated Bar Chart */}
      <div className="h-64 flex items-end justify-between gap-4 pt-4 px-2">
      {/* Bars */}
      <div className="flex flex-col items-center flex-1 gap-2 group">
      <div className="w-full bg-primary-container/20 rounded-t-md relative h-full flex items-end">
      <div className="w-full bg-primary-container rounded-t-md transition-all duration-500 ease-in-out group-hover:bg-primary" style={{height: "85%"}}></div>
      </div>
      <span className="font-label-sm text-on-surface-variant">Jan</span>
      </div>
      <div className="flex flex-col items-center flex-1 gap-2 group">
      <div className="w-full bg-primary-container/20 rounded-t-md relative h-full flex items-end">
      <div className="w-full bg-primary-container rounded-t-md transition-all duration-500 ease-in-out group-hover:bg-primary" style={{height: "90%"}}></div>
      </div>
      <span className="font-label-sm text-on-surface-variant">Feb</span>
      </div>
      <div className="flex flex-col items-center flex-1 gap-2 group">
      <div className="w-full bg-primary-container/20 rounded-t-md relative h-full flex items-end">
      <div className="w-full bg-primary-container rounded-t-md transition-all duration-500 ease-in-out group-hover:bg-primary" style={{height: "88%"}}></div>
      </div>
      <span className="font-label-sm text-on-surface-variant">Mar</span>
      </div>
      <div className="flex flex-col items-center flex-1 gap-2 group">
      <div className="w-full bg-primary-container/20 rounded-t-md relative h-full flex items-end">
      <div className="w-full bg-primary-container rounded-t-md transition-all duration-500 ease-in-out group-hover:bg-primary" style={{height: "95%"}}></div>
      </div>
      <span className="font-label-sm text-on-surface-variant">Apr</span>
      </div>
      <div className="flex flex-col items-center flex-1 gap-2 group">
      <div className="w-full bg-primary-container/20 rounded-t-md relative h-full flex items-end">
      <div className="w-full bg-primary-container rounded-t-md transition-all duration-500 ease-in-out group-hover:bg-primary" style={{height: "92%"}}></div>
      </div>
      <span className="font-label-sm text-on-surface-variant">Mei</span>
      </div>
      <div className="flex flex-col items-center flex-1 gap-2 group">
      <div className="w-full bg-primary-container/20 rounded-t-md relative h-full flex items-end">
      <div className="w-full bg-primary-container rounded-t-md transition-all duration-500 ease-in-out group-hover:bg-primary" style={{height: "98%"}}></div>
      </div>
      <span className="font-label-sm text-on-surface-variant text-primary font-bold">Jun</span>
      </div>
      </div>
      </div>
      {/* Reviews Table */}
      <div className="glass-card rounded-xl bg-surface overflow-hidden">
      <div className="p-6 border-b border-outline-variant">
      <h3 className="font-h3 text-[20px] text-on-surface">Ulasan &amp; Saran Terbaru</h3>
      </div>
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
      <th className="px-6 py-4 font-medium">Tanggal</th>
      <th className="px-6 py-4 font-medium">Pengunjung</th>
      <th className="px-6 py-4 font-medium">Rating</th>
      <th className="px-6 py-4 font-medium">Saran / Komentar</th>
      </tr>
      </thead>
      <tbody className="font-body-sm text-body-sm text-on-surface divide-y divide-outline-variant/30">
      <tr className="hover:bg-surface-container-lowest transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">12 Jun 2024</td>
      <td className="px-6 py-4 font-medium">Ahmad R.</td>
      <td className="px-6 py-4">
      <div className="flex text-primary-container">
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      </td>
      <td className="px-6 py-4 max-w-[300px] truncate text-on-surface-variant">Penjelasan sangat detail dan berwawasan luas tentang sejarah Istana Cipanas. Sangat ramah.</td>
      </tr>
      <tr className="hover:bg-surface-container-lowest transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">10 Jun 2024</td>
      <td className="px-6 py-4 font-medium">Siti Aminah</td>
      <td className="px-6 py-4">
      <div className="flex text-primary-container">
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px] text-outline-variant">star</span>
      </div>
      </td>
      <td className="px-6 py-4 max-w-[300px] truncate text-on-surface-variant">Tur berjalan lancar, namun suara agak kurang terdengar saat di area luar yang ramai.</td>
      </tr>
      <tr className="hover:bg-surface-container-lowest transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">08 Jun 2024</td>
      <td className="px-6 py-4 font-medium">Keluarga Wijaya</td>
      <td className="px-6 py-4">
      <div className="flex text-primary-container">
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      </div>
      </td>
      <td className="px-6 py-4 max-w-[300px] truncate text-on-surface-variant">Luar biasa! Anak-anak sangat menikmati cerita sejarah yang dibawakan dengan menarik.</td>
      </tr>
      <tr className="hover:bg-surface-container-lowest transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">05 Jun 2024</td>
      <td className="px-6 py-4 font-medium">Budi P.</td>
      <td className="px-6 py-4">
      <div className="flex text-primary-container">
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
      <span className="material-symbols-outlined text-[16px]" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>star_half</span>
      </div>
      </td>
      <td className="px-6 py-4 max-w-[300px] truncate text-on-surface-variant">Sangat profesional dan tepat waktu. Pengetahuan sejarahnya sangat mengesankan.</td>
      </tr>
      </tbody>
      </table>
      </div>
      <div className="p-4 border-t border-outline-variant flex justify-center">
      <button className="text-primary font-label-md hover:bg-surface-container py-2 px-4 rounded transition-colors flex items-center gap-2">
                                      Lihat Semua Ulasan <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
      </button>
      </div>
      </div>
      </div>
      </div>
    </div>
  );
}
