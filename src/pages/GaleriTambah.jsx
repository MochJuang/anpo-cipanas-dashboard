import { useNavigate } from "react-router-dom";

export default function GaleriTambah() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Main Canvas */}
      {/* Breadcrumbs */}
      <nav className="flex text-body-sm text-on-surface-variant mb-4 items-center gap-2">
        <button onClick={() => navigate('/dashboard')} className="hover:text-[#C9A84C] transition-colors">
          Dashboard
        </button>
        <span
          className="material-symbols-outlined"
          style={{ fontSize: "16px" }}
        >
          chevron_right
        </span>
        <button onClick={() => navigate('/galeri')} className="hover:text-[#C9A84C] transition-colors">
          Album &amp; Galeri
        </button>
        <span
          className="material-symbols-outlined"
          style={{ fontSize: "16px" }}
        >
          chevron_right
        </span>
        <button onClick={() => navigate('/galeri/gedung')} className="hover:text-[#C9A84C] transition-colors">
          Detail Album
        </button>
        <span
          className="material-symbols-outlined"
          style={{ fontSize: "16px" }}
        >
          chevron_right
        </span>
        <span className="text-on-background font-medium">Tambah Foto</span>
      </nav>
      {/* Page Header */}
      <header className="mb-8">
        <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight mb-2">
          Tambah Foto Baru
        </h1>
        <p className="text-[13px] text-[#6B7280]">
          Unggah foto baru ke dalam album Bangunan Utama.
        </p>
      </header>
      {/* Form Card Container */}
      <div className="bg-surface-container-lowest rounded-xl shadow-md p-8 border border-outline-variant flex flex-col gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Upload Area */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            <label className="font-label-md text-label-md text-on-background">
              File Foto
            </label>
            <div className="flex-1 min-h-[300px] border-2 border-dashed border-outline-variant rounded-xl bg-surface-container-low hover:bg-surface-container hover:border-primary-container transition-all duration-200 flex flex-col items-center justify-center p-6 text-center cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-surface-bright flex items-center justify-center mb-4 text-secondary group-hover:text-primary-container shadow-sm">
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontSize: "32px",
                    fontVariationSettings: "'FILL' 0",
                  }}
                >
                  cloud_upload
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-background mb-1">
                Klik atau seret foto ke sini
              </p>
              <p className="text-[13px] text-[#6B7280]">(Maks 5MB, JPG/PNG)</p>
            </div>
          </div>
          {/* Right Column: Form Fields */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Caption Field */}
            <div className="flex flex-col gap-2">
              <label
                className="font-label-md text-label-md text-on-background"
                htmlFor="caption"
              >
                Judul/Caption Foto
              </label>
              <input
                className="h-[48px] px-4 rounded-DEFAULT border border-outline-variant bg-surface-bright font-body-sm text-body-sm text-on-background focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow w-full"
                id="caption"
                placeholder="Masukkan judul foto"
                type="text"
              />
            </div>
            {/* Category Dropdown */}
            <div className="flex flex-col gap-2">
              <label
                className="font-label-md text-label-md text-on-background"
                htmlFor="kategori"
              >
                Kategori/Tag
              </label>
              <div className="relative">
                <select
                  className="h-[48px] px-4 rounded-DEFAULT border border-outline-variant bg-surface-bright font-body-sm text-body-sm text-on-background focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow w-full appearance-none"
                  id="kategori"
                >
                  <option disabled="" selected="" value="">
                    Pilih Kategori
                  </option>
                  <option value="eksterior">Eksterior</option>
                  <option value="interior">Interior</option>
                  <option value="acara">Acara</option>
                  <option value="arsitektur">Detail Arsitektur</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-on-surface-variant">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "20px" }}
                  >
                    expand_more
                  </span>
                </div>
              </div>
            </div>
            {/* Description Field */}
            <div className="flex flex-col gap-2 flex-1">
              <label
                className="font-label-md text-label-md text-on-background"
                htmlFor="deskripsi"
              >
                Deskripsi Tambahan
              </label>
              <textarea
                className="h-[120px] p-4 rounded-DEFAULT border border-outline-variant bg-surface-bright font-body-sm text-body-sm text-on-background focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-transparent transition-shadow w-full resize-none"
                id="deskripsi"
                placeholder="Tambahkan detail konteks atau sejarah terkait foto ini..."
              ></textarea>
            </div>
          </div>
        </div>
        {/* Actions */}
        <div className="pt-6 border-t border-outline-variant flex justify-end items-center gap-4 mt-2">
          <button onClick={() => navigate('/galeri')} className="px-6 h-[48px] rounded-DEFAULT border border-primary-container text-primary font-label-md text-label-md hover:bg-primary-container/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2">
            Batal
          </button>
          <button className="px-6 h-[48px] rounded-DEFAULT bg-primary-container text-on-primary-container font-label-md text-label-md hover:bg-primary-container/90 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 flex items-center gap-2">
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "18px" }}
            >
              save
            </span>
            Simpan Foto
          </button>
        </div>
      </div>
      {/* Footer (Shared Component) */}
    </div>
  );
}
