import { useNavigate } from 'react-router-dom';

export default function PenilaianForm() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Main Content Canvas */}
      <main className="ml-[240px] pt-16 min-h-screen flex flex-col">
      <div className="flex-1 p-8 max-w-5xl mx-auto w-full">
      {/* Page Header Section */}
      <div className="mb-8">
      <h2 className="font-h2 text-h2 text-on-surface mb-2">Tambah Penilaian</h2>
      <p className="text-on-surface-variant font-body-md max-w-2xl">
                          Silakan lengkapi formulir di bawah ini untuk menambahkan data penilaian pengunjung baru. Data ini akan digunakan untuk laporan kepuasan publik tahunan Istana Kepresidenan Cipanas.
                      </p>
      </div>
      {/* Form Card: Bento-inspired layout */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-outline-variant/30 overflow-hidden">
      <div className="p-8">
      <form className="space-y-8">
      {/* Visitor & Date Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-2">
      <label className="font-label-md text-label-md text-on-surface-variant block">Nama Pengunjung</label>
      <div className="relative">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant">search</span>
      <input className="w-full h-12 pl-10 pr-4 bg-white border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary transition-all font-body-sm" placeholder="Cari nama pengunjung..." type="text"/>
      </div>
      <p className="text-[11px] text-outline-variant italic">Ketik minimal 3 karakter untuk mencari dari basis data tamu.</p>
      </div>
      <div className="space-y-2">
      <label className="font-label-md text-label-md text-on-surface-variant block">Tanggal Kunjungan</label>
      <div className="relative">
      <input className="w-full h-12 px-4 bg-white border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary transition-all font-body-sm appearance-none" type="date"/>
      </div>
      </div>
      </div>
      {/* Rating Selector Section */}
      <div className="space-y-4 p-6 bg-surface-container-low rounded-lg border border-outline-variant/20">
      <label className="font-label-md text-label-md text-on-surface-variant block text-center">Tingkat Kepuasan Layanan</label>
      <div className="flex justify-center items-center gap-4 star-rating flex-row-reverse">
      {/* Hidden Radio inputs for 5 to 1 */}
      <input className="hidden" id="star5" name="rating" type="radio" value="5"/>
      <label className="cursor-pointer group" htmlFor="star5">
      <span className="material-symbols-outlined text-4xl transition-all scale-100 group-hover:scale-125">star</span>
      </label>
      <input className="hidden" id="star4" name="rating" type="radio" value="4"/>
      <label className="cursor-pointer group" htmlFor="star4">
      <span className="material-symbols-outlined text-4xl transition-all scale-100 group-hover:scale-125">star</span>
      </label>
      <input className="hidden" id="star3" name="rating" type="radio" value="3"/>
      <label className="cursor-pointer group" htmlFor="star3">
      <span className="material-symbols-outlined text-4xl transition-all scale-100 group-hover:scale-125">star</span>
      </label>
      <input className="hidden" id="star2" name="rating" type="radio" value="2"/>
      <label className="cursor-pointer group" htmlFor="star2">
      <span className="material-symbols-outlined text-4xl transition-all scale-100 group-hover:scale-125">star</span>
      </label>
      <input className="hidden" id="star1" name="rating" type="radio" value="1"/>
      <label className="cursor-pointer group" htmlFor="star1">
      <span className="material-symbols-outlined text-4xl transition-all scale-100 group-hover:scale-125">star</span>
      </label>
      </div>
      <div className="flex justify-between px-12 text-[11px] text-outline-variant uppercase font-bold tracking-widest">
      <span>Sangat Buruk</span>
      <span>Luar Biasa</span>
      </div>
      </div>
      {/* Comments Section */}
      <div className="space-y-2">
      <label className="font-label-md text-label-md text-on-surface-variant block">Komentar &amp; Saran</label>
      <textarea className="w-full p-4 bg-white border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary-container focus:border-primary transition-all font-body-sm resize-none" placeholder="Tuliskan pengalaman atau saran dari pengunjung di sini..." rows="5"></textarea>
      <div className="flex justify-end">
      <span className="text-[11px] text-outline-variant">Maksimal 500 karakter</span>
      </div>
      </div>
      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-4 pt-6 border-t border-outline-variant/30">
      <button className="px-8 h-12 flex items-center justify-center font-label-md text-label-md text-primary border border-primary bg-transparent hover:bg-primary/5 transition-all rounded-lg" type="button">
                                      Batal
                                  </button>
      <button className="px-10 h-12 flex items-center justify-center font-label-md text-label-md text-white bg-primary-container hover:brightness-110 active:scale-95 transition-all rounded-lg shadow-md shadow-primary-container/20" type="submit">
                                      Simpan Penilaian
                                  </button>
      </div>
      </form>
      </div>
      </div>
      {/* Information Card (Sidebar-like Context) */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="p-6 bg-surface-container-low rounded-xl border-l-4 border-primary shadow-sm">
      <span className="material-symbols-outlined text-primary mb-2">history</span>
      <h4 className="font-label-md text-label-md text-on-surface mb-1">Entri Terakhir</h4>
      <p className="text-body-sm text-on-surface-variant">Ahmad Subarjo - 4 Bintang</p>
      <p className="text-[10px] text-outline-variant">15 menit yang lalu</p>
      </div>
      <div className="p-6 bg-surface-container-low rounded-xl border-l-4 border-primary shadow-sm">
      <span className="material-symbols-outlined text-primary mb-2">analytics</span>
      <h4 className="font-label-md text-label-md text-on-surface mb-1">Rata-rata Rating</h4>
      <p className="text-body-sm text-on-surface-variant">4.8 / 5.0 (Bulan ini)</p>
      <p className="text-[10px] text-outline-variant">Meningkat 2% dari bulan lalu</p>
      </div>
      <div className="p-6 bg-surface-container-low rounded-xl border-l-4 border-primary shadow-sm">
      <span className="material-symbols-outlined text-primary mb-2">security</span>
      <h4 className="font-label-md text-label-md text-on-surface mb-1">Privasi Data</h4>
      <p className="text-body-sm text-on-surface-variant">Data terenkripsi aman</p>
      <p className="text-[10px] text-outline-variant">Sesuai standar ISO 27001</p>
      </div>
      </div>
      </div>
      {/* Footer Shell */}
      </main>
    </div>
  );
}
