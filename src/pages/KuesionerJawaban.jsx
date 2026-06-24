import { useNavigate } from 'react-router-dom';

export default function KuesionerJawaban() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      <div className="max-w-[1440px] mx-auto">
      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 mt-6">
      <div>
      <h1 className="font-h2 text-h2 font-semibold text-on-surface mb-1">Daftar Jawaban Kuesioner</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Kelola dan pantau hasil kuesioner dari pengunjung Istana.</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
      <div className="relative">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]" data-icon="search">search</span>
      <input className="h-10 pl-10 pr-4 rounded border border-[#E5E7EB] bg-white focus:ring-2 focus:ring-primary-container focus:border-transparent font-body-sm text-body-sm w-full md:w-64 transition-all" placeholder="Cari rombongan atau pemandu..." type="text"/>
      </div>
      <button className="h-10 px-4 rounded border border-[#E5E7EB] bg-white flex items-center gap-2 hover:bg-surface-container-high transition-colors text-on-surface">
      <span className="material-symbols-outlined text-[20px]" data-icon="filter_list">filter_list</span>
      <span className="font-label-md text-label-md">Filter</span>
      </button>
      <button className="h-10 px-4 rounded bg-primary-container text-on-primary flex items-center gap-2 hover:opacity-90 transition-opacity font-bold">
      <span className="material-symbols-outlined text-[20px]" data-icon="download">download</span>
      <span className="font-label-md text-label-md text-white">Export CSV</span>
      </button>
      </div>
      </div>
      {/* Table Card */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] overflow-hidden">
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-surface-container-low border-b border-[#E5E7EB]">
      <th className="py-4 px-6 font-label-md text-label-md text-on-surface-variant w-[25%]">Rombongan</th>
      <th className="py-4 px-6 font-label-md text-label-md text-on-surface-variant w-[15%]">Pemandu</th>
      <th className="py-4 px-6 font-label-md text-label-md text-on-surface-variant w-[25%]">Pertanyaan</th>
      <th className="py-4 px-6 font-label-md text-label-md text-on-surface-variant w-[15%]">Jawaban</th>
      <th className="py-4 px-6 font-label-md text-label-md text-on-surface-variant w-[10%]">Tanggal</th>
      <th className="py-4 px-6 font-label-md text-label-md text-on-surface-variant w-[10%] text-center">Aksi</th>
      </tr>
      </thead>
      <tbody className="divide-y divide-[#E5E7EB]">
      {/* Row 1 */}
      <tr className="hover:bg-surface-container-lowest transition-colors group">
      <td className="py-4 px-6 align-top">
      <div className="font-body-md text-body-md font-semibold text-on-surface">SMA Negeri 1 Cianjur</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">PJ: Budi Santoso</div>
      </td>
      <td className="py-4 px-6 align-top font-body-sm text-body-sm text-on-surface">Ahmad Hidayat</td>
      <td className="py-4 px-6 align-top">
      <div className="font-body-sm text-body-sm text-on-surface line-clamp-2">Bagaimana penilaian Anda terhadap keramahan dan kejelasan informasi yang diberikan pemandu?</div>
      </td>
      <td className="py-4 px-6 align-top">
      <div className="flex items-center gap-2 mb-2">
      <div className="w-2 h-2 rounded-full bg-primary-container"></div>
      <span className="font-label-sm text-label-sm font-bold text-on-surface">PUAS</span>
      </div>
      <div className="font-body-sm text-body-sm italic text-on-surface-variant line-clamp-2">"Pemandu sangat ramah dan informatif."</div>
      </td>
      <td className="py-4 px-6 align-top font-body-sm text-body-sm text-on-surface-variant">12 Okt 2023</td>
      <td className="py-4 px-6 align-top text-center">
      <button className="text-on-surface-variant hover:text-error transition-colors p-2 rounded-full hover:bg-error-container/20">
      <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
      </button>
      </td>
      </tr>
      {/* Row 2 */}
      <tr className="hover:bg-surface-container-lowest transition-colors group">
      <td className="py-4 px-6 align-top">
      <div className="font-body-md text-body-md font-semibold text-on-surface">Dinas Pariwisata Jabar</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">PJ: Rini Wulandari</div>
      </td>
      <td className="py-4 px-6 align-top font-body-sm text-body-sm text-on-surface">Siti Nurhaliza</td>
      <td className="py-4 px-6 align-top">
      <div className="font-body-sm text-body-sm text-on-surface line-clamp-2">Apakah fasilitas toilet dan area istirahat dalam kondisi bersih dan memadai?</div>
      </td>
      <td className="py-4 px-6 align-top">
      <div className="flex items-center gap-2 mb-2">
      <div className="w-2 h-2 rounded-full bg-surface-dim"></div>
      <span className="font-label-sm text-label-sm font-bold text-on-surface-variant">TIDAK PUAS</span>
      </div>
      <div className="font-body-sm text-body-sm italic text-on-surface-variant line-clamp-2">"Toilet pria di sayap kiri airnya kecil."</div>
      </td>
      <td className="py-4 px-6 align-top font-body-sm text-body-sm text-on-surface-variant">11 Okt 2023</td>
      <td className="py-4 px-6 align-top text-center">
      <button className="text-on-surface-variant hover:text-error transition-colors p-2 rounded-full hover:bg-error-container/20">
      <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
      </button>
      </td>
      </tr>
      {/* Row 3 */}
      <tr className="hover:bg-surface-container-lowest transition-colors group">
      <td className="py-4 px-6 align-top">
      <div className="font-body-md text-body-md font-semibold text-on-surface">Keluarga Besar Bpk. Handoko</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">PJ: Hendra Handoko</div>
      </td>
      <td className="py-4 px-6 align-top font-body-sm text-body-sm text-on-surface">Ahmad Hidayat</td>
      <td className="py-4 px-6 align-top">
      <div className="font-body-sm text-body-sm text-on-surface line-clamp-2">Secara keseluruhan, bagaimana pengalaman kunjungan Anda di Istana Kepresidenan Cipanas?</div>
      </td>
      <td className="py-4 px-6 align-top">
      <div className="flex items-center gap-2 mb-2">
      <div className="w-2 h-2 rounded-full bg-primary-container"></div>
      <span className="font-label-sm text-label-sm font-bold text-on-surface">PUAS</span>
      </div>
      <div className="font-body-sm text-body-sm italic text-on-surface-variant line-clamp-2">"Sangat berkesan, taman terawat dengan baik."</div>
      </td>
      <td className="py-4 px-6 align-top font-body-sm text-body-sm text-on-surface-variant">10 Okt 2023</td>
      <td className="py-4 px-6 align-top text-center">
      <button className="text-on-surface-variant hover:text-error transition-colors p-2 rounded-full hover:bg-error-container/20">
      <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
      </button>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      {/* Pagination */}
      <div className="py-4 px-6 border-t border-[#E5E7EB] flex items-center justify-between bg-white">
      <span className="font-body-sm text-body-sm text-on-surface-variant">Menampilkan 1-3 dari 128 data</span>
      <div className="flex items-center gap-1">
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container-highest transition-colors disabled:opacity-50" disabled="">
      <span className="material-symbols-outlined text-[18px]" data-icon="chevron_left">chevron_left</span>
      </button>
      <button className="w-8 h-8 flex items-center justify-center rounded bg-primary-container text-white font-label-sm text-label-sm font-bold">1</button>
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container-highest transition-colors font-label-sm text-label-sm">2</button>
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container-highest transition-colors font-label-sm text-label-sm">3</button>
      <span className="font-body-sm text-body-sm text-outline mx-1">...</span>
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container-highest transition-colors">
      <span className="material-symbols-outlined text-[18px]" data-icon="chevron_right">chevron_right</span>
      </button>
      </div>
      </div>
      </div>
      </div>
    </div>
  );
}
