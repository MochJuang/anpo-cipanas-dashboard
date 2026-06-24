import { useNavigate } from 'react-router-dom';

export default function PemanduForm() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Main Content Area */}
      <main className="ml-[240px] pt-16 flex-1 h-full overflow-y-auto bg-background p-8">
      <div className="max-w-[1000px] mx-auto w-full flex flex-col items-center">
      {/* Breadcrumb */}
      <nav className="w-full max-w-[520px] mb-6 flex items-center gap-2 text-on-surface-variant">
      <a className="font-body-sm text-body-sm hover:text-primary transition-colors" href="#">Dashboard</a>
      <span className="material-symbols-outlined text-[16px]">chevron_right</span>
      <a className="font-body-sm text-body-sm hover:text-primary transition-colors" href="#">Pemandu</a>
      <span className="material-symbols-outlined text-[16px]">chevron_right</span>
      <span className="font-label-md text-label-md text-on-surface">Tambah Pemandu</span>
      </nav>
      {/* Form Card */}
      <div className="w-full max-w-[520px] bg-surface-container-lowest rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="p-8">
      <div className="mb-8 text-center">
      <h1 className="font-h2 text-h2 text-on-surface">Data Pemandu</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">Lengkapi informasi detail pemandu istana di bawah ini.</p>
      </div>
      <form action="#" className="flex flex-col gap-6" method="POST">
      {/* Upload Area */}
      <div className="flex flex-col items-center gap-3">
      <label className="font-label-md text-label-md text-on-surface self-start mb-1">Foto Profil (Opsional)</label>
      <div className="w-32 h-32 rounded-full border-2 border-dashed border-outline-variant bg-surface flex flex-col items-center justify-center cursor-pointer hover:bg-surface-container-low transition-colors group relative overflow-hidden">
      <span className="material-symbols-outlined text-[32px] text-primary-container group-hover:scale-110 transition-transform">photo_camera</span>
      <span className="font-label-sm text-label-sm text-on-surface-variant mt-2">Unggah</span>
      <input accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" type="file"/>
      </div>
      <p className="font-label-sm text-label-sm text-tertiary mt-1">Format: JPG, PNG (Maks. 2MB)</p>
      </div>
      {/* Divider */}
      <div className="h-px w-full bg-outline-variant/50 my-2"></div>
      {/* Inputs Grid */}
      <div className="grid grid-cols-1 gap-5">
      {/* Nama Lengkap */}
      <div className="flex flex-col gap-1.5">
      <label className="font-label-md text-label-md text-on-surface" htmlFor="nama">Nama Lengkap <span className="text-error">*</span></label>
      <input className="h-12 w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2 text-on-surface font-body-sm placeholder:text-on-surface-variant/50 focus:ring-0 transition-shadow" id="nama" name="nama" placeholder="Masukkan nama lengkap pemandu" required="" type="text"/>
      </div>
      {/* NIP / No Identitas */}
      <div className="flex flex-col gap-1.5">
      <label className="font-label-md text-label-md text-on-surface" htmlFor="nip">NIP / No. Identitas <span className="text-error">*</span></label>
      <input className="h-12 w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2 text-on-surface font-body-sm placeholder:text-on-surface-variant/50 focus:ring-0 transition-shadow" id="nip" name="nip" placeholder="Contoh: 1980123456789" required="" type="text"/>
      </div>
      {/* Nomor Telepon */}
      <div className="flex flex-col gap-1.5">
      <label className="font-label-md text-label-md text-on-surface" htmlFor="phone">Nomor Telepon <span className="text-error">*</span></label>
      <input className="h-12 w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2 text-on-surface font-body-sm placeholder:text-on-surface-variant/50 focus:ring-0 transition-shadow" id="phone" name="phone" placeholder="Contoh: 081234567890" required="" type="tel"/>
      </div>
      </div>
      {/* Actions */}
      <div className="flex items-center justify-end gap-4 mt-6 pt-6 border-t border-outline-variant/50">
      <button className="px-6 py-3 rounded-DEFAULT font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-highest transition-colors" type="button">
                                      Batal
                                  </button>
      <button className="px-6 py-3 rounded-DEFAULT font-label-md text-label-md bg-primary-container text-on-primary shadow-sm hover:bg-primary-container/90 transition-colors flex items-center gap-2" type="submit">
      <span className="material-symbols-outlined text-[18px]">save</span>
                                      Simpan Pemandu
                                  </button>
      </div>
      </form>
      </div>
      </div>
      {/* Footer alignment spacing */}
      <div className="h-16"></div>
      </div>
      </main>
    </div>
  );
}
