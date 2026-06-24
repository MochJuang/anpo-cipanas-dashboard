import { useNavigate } from 'react-router-dom';

export default function BukuTamu() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Main Canvas */}
      <main className="flex-1 mt-16 p-8">
      {/* Breadcrumbs */}
      <nav className="text-on-surface-variant mb-6 font-body-sm text-body-sm">
                      Dashboard › Data Kunjungan › <span className="text-primary font-bold">Buku Tamu</span>
      </nav>
      <h2 className="font-h2 text-h2 text-on-surface mb-8">Buku Tamu</h2>
      {/* Action Bar */}
      <div className="bg-white p-6 rounded-[12px] shadow-[0_4px_16px_rgba(0,0,0,0.06)] mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
      <div className="relative w-full md:w-64">
      <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-outline-variant">search</span>
      <input className="w-full pl-10 pr-4 h-[48px] border border-gray-200 rounded focus:ring-2 focus:ring-primary-container focus:border-transparent outline-none bg-surface-lowest" placeholder="Cari nama rombongan..." type="text"/>
      </div>
      <div className="flex gap-2">
      <button className="px-4 h-[48px] rounded border border-primary-container bg-primary/10 text-primary font-medium">Semua</button>
      <button className="px-4 h-[48px] rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container-lowest font-medium">Aktif</button>
      <button className="px-4 h-[48px] rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container-lowest font-medium">Selesai</button>
      <button className="px-4 h-[48px] rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container-lowest font-medium">Mendatang</button>
      </div>
      </div>
      <div className="flex gap-4 w-full md:w-auto justify-end">
      <div className="relative">
      <input className="h-[48px] px-4 border border-gray-200 rounded focus:ring-2 focus:ring-primary-container focus:border-transparent outline-none bg-surface-lowest text-on-surface-variant" type="date"/>
      </div>
      <button className="h-[48px] px-6 bg-primary-container text-white font-bold rounded flex items-center gap-2 hover:bg-[#b59542] transition-colors shadow-sm">
      <span className="material-symbols-outlined text-[20px]">add</span>
                              Tambah Kunjungan
                          </button>
      </div>
      </div>
      {/* Export Bar */}
      <div className="flex justify-end gap-3 mb-4 text-on-surface-variant font-body-sm text-body-sm">
      <span className="font-medium">Export:</span>
      <button className="hover:text-primary transition-colors">CSV</button> ·
                      <button className="hover:text-primary transition-colors">Excel</button> ·
                      <button className="hover:text-primary transition-colors">PDF</button> ·
                      <button className="hover:text-primary transition-colors">Print</button>
      </div>
      {/* Table Card */}
      <div className="bg-white rounded-[12px] shadow-[0_4px_16px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="border-b border-gray-200 bg-surface-container-lowest text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
      <th className="p-4 w-12">NO.</th>
      <th className="p-4">NAMA ROMBONGAN</th>
      <th className="p-4">JUMLAH</th>
      <th className="p-4">PENANGGUNG JAWAB</th>
      <th className="p-4">NO. TELEPON</th>
      <th className="p-4">TANGGAL</th>
      <th className="p-4">PEMANDU</th>
      <th className="p-4">STATUS</th>
      <th className="p-4 text-right">AKSI</th>
      </tr>
      </thead>
      <tbody className="divide-y divide-gray-100">
      <tr className="hover:bg-surface transition-colors group">
      <td className="p-4 text-outline-variant">1</td>
      <td className="p-4 font-medium text-on-surface">SMP Negeri 1 Bogor</td>
      <td className="p-4 text-on-surface-variant">45</td>
      <td className="p-4 text-on-surface-variant">Budi Santoso</td>
      <td className="p-4 text-on-surface-variant">081234567890</td>
      <td className="p-4 text-on-surface-variant">12 Okt 2024</td>
      <td className="p-4 text-primary font-medium">Ahmad Yani</td>
      <td className="p-4"><span className="inline-flex items-center gap-1.5 text-primary font-medium text-xs px-2 py-1 bg-primary/10 rounded"><span className="w-2 h-2 rounded-full bg-primary"></span> AKTIF</span></td>
      <td className="p-4 text-right">
      <button className="text-outline-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
      </td>
      </tr>
      <tr className="hover:bg-surface transition-colors group">
      <td className="p-4 text-outline-variant">2</td>
      <td className="p-4 font-medium text-on-surface">Kementerian Dalam Negeri</td>
      <td className="p-4 text-on-surface-variant">12</td>
      <td className="p-4 text-on-surface-variant">Siti Aminah</td>
      <td className="p-4 text-on-surface-variant">089876543210</td>
      <td className="p-4 text-on-surface-variant">10 Okt 2024</td>
      <td className="p-4 text-primary font-medium">Dewi Lestari</td>
      <td className="p-4"><span className="inline-flex items-center gap-1.5 text-slate-500 font-medium text-xs px-2 py-1 bg-gray-100 rounded"><span className="w-2 h-2 rounded-full bg-slate-500"></span> SELESAI</span></td>
      <td className="p-4 text-right">
      <button className="text-outline-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
      </td>
      </tr>
      <tr className="hover:bg-surface transition-colors group">
      <td className="p-4 text-outline-variant">3</td>
      <td className="p-4 font-medium text-on-surface">Universitas Indonesia - Sejarah</td>
      <td className="p-4 text-on-surface-variant">30</td>
      <td className="p-4 text-on-surface-variant">Dr. Hendra</td>
      <td className="p-4 text-on-surface-variant">081122334455</td>
      <td className="p-4 text-on-surface-variant">15 Okt 2024</td>
      <td className="p-4 text-outline-variant italic">Belum ditentukan</td>
      <td className="p-4"><span className="inline-flex items-center gap-1.5 text-slate-500 font-medium text-xs px-2 py-1 bg-gray-100 rounded"><span className="w-2 h-2 rounded-full bg-slate-500"></span> MENDATANG</span></td>
      <td className="p-4 text-right">
      <button className="text-outline-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
      </td>
      </tr>
      <tr className="hover:bg-surface transition-colors group">
      <td className="p-4 text-outline-variant">4</td>
      <td className="p-4 font-medium text-on-surface">Rombongan Keluarga H. Muh</td>
      <td className="p-4 text-on-surface-variant">8</td>
      <td className="p-4 text-on-surface-variant">Haji Muh</td>
      <td className="p-4 text-on-surface-variant">085566778899</td>
      <td className="p-4 text-on-surface-variant">12 Okt 2024</td>
      <td className="p-4 text-primary font-medium">Ahmad Yani</td>
      <td className="p-4"><span className="inline-flex items-center gap-1.5 text-primary font-medium text-xs px-2 py-1 bg-primary/10 rounded"><span className="w-2 h-2 rounded-full bg-primary"></span> AKTIF</span></td>
      <td className="p-4 text-right">
      <button className="text-outline-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
      </td>
      </tr>
      <tr className="hover:bg-surface transition-colors group">
      <td className="p-4 text-outline-variant">5</td>
      <td className="p-4 font-medium text-on-surface">DPRD Jawa Barat</td>
      <td className="p-4 text-on-surface-variant">25</td>
      <td className="p-4 text-on-surface-variant">Bagus Pramono</td>
      <td className="p-4 text-on-surface-variant">087788990011</td>
      <td className="p-4 text-on-surface-variant">08 Okt 2024</td>
      <td className="p-4 text-primary font-medium">Budi Purnomo</td>
      <td className="p-4"><span className="inline-flex items-center gap-1.5 text-slate-500 font-medium text-xs px-2 py-1 bg-gray-100 rounded"><span className="w-2 h-2 rounded-full bg-slate-500"></span> SELESAI</span></td>
      <td className="p-4 text-right">
      <button className="text-outline-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      <div className="p-4 border-t border-gray-100 flex justify-between items-center text-on-surface-variant text-sm">
      <span>Menampilkan 1-5 dari 142 kunjungan</span>
      <div className="flex gap-1">
      <button className="px-3 py-1 border border-gray-200 rounded hover:bg-surface">«</button>
      <button className="px-3 py-1 border border-primary bg-primary text-white rounded">1</button>
      <button className="px-3 py-1 border border-gray-200 rounded hover:bg-surface">2</button>
      <button className="px-3 py-1 border border-gray-200 rounded hover:bg-surface">3</button>
      <button className="px-3 py-1 border border-gray-200 rounded hover:bg-surface">»</button>
      </div>
      </div>
      </div>
      </main>
      {/* Footer */}
    </div>
  );
}
