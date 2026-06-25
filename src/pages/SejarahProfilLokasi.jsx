import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FIELD = 'w-full h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none bg-white';
const LABEL = 'block text-[12px] font-semibold text-[#374151] mb-1.5';

export default function SejarahProfilLokasi() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('id');
  const [photos, setPhotos] = useState([]);
  const [iconPreview, setIconPreview] = useState(null);

  function handleIconChange(e) {
    const file = e.target.files[0];
    if (file) setIconPreview(URL.createObjectURL(file));
  }

  function handlePhotosChange(e) {
    const files = [...e.target.files].map((f) => URL.createObjectURL(f));
    setPhotos((prev) => [...prev, ...files].slice(0, 8));
  }

  function removePhoto(idx) {
    setPhotos((prev) => prev.filter((_, i) => i !== idx));
  }

  return (
    <div className="p-6 md:p-8">
      <div className="max-w-[840px] mx-auto">

        {/* Back */}
        <button
          onClick={() => navigate('/sejarah-profil')}
          className="flex items-center gap-1.5 text-[13px] text-[#6B7280] hover:text-[#C9A84C] transition-colors mb-5"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Kembali ke Sejarah &amp; Profil
        </button>

        {/* Title */}
        <div className="mb-6">
          <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Tambah Lokasi</h1>
          <p className="text-[13px] text-[#6B7280] mt-1">
            Lengkapi informasi detail lokasi / bangunan di lingkungan Istana Cipanas.
          </p>
        </div>

        <div className="flex flex-col gap-5">

          {/* ─── Card: Informasi Dasar ─── */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center gap-2.5">
              <div className="w-1 h-5 bg-[#C9A84C] rounded-full" />
              <h2 className="text-[13px] font-bold text-[#1A1A1A] uppercase tracking-wide">Informasi Dasar</h2>
            </div>

            <div className="p-6">
              {/* Language tabs */}
              <div className="flex gap-1 border-b border-[#E5E7EB] mb-5">
                {[{ key: 'id', label: 'Indonesia (ID)' }, { key: 'en', label: 'English (EN)' }].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`px-4 py-2 text-[13px] font-semibold transition-colors border-b-2 -mb-px ${
                      tab === t.key
                        ? 'text-[#C9A84C] border-[#C9A84C]'
                        : 'text-[#9CA3AF] border-transparent hover:text-[#374151]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-5">
                {tab === 'id' ? (
                  <>
                    <div>
                      <label className={LABEL}>Judul (ID) <span className="text-red-500">*</span></label>
                      <input className={FIELD} placeholder="Contoh: Gedung Induk" type="text" />
                    </div>
                    <div>
                      <label className={LABEL}>Deskripsi (ID) <span className="text-red-500">*</span></label>
                      <textarea
                        className="w-full px-3 py-2.5 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none resize-none h-[140px]"
                        placeholder="Deskripsi lengkap lokasi dalam Bahasa Indonesia..."
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label className={LABEL}>Title (EN) <span className="text-red-500">*</span></label>
                      <input className={FIELD} placeholder="e.g. Main Building" type="text" />
                    </div>
                    <div>
                      <label className={LABEL}>Description (EN) <span className="text-red-500">*</span></label>
                      <textarea
                        className="w-full px-3 py-2.5 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none resize-none h-[140px]"
                        placeholder="Full description of the location in English..."
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* ─── Card: Ikon ─── */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center gap-2.5">
              <div className="w-1 h-5 bg-[#C9A84C] rounded-full" />
              <h2 className="text-[13px] font-bold text-[#1A1A1A] uppercase tracking-wide">Ikon Lokasi</h2>
            </div>
            <div className="p-6 flex items-start gap-6">
              {/* Preview */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-xl border-2 border-dashed border-[#E5E7EB] bg-[#F9FAFB] flex items-center justify-center overflow-hidden relative group cursor-pointer hover:border-[#C9A84C] transition-colors">
                  {iconPreview ? (
                    <img src={iconPreview} alt="icon preview" className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-[28px] text-[#D1D5DB] group-hover:text-[#C9A84C] transition-colors">image</span>
                  )}
                  <input
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    type="file"
                    onChange={handleIconChange}
                  />
                </div>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#374151] mb-1">Upload Ikon</p>
                <p className="text-[12px] text-[#6B7280] mb-3">Ikon kecil yang ditampilkan di daftar tabel. Ukuran ideal 80×80px.</p>
                <p className="text-[11px] text-[#9CA3AF]">Format: PNG dengan transparansi (disarankan) · Maks 500KB</p>
              </div>
            </div>
          </div>

          {/* ─── Card: Foto Lokasi ─── */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-1 h-5 bg-[#C9A84C] rounded-full" />
                <h2 className="text-[13px] font-bold text-[#1A1A1A] uppercase tracking-wide">Foto Lokasi</h2>
              </div>
              <span className="text-[12px] text-[#9CA3AF]">{photos.length}/8 foto</span>
            </div>
            <div className="p-6">
              {/* Upload area */}
              <label className="block w-full cursor-pointer">
                <div className="border-2 border-dashed border-[#E5E7EB] rounded-xl p-8 flex flex-col items-center gap-3 hover:border-[#C9A84C] hover:bg-[#FFFBF0] transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-[#F9FAFB] flex items-center justify-center group-hover:bg-[#C9A84C]/10 transition-colors">
                    <span className="material-symbols-outlined text-[24px] text-[#9CA3AF] group-hover:text-[#C9A84C] transition-colors">add_photo_alternate</span>
                  </div>
                  <div className="text-center">
                    <p className="text-[13px] font-semibold text-[#374151]">Klik untuk upload foto</p>
                    <p className="text-[12px] text-[#9CA3AF] mt-0.5">atau seret &amp; lepas file di sini</p>
                  </div>
                  <p className="text-[11px] text-[#9CA3AF]">JPG, PNG · Maks 5MB per foto · Hingga 8 foto</p>
                </div>
                <input
                  accept="image/*"
                  multiple
                  className="hidden"
                  type="file"
                  onChange={handlePhotosChange}
                />
              </label>

              {/* Photo grid preview */}
              {photos.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
                  {photos.map((src, i) => (
                    <div key={i} className="relative group rounded-lg overflow-hidden border border-[#E5E7EB] aspect-square">
                      <img src={src} alt={`foto ${i + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <button
                          type="button"
                          onClick={() => removePhoto(i)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 bg-red-500 rounded-full flex items-center justify-center text-white shadow"
                        >
                          <span className="material-symbols-outlined text-[16px]">close</span>
                        </button>
                      </div>
                      {i === 0 && (
                        <div className="absolute top-1.5 left-1.5 bg-[#C9A84C] text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
                          Utama
                        </div>
                      )}
                    </div>
                  ))}
                  {photos.length < 8 && (
                    <label className="border-2 border-dashed border-[#E5E7EB] rounded-lg aspect-square flex items-center justify-center cursor-pointer hover:border-[#C9A84C] hover:bg-[#FFFBF0] transition-colors">
                      <span className="material-symbols-outlined text-[24px] text-[#D1D5DB]">add</span>
                      <input accept="image/*" multiple className="hidden" type="file" onChange={handlePhotosChange} />
                    </label>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ─── Actions ─── */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm px-6 py-4 flex items-center justify-end gap-3">
            <button
              onClick={() => navigate('/sejarah-profil')}
              type="button"
              className="h-10 px-5 border border-[#E5E7EB] text-[#6B7280] text-[13px] font-semibold rounded-lg hover:bg-[#F9FAFB] transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="h-10 px-6 bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] rounded-lg transition-colors shadow-sm flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">save</span>
              Simpan Lokasi
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
