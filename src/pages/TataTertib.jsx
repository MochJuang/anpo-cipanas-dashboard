import { useNavigate } from 'react-router-dom';

export default function TataTertib() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Main Canvas */}
      <main className="flex-1 p-8 overflow-y-auto">
      {/* Header Section */}
      <div className="flex justify-between items-end mb-8">
      <div>
      <h1 className="font-h2 text-h2 text-on-surface mb-2">Manajemen Tata Tertib</h1>
      <p className="font-body-md text-body-md text-on-surface-variant">Kelola aturan dan regulasi kunjungan Istana Kepresidenan Cipanas.</p>
      </div>
      <button className="bg-primary-container text-white px-6 py-3 rounded-DEFAULT font-label-md text-label-md flex items-center gap-2 hover:bg-primary transition-colors shadow-md">
      <span className="material-symbols-outlined">add</span>
                          Tambah Aturan
                      </button>
      </div>
      {/* Table Card */}
      <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-outline-variant/30 overflow-hidden mb-8">
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-[#F9FAFB] border-b border-gray-200">
      <th className="py-4 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase w-[5%]">NO.</th>
      <th className="py-4 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase w-[10%] text-center">IKON</th>
      <th className="py-4 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase w-[35%]">TATA TERTIB (ID)</th>
      <th className="py-4 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase w-[35%]">TATA TERTIB (EN)</th>
      <th className="py-4 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase w-[15%] text-right">AKSI</th>
      </tr>
      </thead>
      <tbody className="font-body-sm text-body-sm">
      <tr className="border-b border-outline-variant/50 hover:bg-surface-container-lowest transition-colors group">
      <td className="py-4 px-6 text-on-surface-variant">01</td>
      <td className="py-4 px-6 text-center">
      <div className="w-[30px] h-[30px] mx-auto bg-primary-container/10 text-primary-container flex items-center justify-center rounded-full">
      <span className="material-symbols-outlined text-[18px]">block</span>
      </div>
      </td>
      <td className="py-4 px-6 text-on-surface">Kunjungan dapat dibatalkan apabila ada acara kenegaraan</td>
      <td className="py-4 px-6 text-on-surface-variant italic">Visits may be cancelled if a state event occurs</td>
      <td className="py-4 px-6 text-right space-x-2">
      <button className="text-on-surface-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined text-[20px]">edit</span></button>
      <button className="text-on-surface-variant hover:text-error transition-colors p-1"><span className="material-symbols-outlined text-[20px]">delete</span></button>
      </td>
      </tr>
      <tr className="border-b border-outline-variant/50 hover:bg-surface-container-lowest transition-colors group">
      <td className="py-4 px-6 text-on-surface-variant">02</td>
      <td className="py-4 px-6 text-center">
      <div className="w-[30px] h-[30px] mx-auto bg-primary-container/10 text-primary-container flex items-center justify-center rounded-full">
      <span className="material-symbols-outlined text-[18px]">money_off</span>
      </div>
      </td>
      <td className="py-4 px-6 text-on-surface">Tidak dipungut biaya apapun dalam bentuk apapun</td>
      <td className="py-4 px-6 text-on-surface-variant italic">No fees will be charged in any form</td>
      <td className="py-4 px-6 text-right space-x-2">
      <button className="text-on-surface-variant hover:text-primary transition-colors p-1"><span className="material-symbols-outlined text-[20px]">edit</span></button>
      <button className="text-on-surface-variant hover:text-error transition-colors p-1"><span className="material-symbols-outlined text-[20px]">delete</span></button>
      </td>
      </tr>
      {/* More rows would go here in a real app */}
      </tbody>
      </table>
      </div>
      <div className="py-3 px-6 border-t border-outline-variant bg-surface-container-lowest flex justify-between items-center text-sm text-on-surface-variant">
      <span className="">Menampilkan 1-2 dari 9 data</span>
      <div className="flex gap-1">
      <button className="p-1 text-outline hover:text-primary disabled:opacity-50"><span className="material-symbols-outlined text-[20px]">chevron_left</span></button>
      <button className="p-1 text-outline hover:text-primary"><span className="material-symbols-outlined text-[20px]">chevron_right</span></button>
      </div>
      </div>
      </div>
      {/* Form Section (Bento Grid Style) */}
      <div className="max-w-[600px] bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-outline-variant/30 p-6">
      <h3 className="font-h3 text-h3 text-on-surface mb-6 border-b border-outline-variant pb-4">Tambah / Edit Tata Tertib</h3>
      <div className="space-y-6">
      {/* Icon Upload */}
      <div>
      <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2">Ikon Representasi</label>
      <div className="flex items-center gap-4">
      <div className="w-[58px] h-[58px] border-2 border-dashed border-outline-variant rounded-lg flex items-center justify-center bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer group">
      <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">add_photo_alternate</span>
      </div>
      <div className="text-sm text-on-surface-variant">
      <p className="">Format: SVG atau PNG transparan</p>
      <p className="text-xs mt-1 opacity-75">Maks. 500kb. Ukuran ideal 64x64px.</p>
      </div>
      </div>
      </div>
      {/* Rule Text */}
      <div>
      <div className="flex border-b border-outline-variant mb-4">
      <button className="px-4 py-2 font-label-sm text-label-sm text-primary border-b-2 border-primary">Indonesian (ID)</button>
      <button className="px-4 py-2 font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors">English (EN)</button>
      </div>
      <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2">Deskripsi Aturan</label>
      <textarea className="w-full h-[120px] p-3 border border-outline-variant rounded-DEFAULT focus:ring-2 focus:ring-primary-container focus:border-primary-container resize-none font-body-sm text-body-sm" placeholder="Masukkan deskripsi tata tertib..."></textarea>
      </div>
      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant">
      <button className="px-6 py-2 rounded-DEFAULT border border-primary-container text-primary-container font-label-md text-label-md hover:bg-primary-container/5 transition-colors">Batal</button>
      <button className="px-6 py-2 rounded-DEFAULT bg-primary-container text-white font-label-md text-label-md hover:bg-primary transition-colors shadow-md">Simpan</button>
      </div>
      </div>
      </div>
      </main>
      {/* Footer */}
    </div>
  );
}
