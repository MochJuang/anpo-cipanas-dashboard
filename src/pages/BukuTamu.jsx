import { useNavigate } from "react-router-dom";

export default function BukuTamu() {
  const navigate = useNavigate();
  const rows = [
    {
      no: 1,
      name: "SMP Negeri 1 Bogor",
      pax: 45,
      pic: "Budi Santoso",
      tel: "081234567890",
      date: "12 Okt 2024",
      guide: "Ahmad Yani",
      status: "selesai",
    },
    {
      no: 2,
      name: "Kementerian Dalam Negeri",
      pax: 12,
      pic: "Siti Aminah",
      tel: "089876543210",
      date: "10 Okt 2024",
      guide: "Dewi Lestari",
      status: "selesai",
    },
    {
      no: 3,
      name: "Universitas Indonesia",
      pax: 30,
      pic: "Dr. Hendra",
      tel: "081122334455",
      date: "15 Okt 2024",
      guide: "—",
      status: "mendatang",
    },
    {
      no: 4,
      name: "Rombongan Keluarga H. Muh",
      pax: 8,
      pic: "Haji Muh",
      tel: "085566778899",
      date: "12 Okt 2024",
      guide: "Ahmad Yani",
      status: "selesai",
    },
    {
      no: 5,
      name: "DPRD Jawa Barat",
      pax: 25,
      pic: "Bagus Pramono",
      tel: "087788990011",
      date: "08 Okt 2024",
      guide: "Budi Purnomo",
      status: "selesai",
    },
  ];

  const statusBadge = {
    berlangsung: "text-[#1D4ED8] bg-[#DBEAFE]",
    selesai: "text-[#065F46] bg-[#D1FAE5]",
    mendatang: "text-[#92400E] bg-[#FEF3C7]",
  };
  const statusLabel = {
    berlangsung: "Berlangsung",
    selesai: "Selesai",
    mendatang: "Mendatang",
  };

  return (
    <div className="p-6 md:p-8">
      {/* Page Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">
            Buku Tamu
          </h1>
          <p className="text-[13px] text-[#6B7280] mt-1">
            Daftar rombongan dan jadwal kunjungan ke Istana Kepresidenan
            Cipanas.
          </p>
        </div>
        <button
          onClick={() => navigate("/buku-tamu/tambah")}
          className="bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] px-5 h-10 rounded-lg flex items-center gap-2 transition-colors shadow-sm flex-shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Tambah Kunjungan
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm px-5 py-4 mb-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[18px]">
            search
          </span>
          <input
            className="w-full pl-10 pr-4 h-10 border border-[#E5E7EB] rounded-lg text-[13px] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none"
            placeholder="Cari nama rombongan..."
            type="text"
          />
        </div>
        <select className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none">
          <option value="">Semua Status</option>
          <option value="selesai">Selesai</option>
          <option value="mendatang">Mendatang</option>
        </select>
        <input
          type="date"
          className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none"
        />
        <div className="flex items-center gap-2 text-[13px] text-[#6B7280] md:ml-auto">
          <span className="font-medium">Ekspor:</span>
          <button className="hover:text-[#C9A84C] transition-colors">
            CSV
          </button>
          <span>·</span>
          <button className="hover:text-[#C9A84C] transition-colors">
            Excel
          </button>
          <span>·</span>
          <button className="hover:text-[#C9A84C] transition-colors">
            PDF
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-10">
                  No.
                </th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                  Nama Rombongan
                </th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                  Jumlah
                </th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                  Penanggung Jawab
                </th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                  No. Telepon
                </th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                  Tanggal
                </th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                  Pemandu
                </th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                  Status
                </th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {rows.map((r) => (
                <tr key={r.no} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">
                    {String(r.no).padStart(2, "0")}
                  </td>
                  <td className="py-3.5 px-5 text-[13px] font-medium text-[#1A1A1A]">
                    {r.name}
                  </td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280]">
                    {r.pax}
                  </td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280]">
                    {r.pic}
                  </td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280] font-mono">
                    {r.tel}
                  </td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280] whitespace-nowrap">
                    {r.date}
                  </td>
                  <td className="py-3.5 px-5 text-[13px] text-[#374151]">
                    {r.guide}
                  </td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded ${statusBadge[r.status]}`}
                    >
                      {statusLabel[r.status]}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <button
                      onClick={() => navigate("/buku-tamu/tambah")}
                      className="text-[#9CA3AF] hover:text-[#C9A84C] transition-colors p-1"
                      title="Lihat / Edit"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#E5E7EB] flex justify-between items-center text-[12px] text-[#9CA3AF]">
          <span>Menampilkan 1–5 dari 142 kunjungan</span>
          <div className="flex gap-1">
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280]">
              «
            </button>
            <button className="px-2.5 py-1 border border-[#C9A84C] bg-[#C9A84C] text-white rounded font-semibold">
              1
            </button>
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280]">
              2
            </button>
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280]">
              3
            </button>
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280]">
              »
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
