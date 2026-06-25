import { useNavigate } from "react-router-dom";

const FIELD =
  "w-full h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none bg-white";
const LABEL = "block text-[12px] font-semibold text-[#374151] mb-1.5";

const STATUSES = [
  {
    value: "mendatang",
    label: "Mendatang",
    cls: "peer-checked:bg-[#FEF3C7] peer-checked:text-[#92400E] peer-checked:border-[#FDE68A]",
  },
  {
    value: "berlangsung",
    label: "Berlangsung",
    cls: "peer-checked:bg-[#DBEAFE] peer-checked:text-[#1D4ED8] peer-checked:border-[#BFDBFE]",
  },
  {
    value: "selesai",
    label: "Selesai",
    cls: "peer-checked:bg-[#D1FAE5] peer-checked:text-[#065F46] peer-checked:border-[#A7F3D0]",
  },
];

export default function BukuTamuTambah() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      <div className="max-w-[820px] mx-auto">
        {/* Back */}
        <button
          onClick={() => navigate("/buku-tamu")}
          className="flex items-center gap-1.5 text-[13px] text-[#6B7280] hover:text-[#C9A84C] transition-colors mb-5"
        >
          <span className="material-symbols-outlined text-[18px]">
            arrow_back
          </span>
          Kembali ke Buku Tamu
        </button>

        {/* Title */}
        <div className="mb-6">
          <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">
            Tambah Kunjungan
          </h1>
          <p className="text-[13px] text-[#6B7280] mt-1">
            Masukkan detail rombongan tamu yang akan berkunjung ke Istana
            Cipanas.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
          {/* ─── Section: Data Rombongan ─── */}
          <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center gap-2.5">
            <div className="w-1 h-5 bg-[#C9A84C] rounded-full" />
            <h2 className="text-[13px] font-bold text-[#1A1A1A] uppercase tracking-wide">
              Data Rombongan
            </h2>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
            {/* Nama Rombongan */}
            <div>
              <label className={LABEL}>
                Nama Rombongan <span className="text-red-500">*</span>
              </label>
              <input
                className={FIELD}
                placeholder="Nama instansi / kelompok"
                type="text"
              />
            </div>

            {/* No. Telepon */}
            <div>
              <label className={LABEL}>
                Nomor Telepon <span className="text-red-500">*</span>
              </label>
              <input
                className={FIELD}
                placeholder="Contoh: 081234567890"
                type="tel"
              />
            </div>

            {/* Penanggung Jawab */}
            <div>
              <label className={LABEL}>
                Nama Penanggung Jawab <span className="text-red-500">*</span>
              </label>
              <input
                className={FIELD}
                placeholder="Nama lengkap ketua rombongan"
                type="text"
              />
            </div>

            {/* Jumlah */}
            <div>
              <label className={LABEL}>
                Jumlah Peserta <span className="text-red-500">*</span>
              </label>
              <input
                className={FIELD}
                placeholder="Contoh: 30"
                type="number"
                min="1"
              />
            </div>

            {/* Tanggal */}
            <div>
              <label className={LABEL}>
                Tanggal Kunjungan <span className="text-red-500">*</span>
              </label>
              <input className={FIELD} type="date" />
            </div>
          </div>

          {/* ─── Section: Catatan ─── */}
          <div className="p-6 border-b border-[#E5E7EB]">
            <label className={LABEL}>Catatan / Informasi Tambahan</label>
            <textarea
              className="w-full px-3 py-2.5 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none resize-none h-[90px]"
              placeholder="Informasi tambahan terkait kunjungan, kebutuhan khusus, dll..."
            />
          </div>

          {/* ─── Actions ─── */}
          <div className="px-6 py-4 bg-[#F9FAFB] flex items-center justify-end gap-3">
            <button
              onClick={() => navigate("/buku-tamu")}
              type="button"
              className="h-10 px-5 border border-[#E5E7EB] text-[#6B7280] text-[13px] font-semibold rounded-lg hover:bg-white transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="h-10 px-6 bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] rounded-lg transition-colors shadow-sm flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">
                save
              </span>
              Simpan Kunjungan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
