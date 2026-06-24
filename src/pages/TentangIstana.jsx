import { useNavigate } from 'react-router-dom';

export default function TentangIstana() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Canvas */}
      <main className="flex-1 p-8 flex justify-center">
      {/* Form Card */}
      <div className="w-full max-w-[760px] bg-white rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="p-6 border-b border-[#E5E7EB]">
      <h1 className="font-h2 text-h2 text-on-surface mb-2">Tentang Istana</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Kelola informasi umum dan visual utama yang mewakili Istana Cipanas.</p>
      </div>
      <form className="p-8 space-y-8">
      {/* Image Uploads Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      {/* Icon Upload */}
      <div className="md:col-span-4 flex flex-col gap-3">
      <label className="font-label-md text-label-md text-on-surface">Ikon Utama</label>
      <div className="w-[76px] h-[76px] rounded-lg border border-dashed border-outline-variant flex items-center justify-center bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer group relative overflow-hidden">
      <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors text-3xl">upload_file</span>
      <input className="absolute inset-0 opacity-0 cursor-pointer" type="file"/>
      </div>
      <p className="font-body-sm text-[12px] text-outline-variant">Format: PNG, SVG. Maks 2MB.</p>
      </div>
      {/* Main Photo Upload */}
      <div className="md:col-span-8 flex flex-col gap-3">
      <label className="font-label-md text-label-md text-on-surface">Foto Utama</label>
      <div className="w-[200px] h-[118px] rounded-lg border border-dashed border-outline-variant flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer group relative overflow-hidden">
      <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors mb-1 text-2xl">add_photo_alternate</span>
      <span className="font-label-sm text-label-sm text-outline-variant group-hover:text-primary transition-colors">Unggah Foto</span>
      <input className="absolute inset-0 opacity-0 cursor-pointer" type="file"/>
      </div>
      <p className="font-body-sm text-[12px] text-outline-variant">Rekomendasi ukuran: 1200x800px. Maks 5MB.</p>
      </div>
      </div>
      {/* Content Editor Section */}
      <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center border-b border-[#E5E7EB] pb-2">
      <label className="font-label-md text-label-md text-on-surface">Deskripsi Istana</label>
      {/* Language Tabs */}
      <div className="flex gap-2 bg-surface-container-low p-1 rounded-lg">
      <button className="px-3 py-1 rounded bg-white shadow-sm font-label-sm text-label-sm text-primary font-bold border border-outline-variant/30" type="button">ID</button>
      <button className="px-3 py-1 rounded font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" type="button">EN</button>
      </div>
      </div>
      {/* Fake WYSIWYG Editor */}
      <div className="border border-[#E5E7EB] rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-0 transition-shadow">
      {/* Toolbar */}
      <div className="bg-surface-container-low border-b border-[#E5E7EB] p-2 flex gap-1 flex-wrap">
      <button className="p-1.5 rounded hover:bg-surface-container-high text-on-surface-variant transition-colors" type="button"><span className="material-symbols-outlined text-[18px]">format_bold</span></button>
      <button className="p-1.5 rounded hover:bg-surface-container-high text-on-surface-variant transition-colors" type="button"><span className="material-symbols-outlined text-[18px]">format_italic</span></button>
      <button className="p-1.5 rounded hover:bg-surface-container-high text-on-surface-variant transition-colors" type="button"><span className="material-symbols-outlined text-[18px]">format_underlined</span></button>
      <div className="w-px h-6 bg-[#E5E7EB] mx-1 self-center"></div>
      <button className="p-1.5 rounded hover:bg-surface-container-high text-on-surface-variant transition-colors" type="button"><span className="material-symbols-outlined text-[18px]">format_list_bulleted</span></button>
      <button className="p-1.5 rounded hover:bg-surface-container-high text-on-surface-variant transition-colors" type="button"><span className="material-symbols-outlined text-[18px]">format_list_numbered</span></button>
      <div className="w-px h-6 bg-[#E5E7EB] mx-1 self-center"></div>
      <button className="p-1.5 rounded hover:bg-surface-container-high text-on-surface-variant transition-colors" type="button"><span className="material-symbols-outlined text-[18px]">link</span></button>
      </div>
      {/* Text Area */}
      <textarea className="w-full h-[260px] p-4 font-body-sm text-body-sm border-none focus:ring-0 resize-none text-on-surface placeholder:text-outline-variant" placeholder="Tuliskan deskripsi lengkap mengenai Istana Cipanas..."></textarea>
      </div>
      </div>
      {/* Action Button */}
      <div className="pt-4">
      <button className="w-full h-12 bg-primary-container text-white font-label-md text-label-md rounded-lg shadow-sm hover:bg-primary-container/90 transition-colors flex items-center justify-center gap-2" type="submit">
      <span className="material-symbols-outlined text-[20px]">save</span>
                                  Simpan Perubahan
                              </button>
      </div>
      </form>
      </div>
      </main>
      {/* Footer */}
    </div>
  );
}
