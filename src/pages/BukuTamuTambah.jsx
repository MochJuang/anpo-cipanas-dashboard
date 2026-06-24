import { useNavigate } from 'react-router-dom';

export default function BukuTamuTambah() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      <main className="ml-[240px] pt-[64px] min-h-screen pb-12 bg-background">
      <div className="px-8 py-6 max-w-container_max_width mx-auto">
      <nav aria-label="Breadcrumb" className="flex text-body-sm font-body-sm text-secondary mb-6">
      <ol className="inline-flex items-center space-x-1 md:space-x-2">
      <li className="inline-flex items-center">
      <a className="hover:text-primary transition-colors" href="#">Dashboard</a>
      </li>
      <li>
      <div className="flex items-center">
      <span className="material-symbols-outlined text-[16px] mx-1">chevron_right</span>
      <a className="hover:text-primary transition-colors" href="#">Buku Tamu</a>
      </div>
      </li>
      <li aria-current="page">
      <div className="flex items-center">
      <span className="material-symbols-outlined text-[16px] mx-1">chevron_right</span>
      <span className="text-on-surface font-medium">Tambah Kunjungan</span>
      </div>
      </li>
      </ol>
      </nav>
      <div className="max-w-[760px] mx-auto">
      <div className="mb-8">
      <h1 className="font-h2 text-h2 text-on-surface">Tambah Kunjungan</h1>
      <p className="font-body-md text-body-md text-secondary mt-2">Masukkan detail rombongan tamu yang akan berkunjung ke Istana Cipanas.</p>
      </div>
      <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border border-surface-variant overflow-hidden">
      <form>
      <div className="p-8">
      <div className="flex items-center gap-3 mb-6">
      <div className="w-1 h-6 bg-primary-container rounded-full"></div>
      <h2 className="font-h3 text-h3 text-on-surface">Data Rombongan</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
      <div className="space-y-1.5">
      <label className="block font-label-md text-label-md text-on-surface">Nama Rombongan <span className="text-error">*</span></label>
      <input className="w-full h-12 px-4 bg-surface-container-lowest border border-surface-variant rounded focus:ring-2 focus:ring-primary-container focus:border-transparent font-body-sm text-body-sm text-on-surface placeholder:text-secondary-fixed-dim transition-shadow" placeholder="Masukkan nama instansi/kelompok" type="text"/>
      </div>
      <div className="space-y-1.5">
      <label className="block font-label-md text-label-md text-on-surface">Nomor Telepon <span className="text-error">*</span></label>
      <input className="w-full h-12 px-4 bg-surface-container-lowest border border-surface-variant rounded focus:ring-2 focus:ring-primary-container focus:border-transparent font-body-sm text-body-sm text-on-surface placeholder:text-secondary-fixed-dim transition-shadow" placeholder="Contoh: 081234567890" type="tel"/>
      </div>
      <div className="space-y-1.5">
      <label className="block font-label-md text-label-md text-on-surface">Nama Penanggung Jawab <span className="text-error">*</span></label>
      <input className="w-full h-12 px-4 bg-surface-container-lowest border border-surface-variant rounded focus:ring-2 focus:ring-primary-container focus:border-transparent font-body-sm text-body-sm text-on-surface placeholder:text-secondary-fixed-dim transition-shadow" placeholder="Nama lengkap ketua rombongan" type="text"/>
      </div>
      <div className="space-y-1.5">
      <label className="block font-label-md text-label-md text-on-surface">Pemandu</label>
      <div className="relative">
      <select className="w-full h-12 px-4 appearance-none bg-surface-container-lowest border border-surface-variant rounded focus:ring-2 focus:ring-primary-container focus:border-transparent font-body-sm text-body-sm text-on-surface transition-shadow">
      <option disabled="" selected="" value="">Pilih Pemandu (Opsional)</option>
      <option value="1">Budi Santoso</option>
      <option value="2">Siti Aminah</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-secondary">
      <span className="material-symbols-outlined">expand_more</span>
      </div>
      </div>
      </div>
      <div className="space-y-1.5">
      <label className="block font-label-md text-label-md text-on-surface">Jumlah Peserta <span className="text-error">*</span></label>
      <div className="flex items-center w-full h-12 border border-surface-variant rounded overflow-hidden bg-surface-container-lowest focus-within:ring-2 focus-within:ring-primary-container">
      <button className="px-4 h-full bg-surface-container-low hover:bg-surface-variant text-secondary transition-colors" type="button">
      <span className="material-symbols-outlined text-[20px]">remove</span>
      </button>
      <input className="flex-1 h-full text-center border-none focus:ring-0 font-body-sm text-body-sm text-on-surface" min="1" type="number" value="1"/>
      <button className="px-4 h-full bg-surface-container-low hover:bg-surface-variant text-secondary transition-colors" type="button">
      <span className="material-symbols-outlined text-[20px]">add</span>
      </button>
      </div>
      </div>
      <div className="space-y-1.5 md:row-span-2">
      <label className="block font-label-md text-label-md text-on-surface">Catatan</label>
      <textarea className="w-full h-[126px] p-4 bg-surface-container-lowest border border-surface-variant rounded focus:ring-2 focus:ring-primary-container focus:border-transparent font-body-sm text-body-sm text-on-surface placeholder:text-secondary-fixed-dim transition-shadow resize-none" placeholder="Informasi tambahan terkait kunjungan..."></textarea>
      </div>
      <div className="space-y-1.5">
      <label className="block font-label-md text-label-md text-on-surface">Tanggal Kunjungan <span className="text-error">*</span></label>
      <input className="w-full h-12 px-4 bg-surface-container-lowest border border-surface-variant rounded focus:ring-2 focus:ring-primary-container focus:border-transparent font-body-sm text-body-sm text-on-surface transition-shadow" type="date"/>
      </div>
      </div>
      <div className="mt-8 space-y-3">
      <label className="block font-label-md text-label-md text-on-surface">Status Kunjungan</label>
      <div className="flex flex-wrap gap-3">
      <label className="cursor-pointer">
      <input checked="" className="peer sr-only" name="status" type="radio" value="terdaftar"/>
      <div className="px-5 py-2.5 rounded-full border border-surface-variant text-secondary font-label-sm text-label-sm uppercase tracking-wide peer-checked:bg-surface-container-high peer-checked:text-on-surface peer-checked:border-on-surface transition-all">
                                                  Terdaftar
                                              </div>
      </label>
      <label className="cursor-pointer">
      <input className="peer sr-only" name="status" type="radio" value="aktif"/>
      <div className="px-5 py-2.5 rounded-full border border-surface-variant text-secondary font-label-sm text-label-sm uppercase tracking-wide peer-checked:bg-primary-container peer-checked:text-on-primary-container peer-checked:border-primary-container transition-all">
                                                  Aktif
                                              </div>
      </label>
      <label className="cursor-pointer">
      <input className="peer sr-only" name="status" type="radio" value="selesai"/>
      <div className="px-5 py-2.5 rounded-full border border-surface-variant text-secondary font-label-sm text-label-sm uppercase tracking-wide peer-checked:bg-on-surface peer-checked:text-surface peer-checked:border-on-surface transition-all">
                                                  Selesai
                                              </div>
      </label>
      </div>
      </div>
      </div>
      <div className="px-8 py-5 bg-surface-container-low border-t border-surface-variant flex items-center justify-end gap-4">
      <button className="px-6 h-12 rounded border border-primary-container text-primary-container font-label-md text-label-md hover:bg-primary-container/10 transition-colors" type="button">
                                      Batal
                                  </button>
      <button className="px-6 h-12 rounded bg-primary-container text-on-primary-container font-label-md text-label-md hover:bg-inverse-primary transition-colors shadow-sm" type="submit">
                                      Simpan Kunjungan
                                  </button>
      </div>
      </form>
      </div>
      </div>
      </div>
      </main>
    </div>
  );
}
