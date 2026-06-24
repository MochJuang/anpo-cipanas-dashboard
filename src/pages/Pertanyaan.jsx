import { useNavigate } from 'react-router-dom';

export default function Pertanyaan() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Main Canvas */}
      <main className="flex-1 overflow-y-auto mt-16 px-6 py-5">
      <div className="max-w-container_max_width mx-auto space-y-6">
      {/* Action Bar */}
      <div className="flex justify-between items-center bg-[#FFFFFF] p-4 rounded-xl shadow-sm border border-[#E5E7EB]">
      <div className="relative w-96">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
      <input className="w-full h-10 pl-10 pr-4 bg-surface border border-outline-variant rounded-lg font-body-sm text-body-sm focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-all" placeholder="Cari pertanyaan..." type="text"/>
      </div>
      <button className="bg-primary-container hover:bg-primary text-[#FFFFFF] font-label-md text-label-sm px-6 h-10 rounded-lg flex items-center gap-2 transition-colors shadow-sm">
      <span className="material-symbols-outlined text-[18px]">add</span>
                              Tambah Pertanyaan
                          </button>
      </div>
      {/* Bento Grid Layout for Data & Form */}
      <div className="grid grid-cols-12 gap-6">
      {/* Table Section (Left) */}
      <div className="col-span-12 bg-[#FFFFFF] rounded-xl shadow-sm border border-[#E5E7EB] overflow-hidden flex flex-col">
      <div className="p-6 border-b border-[#E5E7EB] flex justify-between items-center bg-[#FFFFFF]">
      <h2 className="font-h3 text-[20px] font-semibold text-on-surface">Daftar Pertanyaan</h2>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Total: 4 Pertanyaan</span>
      </div>
      <div className="overflow-x-auto flex-1">
      <table className="w-full text-left border-collapse">
      <thead className="bg-[#F9FAFB] font-label-md text-label-sm text-on-surface-variant border-b border-[#E5E7EB]">
      <tr>
      <th className="py-4 px-6 font-medium">Teks Pertanyaan</th>
      <th className="py-4 px-6 font-medium w-32">Status</th>
      <th className="py-4 px-6 font-medium w-24 text-right">Aksi</th>
      </tr>
      </thead>
      <tbody className="font-body-sm text-body-sm divide-y divide-[#E5E7EB]">
      <tr className="hover:bg-[#F9FAFB] transition-colors group">
      <td className="py-4 px-6 text-on-surface">Seberapa puaskah Anda dengan pelayanan pemandu istana?</td>
      <td className="py-4 px-6">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-primary-container text-on-primary font-label-sm text-[10px] uppercase font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                                                      Aktif
                                                  </span>
      </td>
      <td className="py-4 px-6 text-right">
      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-secondary hover:text-primary transition-colors p-1" title="Edit">
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-secondary hover:text-error transition-colors p-1" title="Hapus">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      <tr className="hover:bg-[#F9FAFB] transition-colors group">
      <td className="py-4 px-6 text-on-surface">Apakah fasilitas yang disediakan sudah memadai?</td>
      <td className="py-4 px-6">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-primary-container text-on-primary font-label-sm text-[10px] uppercase font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                                                      Aktif
                                                  </span>
      </td>
      <td className="py-4 px-6 text-right">
      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-secondary hover:text-primary transition-colors p-1" title="Edit">
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-secondary hover:text-error transition-colors p-1" title="Hapus">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      <tr className="hover:bg-[#F9FAFB] transition-colors group">
      <td className="py-4 px-6 text-on-surface">Bagaimana kebersihan area toilet pengunjung?</td>
      <td className="py-4 px-6">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-variant text-on-surface-variant font-label-sm text-[10px] uppercase font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-on-surface-variant"></span>
                                                      Nonaktif
                                                  </span>
      </td>
      <td className="py-4 px-6 text-right">
      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-secondary hover:text-primary transition-colors p-1" title="Edit">
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-secondary hover:text-error transition-colors p-1" title="Hapus">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      <tr className="hover:bg-[#F9FAFB] transition-colors group">
      <td className="py-4 px-6 text-on-surface">Apakah Anda akan merekomendasikan Istana Cipanas?</td>
      <td className="py-4 px-6">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-primary-container text-on-primary font-label-sm text-[10px] uppercase font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                                                      Aktif
                                                  </span>
      </td>
      <td className="py-4 px-6 text-right">
      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-secondary hover:text-primary transition-colors p-1" title="Edit">
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-secondary hover:text-error transition-colors p-1" title="Hapus">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      </div>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      </div>
      {/* Form Panel Section (Right) */}
      </div>
      </div>
      </main>
      {/* Footer */}
    </div>
  );
}
