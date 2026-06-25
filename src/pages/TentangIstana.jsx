import { useState } from 'react';

const FIELD = 'w-full h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none bg-white';
const LABEL = 'block text-[12px] font-semibold text-[#374151] mb-1.5';

export default function TentangIstana() {
  const [tab, setTab] = useState('id');
  const [iconPreview, setIconPreview] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  return (
    <div className="p-6 md:p-8">

      {/* Page Header */}
      <div className="mb-7">
        <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Tentang Istana</h1>
        <p className="text-[13px] text-[#6B7280] mt-1">Kelola informasi umum dan visual utama Istana Kepresidenan Cipanas.</p>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">

        {/* ── Left column: identity card ── */}
        <div className="w-full xl:w-[280px] flex-shrink-0 flex flex-col gap-5">

          {/* Logo preview card */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="h-1 bg-[#C9A84C] w-full" />
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-28 h-28 flex items-center justify-center mb-4">
                <img
                  src={iconPreview || '/logo-istana.png'}
                  alt="Logo Istana"
                  className="w-full h-full object-contain"
                />
              </div>
              <h2 className="text-[16px] font-bold text-[#1A1A1A] leading-tight">Istana Kepresidenan</h2>
              <p className="text-[13px] font-semibold text-[#C9A84C] tracking-widest uppercase mt-0.5">Cipanas</p>
              <p className="text-[12px] text-[#9CA3AF] mt-3 leading-relaxed">
                Salah satu dari enam istana kepresidenan Republik Indonesia, terletak di Kabupaten Cianjur, Jawa Barat.
              </p>
            </div>
            <div className="border-t border-[#E5E7EB] divide-y divide-[#F3F4F6]">
              {[
                { icon: 'location_on',   label: 'Lokasi',   value: 'Cipanas, Cianjur' },
                { icon: 'calendar_today',label: 'Berdiri',  value: '1740 (era kolonial)' },
                { icon: 'landscape',     label: 'Ketinggian', value: '1.100 mdpl' },
              ].map((r) => (
                <div key={r.label} className="flex items-center justify-between px-5 py-3">
                  <span className="flex items-center gap-2 text-[12px] text-[#6B7280]">
                    <span className="material-symbols-outlined text-[15px] text-[#9CA3AF]">{r.icon}</span>
                    {r.label}
                  </span>
                  <span className="text-[12px] font-semibold text-[#374151]">{r.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ikon Upload */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-5">
            <p className={LABEL}>Ikon / Logo Istana</p>
            <label className="flex flex-col items-center justify-center h-24 border-2 border-dashed border-[#E5E7EB] rounded-lg cursor-pointer hover:border-[#C9A84C] hover:bg-[#FFFBF0] transition-colors group">
              <span className="material-symbols-outlined text-[#9CA3AF] group-hover:text-[#C9A84C] text-[28px] transition-colors">upload_file</span>
              <span className="text-[12px] text-[#9CA3AF] group-hover:text-[#C9A84C] mt-1 transition-colors">Klik untuk unggah</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setIconPreview(URL.createObjectURL(f));
                }}
              />
            </label>
            <p className="text-[11px] text-[#9CA3AF] mt-2">PNG atau SVG transparan · Maks. 2 MB</p>
          </div>
        </div>

        {/* ── Right column: form cards ── */}
        <div className="flex-1 flex flex-col gap-5">

          {/* Foto Utama */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 rounded-full bg-[#C9A84C]" />
              <h3 className="text-[14px] font-bold text-[#1A1A1A]">Foto Utama</h3>
            </div>
            {photoPreview ? (
              <div className="relative rounded-lg overflow-hidden border border-[#E5E7EB] h-44">
                <img src={photoPreview} alt="Foto Utama" className="w-full h-full object-cover" />
                <button
                  onClick={() => setPhotoPreview(null)}
                  className="absolute top-2 right-2 w-7 h-7 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
                <span className="absolute bottom-2 left-2 bg-[#C9A84C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Foto Utama</span>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-44 border-2 border-dashed border-[#E5E7EB] rounded-lg cursor-pointer hover:border-[#C9A84C] hover:bg-[#FFFBF0] transition-colors group">
                <span className="material-symbols-outlined text-[#9CA3AF] group-hover:text-[#C9A84C] text-[36px] mb-2 transition-colors">add_photo_alternate</span>
                <span className="text-[13px] font-semibold text-[#9CA3AF] group-hover:text-[#C9A84C] transition-colors">Unggah Foto Utama</span>
                <span className="text-[11px] text-[#9CA3AF] mt-1">Rekomendasi 1200×800px · Maks. 5 MB</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setPhotoPreview(URL.createObjectURL(f));
                  }}
                />
              </label>
            )}
          </div>

          {/* Informasi Dasar */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 rounded-full bg-[#C9A84C]" />
              <h3 className="text-[14px] font-bold text-[#1A1A1A]">Informasi Dasar</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={LABEL}>Nama Resmi</label>
                <input className={FIELD} type="text" defaultValue="Istana Kepresidenan Cipanas" />
              </div>
              <div>
                <label className={LABEL}>Tahun Berdiri</label>
                <input className={FIELD} type="text" defaultValue="1740" />
              </div>
              <div>
                <label className={LABEL}>Lokasi</label>
                <input className={FIELD} type="text" defaultValue="Cipanas, Kabupaten Cianjur, Jawa Barat" />
              </div>
              <div>
                <label className={LABEL}>Ketinggian</label>
                <input className={FIELD} type="text" defaultValue="1.100 mdpl" />
              </div>
            </div>
          </div>

          {/* Deskripsi */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1 h-5 rounded-full bg-[#C9A84C]" />
                <h3 className="text-[14px] font-bold text-[#1A1A1A]">Deskripsi Istana</h3>
              </div>
              {/* Language Tabs */}
              <div className="flex rounded-lg border border-[#E5E7EB] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setTab('id')}
                  className={`px-4 py-1.5 text-[12px] font-semibold transition-colors ${tab === 'id' ? 'bg-[#C9A84C] text-white' : 'text-[#6B7280] hover:bg-[#F9FAFB]'}`}
                >
                  Indonesia (ID)
                </button>
                <button
                  type="button"
                  onClick={() => setTab('en')}
                  className={`px-4 py-1.5 text-[12px] font-semibold border-l border-[#E5E7EB] transition-colors ${tab === 'en' ? 'bg-[#C9A84C] text-white' : 'text-[#6B7280] hover:bg-[#F9FAFB]'}`}
                >
                  English (EN)
                </button>
              </div>
            </div>

            {/* Toolbar */}
            <div className="border border-[#E5E7EB] rounded-t-lg bg-[#F9FAFB] px-3 py-2 flex gap-1 border-b-0">
              {['format_bold','format_italic','format_underlined','format_list_bulleted','format_list_numbered','link'].map((icon, i) => (
                <>
                  {(i === 3 || i === 5) && <div key={`sep-${i}`} className="w-px h-5 bg-[#E5E7EB] mx-0.5 self-center" />}
                  <button key={icon} type="button" className="p-1.5 rounded hover:bg-[#F3F4F6] text-[#6B7280] hover:text-[#374151] transition-colors">
                    <span className="material-symbols-outlined text-[18px]">{icon}</span>
                  </button>
                </>
              ))}
            </div>
            <textarea
              className="w-full h-[200px] px-4 py-3 border border-[#E5E7EB] rounded-b-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none resize-none"
              placeholder={tab === 'id' ? 'Tuliskan deskripsi lengkap Istana Cipanas dalam Bahasa Indonesia...' : 'Write a full description of Istana Cipanas in English...'}
              defaultValue={tab === 'id' ? 'Istana Kepresidenan Cipanas adalah salah satu dari enam istana kepresidenan di Indonesia. Terletak di lereng Gunung Gede, Cipanas, Kabupaten Cianjur, Jawa Barat, pada ketinggian sekitar 1.100 meter di atas permukaan laut. Istana ini dibangun pada era kolonial Belanda sekitar tahun 1740 dan telah menjadi tempat peristirahatan resmi para Presiden Republik Indonesia.' : ''}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              className="h-10 px-5 border border-[#E5E7EB] text-[#6B7280] text-[13px] font-semibold rounded-lg hover:bg-[#F9FAFB] transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              className="h-10 px-6 bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] rounded-lg flex items-center gap-2 transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">save</span>
              Simpan Perubahan
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
