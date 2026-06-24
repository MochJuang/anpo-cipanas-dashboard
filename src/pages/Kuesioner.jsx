import { useNavigate } from 'react-router-dom';

export default function Kuesioner() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Main Content Canvas */}
      <main className="ml-[240px] pt-24 px-8 pb-12 min-h-screen">
      {/* Dashboard Header */}
      <div className="flex justify-between items-end mb-10">
      <div>
      <h2 className="font-h2 text-h2 text-on-surface">Kelola Kuesioner</h2>
      <p className="text-outline-variant font-body-md mt-1">Pantau dan kelola survei kepuasan pengunjung Istana Kepresidenan Cipanas.</p>
      </div>
      {/* Compact Gold FAB */}
      <button className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2 px-6 py-3 rounded-xl shadow-lg active:scale-95 transition-all group">
      <span className="material-symbols-outlined group-hover:rotate-90 transition-transform">add</span>
      <span className="font-label-md">BUAT SURVEI BARU</span>
      </button>
      </div>
      {/* Quick Stats Bento Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm flex flex-col justify-between">
      <span className="material-symbols-outlined text-primary mb-4">analytics</span>
      <div>
      <p className="font-label-sm text-outline-variant uppercase">Total Responden</p>
      <h3 className="font-h2 text-h3 text-on-surface">2,481</h3>
      </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm flex flex-col justify-between">
      <span className="material-symbols-outlined text-primary mb-4">checklist</span>
      <div>
      <p className="font-label-sm text-outline-variant uppercase">Kuesioner Aktif</p>
      <h3 className="font-h2 text-h3 text-on-surface">3</h3>
      </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm flex flex-col justify-between">
      <span className="material-symbols-outlined text-primary mb-4">sentiment_satisfied</span>
      <div>
      <p className="font-label-sm text-outline-variant uppercase">Skor Kepuasan</p>
      <h3 className="font-h2 text-h3 text-on-surface">4.8/5.0</h3>
      </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-outline-variant/30 shadow-sm overflow-hidden relative">
      <div className="relative z-10">
      <p className="font-label-sm text-outline-variant uppercase">Trend Bulan Ini</p>
      <h3 className="font-h2 text-h3 text-primary">+12%</h3>
      </div>
      <div className="absolute bottom-0 right-0 w-24 h-16 opacity-10">
      <span className="material-symbols-outlined text-[80px]">trending_up</span>
      </div>
      </div>
      </div>
      {/* Questionnaire List (Table Style in Card) */}
      <section className="bg-white rounded-xl border border-outline-variant/30 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-outline-variant/30 bg-surface-container-low flex justify-between items-center">
      <h4 className="font-label-md text-on-surface uppercase tracking-wider">Daftar Kuesioner</h4>
      <div className="flex gap-2">
      <div className="relative">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">search</span>
      <input className="pl-10 pr-4 py-2 border border-outline-variant rounded-lg text-body-sm focus:ring-2 focus:ring-primary focus:outline-none w-64 bg-white" placeholder="Cari kuesioner..." type="text"/>
      </div>
      <button className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors">
      <span className="material-symbols-outlined text-outline-variant">filter_list</span>
      </button>
      </div>
      </div>
      <div className="overflow-x-auto">
      <table className="w-full text-left">
      <thead>
      <tr className="bg-surface-container-low/50">
      <th className="px-6 py-4 font-label-md text-outline tracking-wider">Judul Kuesioner</th>
      <th className="px-6 py-4 font-label-md text-outline tracking-wider">Tipe Pengunjung</th>
      <th className="px-6 py-4 font-label-md text-outline tracking-wider">Jumlah Respon</th>
      <th className="px-6 py-4 font-label-md text-outline tracking-wider">Status</th>
      <th className="px-6 py-4 font-label-md text-outline tracking-wider text-right">Aksi</th>
      </tr>
      </thead>
      <tbody className="divide-y divide-outline-variant/20">
      {/* Row 1 */}
      <tr className="hover:bg-surface-container-lowest transition-colors group">
      <td className="px-6 py-5">
      <div className="flex flex-col">
      <span className="font-body-md font-bold text-on-surface">Survei Kepuasan Layanan Pemandu 2024</span>
      <span className="text-body-sm text-outline-variant">Terakhir diupdate: 12 Okt 2024</span>
      </div>
      </td>
      <td className="px-6 py-5">
      <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[11px] font-bold uppercase">Wisatawan Domestik</span>
      </td>
      <td className="px-6 py-5">
      <div className="flex items-center gap-2 text-on-surface">
      <span className="material-symbols-outlined text-[18px] text-primary">groups</span>
      <span className="font-body-md">1,240</span>
      </div>
      </td>
      <td className="px-6 py-5">
      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[11px] font-bold uppercase flex items-center gap-1 w-fit">
      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Aktif
                                      </span>
      </td>
      <td className="px-6 py-5 text-right">
      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-primary hover:underline font-label-md flex items-center gap-1">
      <span className="material-symbols-outlined text-[18px]">visibility</span> Lihat Hasil
                                          </button>
      <button className="text-outline-variant hover:text-on-surface">
      <span className="material-symbols-outlined text-[20px]">more_vert</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 2 */}
      <tr className="hover:bg-surface-container-lowest transition-colors group">
      <td className="px-6 py-5">
      <div className="flex flex-col">
      <span className="font-body-md font-bold text-on-surface">Evaluasi Fasilitas Kebun &amp; Istana</span>
      <span className="text-body-sm text-outline-variant">Terakhir diupdate: 05 Okt 2024</span>
      </div>
      </td>
      <td className="px-6 py-5">
      <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[11px] font-bold uppercase">Semua Kategori</span>
      </td>
      <td className="px-6 py-5">
      <div className="flex items-center gap-2 text-on-surface">
      <span className="material-symbols-outlined text-[18px] text-primary">groups</span>
      <span className="font-body-md">842</span>
      </div>
      </td>
      <td className="px-6 py-5">
      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[11px] font-bold uppercase flex items-center gap-1 w-fit">
      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Aktif
                                      </span>
      </td>
      <td className="px-6 py-5 text-right">
      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-primary hover:underline font-label-md flex items-center gap-1">
      <span className="material-symbols-outlined text-[18px]">visibility</span> Lihat Hasil
                                          </button>
      <button className="text-outline-variant hover:text-on-surface">
      <span className="material-symbols-outlined text-[20px]">more_vert</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 3 (Draft) */}
      <tr className="hover:bg-surface-container-lowest transition-colors group">
      <td className="px-6 py-5">
      <div className="flex flex-col">
      <span className="font-body-md font-bold text-on-surface">Kuesioner Event Akhir Tahun 2024</span>
      <span className="text-body-sm text-outline-variant">Terakhir diupdate: 15 Sep 2024</span>
      </div>
      </td>
      <td className="px-6 py-5">
      <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[11px] font-bold uppercase">Tamu VVIP</span>
      </td>
      <td className="px-6 py-5">
      <div className="flex items-center gap-2 text-outline-variant italic">
      <span className="material-symbols-outlined text-[18px]">history</span>
      <span className="font-body-md">0</span>
      </div>
      </td>
      <td className="px-6 py-5">
      <span className="bg-surface-container-highest text-on-surface-variant border border-outline-variant/30 px-3 py-1 rounded-full text-[11px] font-bold uppercase flex items-center gap-1 w-fit">
      <span className="w-1.5 h-1.5 bg-outline-variant rounded-full"></span> Draft
                                      </span>
      </td>
      <td className="px-6 py-5 text-right">
      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-primary hover:underline font-label-md flex items-center gap-1">
      <span className="material-symbols-outlined text-[18px]">edit</span> Edit Draft
                                          </button>
      <button className="text-outline-variant hover:text-on-surface">
      <span className="material-symbols-outlined text-[20px]">more_vert</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Row 4 */}
      <tr className="hover:bg-surface-container-lowest transition-colors group">
      <td className="px-6 py-5">
      <div className="flex flex-col">
      <span className="font-body-md font-bold text-on-surface">Umpan Balik Prosedur Keamanan</span>
      <span className="text-body-sm text-outline-variant">Terakhir diupdate: 10 Agu 2024</span>
      </div>
      </td>
      <td className="px-6 py-5">
      <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[11px] font-bold uppercase">Wisatawan Mancanegara</span>
      </td>
      <td className="px-6 py-5">
      <div className="flex items-center gap-2 text-on-surface">
      <span className="material-symbols-outlined text-[18px] text-primary">groups</span>
      <span className="font-body-md">399</span>
      </div>
      </td>
      <td className="px-6 py-5">
      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full text-[11px] font-bold uppercase flex items-center gap-1 w-fit">
      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span> Aktif
                                      </span>
      </td>
      <td className="px-6 py-5 text-right">
      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-primary hover:underline font-label-md flex items-center gap-1">
      <span className="material-symbols-outlined text-[18px]">visibility</span> Lihat Hasil
                                          </button>
      <button className="text-outline-variant hover:text-on-surface">
      <span className="material-symbols-outlined text-[20px]">more_vert</span>
      </button>
      </div>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      <div className="px-6 py-4 bg-surface-container-lowest flex items-center justify-between border-t border-outline-variant/30">
      <p className="text-body-sm text-outline-variant">Menampilkan 1-4 dari 12 kuesioner</p>
      <div className="flex gap-1">
      <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant text-outline hover:bg-surface-container-high transition-colors">
      <span className="material-symbols-outlined text-[18px]">chevron_left</span>
      </button>
      <button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-white font-bold text-[12px]">1</button>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant text-outline hover:bg-surface-container-high transition-colors text-[12px]">2</button>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant text-outline hover:bg-surface-container-high transition-colors text-[12px]">3</button>
      <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant text-outline hover:bg-surface-container-high transition-colors">
      <span className="material-symbols-outlined text-[18px]">chevron_right</span>
      </button>
      </div>
      </div>
      </section>
      {/* Informational Footer Banner (Glassmorphism effect) */}
      <div className="mt-12 bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-white flex items-center gap-8">
      <div className="w-20 h-20 flex-shrink-0 bg-primary/10 rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined text-primary text-[40px]">lightbulb</span>
      </div>
      <div>
      <h4 className="font-h3 text-h3 text-on-surface">Tips Manajemen Kuesioner</h4>
      <p className="text-body-md text-outline-variant mt-2 max-w-2xl">Pastikan kuesioner Anda singkat dan padat untuk meningkatkan tingkat penyelesaian. Hasil kuesioner akan secara otomatis disinkronkan dengan dashboard Analitik utama untuk ditinjau oleh staf manajemen istana setiap akhir bulan.</p>
      </div>
      </div>
      </main>
      {/* Footer Component */}
    </div>
  );
}
