const LOGS = [
  { time: '14:35:22', initials: 'NA', user: 'Neni Aprilianti',  action: 'BUAT',  detail: 'Menambah kunjungan SDN Gadog',             ip: '192.168.1.10' },
  { time: '14:20:11', initials: 'BS', user: 'Budi Santoso',     action: 'EDIT',  detail: 'Mengubah foto album Gedung Induk',          ip: '192.168.1.11' },
  { time: '13:55:04', initials: 'NA', user: 'Neni Aprilianti',  action: 'HAPUS', detail: 'Menghapus pertanyaan kuesioner #7',         ip: '192.168.1.10' },
  { time: '09:01:33', initials: 'DR', user: 'Dewi Rahayu',      action: 'MASUK', detail: 'Login berhasil',                            ip: '192.168.1.12' },
];

function ActionBadge({ action }) {
  const gold = action === 'BUAT' || action === 'EDIT';
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold whitespace-nowrap">
      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${gold ? 'bg-[#C9A84C]' : 'bg-[#9CA3AF]'}`} />
      <span className={gold ? 'text-[#C9A84C]' : 'text-[#9CA3AF]'}>{action}</span>
    </span>
  );
}

export default function CadanganLog() {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111827]">Cadangan &amp; Log Aktivitas</h1>
        <p className="text-[14px] text-[#6B7280] mt-1">Kelola cadangan database dan pantau aktivitas sistem.</p>
      </div>

      {/* Baris atas — 2 kartu */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">

        {/* Kartu kiri — Cadangan Database */}
        <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border-t-[3px] border-t-[#C9A84C] p-6 flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-[32px] text-[#C9A84C] flex-shrink-0">cloud_download</span>
            <div>
              <h2 className="font-bold text-[15px] text-[#111827]">Cadangan Database</h2>
              <p className="text-[13px] text-[#6B7280] mt-0.5">Unduh salinan database untuk keperluan backup.</p>
            </div>
          </div>
          <p className="text-[12px] text-[#9CA3AF]">
            Cadangan terakhir:{' '}
            <span className="font-semibold text-[#6B7280]">22 Jun 2026 · 14:35</span>
          </p>
          <button className="mt-auto w-full h-[40px] bg-[#C9A84C] text-white font-bold text-[13px] rounded-lg flex items-center justify-center gap-2 hover:bg-[#b59542] transition-colors">
            <span className="material-symbols-outlined text-[18px]">download</span>
            Cadangkan Sekarang
          </button>
        </div>

        {/* Kartu kanan — Restore Database */}
        <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border-t-[3px] border-t-[#C9A84C] p-6 flex flex-col gap-4">
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-[32px] text-[#C9A84C] flex-shrink-0">cloud_upload</span>
            <div>
              <h2 className="font-bold text-[15px] text-[#111827]">Restore Database</h2>
              <p className="text-[13px] text-[#6B7280] mt-0.5">Pulihkan database dari file cadangan (.sql).</p>
            </div>
          </div>
          <div className="border-l-[3px] border-l-[#C9A84C] pl-3 bg-[#FFFBEB] py-2 pr-3 rounded-r-lg">
            <p className="text-[12px] text-[#92400E]">
              ⚠ Restore akan menimpa seluruh data. Pastikan Anda memiliki cadangan terbaru.
            </p>
          </div>
          <div className="border-2 border-dashed border-[#C9A84C]/40 rounded-lg p-5 flex flex-col items-center justify-center gap-2 min-h-[80px]">
            <span className="material-symbols-outlined text-[28px] text-[#C9A84C]/50">upload_file</span>
            <p className="text-[12px] text-[#9CA3AF] text-center">
              Seret file <span className="font-semibold text-[#6B7280]">.sql</span> ke sini
            </p>
          </div>
          <button className="mt-auto w-full h-[40px] border border-[#C9A84C] text-[#C9A84C] font-bold text-[13px] rounded-lg flex items-center justify-center gap-2 hover:bg-[#C9A84C]/5 transition-colors">
            <span className="material-symbols-outlined text-[18px]">restore</span>
            Restore Database
          </button>
        </div>

      </div>

      {/* Kartu bawah — Log Aktivitas */}
      <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#F3F4F6]">
          <h2 className="font-bold text-[15px] text-[#111827]">Log Aktivitas</h2>
        </div>

        {/* Filter bar */}
        <div className="px-6 py-3 border-b border-[#F3F4F6] flex flex-wrap items-center gap-3">
          <input
            type="date"
            className="h-[36px] px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#6B7280] focus:outline-none focus:border-[#C9A84C]"
          />
          <select className="h-[36px] px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#6B7280] focus:outline-none focus:border-[#C9A84C] bg-white">
            <option>Semua Pengguna</option>
            <option>Neni Aprilianti</option>
            <option>Budi Santoso</option>
            <option>Dewi Rahayu</option>
          </select>
          <select className="h-[36px] px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#6B7280] focus:outline-none focus:border-[#C9A84C] bg-white">
            <option>Semua Aksi</option>
            <option>BUAT</option>
            <option>EDIT</option>
            <option>HAPUS</option>
            <option>MASUK</option>
          </select>
          <div className="relative flex-1 min-w-[160px]">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[18px]">search</span>
            <input
              type="text"
              placeholder="Cari aktivitas..."
              className="w-full h-[36px] pl-9 pr-3 border border-[#E5E7EB] rounded-lg text-[13px] focus:outline-none focus:border-[#C9A84C]"
            />
          </div>
          <button className="h-[36px] px-5 bg-[#C9A84C] text-white text-[13px] font-bold rounded-lg hover:bg-[#b59542] transition-colors">
            Filter
          </button>
        </div>

        {/* Tabel log */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[#6B7280] text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3 px-5 w-[110px]">WAKTU</th>
                <th className="py-3 px-5">PENGGUNA</th>
                <th className="py-3 px-5 w-[90px]">AKSI</th>
                <th className="py-3 px-5">DETAIL</th>
                <th className="py-3 px-5 w-[130px]">IP ADDRESS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {LOGS.map((log, i) => (
                <tr key={i} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3 px-5 text-[13px] font-mono text-[#6B7280]">{log.time}</td>
                  <td className="py-3 px-5">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#C9A84C] flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
                        {log.initials}
                      </div>
                      <span className="text-[13px] font-semibold text-[#374151]">{log.user}</span>
                    </div>
                  </td>
                  <td className="py-3 px-5"><ActionBadge action={log.action} /></td>
                  <td className="py-3 px-5 text-[13px] text-[#374151]">{log.detail}</td>
                  <td className="py-3 px-5 text-[13px] font-mono text-[#9CA3AF]">{log.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-[#F3F4F6] text-[12px] text-[#9CA3AF]">
          Menampilkan 4 entri terbaru
        </div>
      </div>
    </div>
  );
}
