import { useNavigate } from 'react-router-dom';

export default function KuesionerForm() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Content Canvas */}
      <div className="p-8 flex-1">
      <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-8">
      <div>
      <h1 className="font-h1 text-h1 text-on-surface mb-2">Tambah Kuesioner</h1>
      <p className="text-on-surface-variant font-body-md">Silakan isi formulir di bawah ini untuk membuat kuesioner baru bagi pengunjung Istana Kepresidenan Cipanas.</p>
      </div>
      <a className="flex items-center gap-2 text-primary font-bold hover:underline mb-2" href="#">
      <span className="material-symbols-outlined">arrow_back</span>
                              Kembali ke Daftar
                          </a>
      </div>
      <form className="space-y-6">
      {/* Form Card: Informasi Dasar */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden">
      <div className="px-6 py-4 border-b border-outline-variant bg-surface-container-low">
      <h2 className="font-h3 text-h3 text-on-surface flex items-center gap-2">
      <span className="material-symbols-outlined text-primary">info</span>
                                      Informasi Dasar
                                  </h2>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
      <label className="block font-label-md text-label-md text-on-surface-variant">Judul Kuesioner <span className="text-error">*</span></label>
      <input className="w-full h-12 px-4 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none transition-all font-body-sm" placeholder="Contoh: Kepuasan Pengunjung 2024" type="text"/>
      </div>
      <div className="space-y-2">
      <label className="block font-label-md text-label-md text-on-surface-variant">Target Audiens <span className="text-error">*</span></label>
      <select className="w-full h-12 px-4 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none transition-all font-body-sm appearance-none bg-no-repeat bg-[right_1rem_center] bg-[length:1.5em_1.5em]" style={{backgroundImage: "url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 fill=%27none%27 viewBox=%270 0 24 24%27 stroke=%27%234d4637%27%3E%3Cpath stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%272%27 d=%27M19 9l-7 7-7-7%27/%3E%3C/svg%3E')"}}>
      <option value="">Pilih Target</option>
      <option value="umum">Semua Pengunjung (Umum)</option>
      <option value="vip">Tamu Kenegaraan / VIP</option>
      <option value="instansi">Instansi Pendidikan</option>
      <option value="internal">Pegawai Internal</option>
      </select>
      </div>
      <div className="md:col-span-2 space-y-2">
      <label className="block font-label-md text-label-md text-on-surface-variant">Deskripsi <span className="text-error">*</span></label>
      <textarea className="w-full px-4 py-3 rounded-lg border border-outline-variant focus:ring-2 focus:ring-primary-container focus:border-primary-container outline-none transition-all font-body-sm resize-none" placeholder="Jelaskan tujuan dari kuesioner ini secara singkat..." rows="4"></textarea>
      </div>
      </div>
      </div>
      {/* Form Card: Daftar Pertanyaan (Bento-ish Layout) */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden">
      <div className="px-6 py-4 border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
      <h2 className="font-h3 text-h3 text-on-surface flex items-center gap-2">
      <span className="material-symbols-outlined text-primary">format_list_bulleted</span>
                                      Pertanyaan Kuesioner
                                  </h2>
      <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-on-secondary rounded-lg font-label-md text-label-md hover:opacity-90 transition-all" type="button">
      <span className="material-symbols-outlined text-sm">add</span>
                                      TAMBAH PERTANYAAN
                                  </button>
      </div>
      <div className="p-6 space-y-4">
      {/* Question Item 1 */}
      <div className="p-5 border border-outline-variant rounded-lg bg-surface-bright flex gap-4 group hover:border-primary-container transition-all">
      <div className="flex-none">
      <div className="w-8 h-8 rounded-full bg-primary-fixed-dim text-on-primary-fixed flex items-center justify-center font-bold">1</div>
      </div>
      <div className="flex-grow space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="md:col-span-2">
      <input className="w-full h-10 px-3 border-b border-outline-variant focus:border-primary bg-transparent outline-none transition-all font-body-md" placeholder="Tuliskan pertanyaan di sini..." type="text" value="Bagaimana tingkat kepuasan Anda terhadap keramahan pemandu kami?"/>
      </div>
      <div>
      <select className="w-full h-10 px-3 border-b border-outline-variant focus:border-primary bg-transparent outline-none transition-all font-label-sm">
      <option>Skala (1-5)</option>
      <option>Pilihan Ganda</option>
      <option>Isian Singkat</option>
      <option>Paragraf</option>
      </select>
      </div>
      </div>
      <div className="flex items-center gap-6">
      <label className="flex items-center gap-2 cursor-pointer">
      <input checked="" className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary-container" type="checkbox"/>
      <span className="text-sm text-on-surface-variant">Wajib Diisi</span>
      </label>
      </div>
      </div>
      <div className="flex-none flex flex-col gap-2">
      <button className="p-2 text-outline-variant hover:text-error transition-colors" type="button">
      <span className="material-symbols-outlined">delete</span>
      </button>
      <button className="p-2 text-outline-variant hover:text-primary transition-colors cursor-move" type="button">
      <span className="material-symbols-outlined">drag_indicator</span>
      </button>
      </div>
      </div>
      {/* Question Item 2 (Add Suggestion) */}
      <div className="p-5 border border-dashed border-outline-variant rounded-lg bg-surface-container-low opacity-60 hover:opacity-100 transition-all cursor-pointer flex flex-col items-center justify-center py-10">
      <span className="material-symbols-outlined text-4xl text-outline-variant mb-2">add_circle</span>
      <p className="font-label-md text-label-md text-on-surface-variant">Klik untuk menambahkan butir pertanyaan baru</p>
      </div>
      </div>
      </div>
      {/* Actions */}
      <div className="flex justify-end items-center gap-4 py-6">
      <button className="px-8 py-3 rounded-lg border border-outline-variant text-on-surface-variant font-label-md text-label-md hover:bg-surface-container-high transition-all" type="button">
                                  BATALKAN
                              </button>
      <button className="px-10 py-3 rounded-lg bg-primary-container text-on-primary-container font-h3 text-label-md font-bold shadow-md hover:brightness-110 active:scale-95 transition-all" type="submit">
                                  SIMPAN KUESIONER
                              </button>
      </div>
      </form>
      </div>
      </div>
      {/* Footer */}
    </div>
  );
}
