export default function Dashboard() {
  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const stats = [
    {
      label: 'Kunjungan Hari Ini',
      value: '47',
      delta: '+12% dari kemarin',
      deltaPositive: true,
      icon: 'groups',
      color: 'text-[#C9A84C]',
      bg: 'bg-[#C9A84C]/10',
    },
    {
      label: 'Pemandu Aktif',
      value: '8',
      delta: '2 dalam jadwal',
      deltaPositive: true,
      icon: 'person_pin',
      color: 'text-[#3B82F6]',
      bg: 'bg-[#3B82F6]/10',
    },
    {
      label: 'Rating Rata-rata',
      value: '4.7',
      delta: 'dari 5.0 (126 ulasan)',
      deltaPositive: true,
      icon: 'star',
      color: 'text-[#10B981]',
      bg: 'bg-[#10B981]/10',
    },
    {
      label: 'Pertanyaan Baru',
      value: '3',
      delta: 'belum ditinjau',
      deltaPositive: false,
      icon: 'quiz',
      color: 'text-[#F59E0B]',
      bg: 'bg-[#F59E0B]/10',
    },
  ];

  const recentVisits = [
    { no: 1, name: 'Budi Santoso', group: 'Umum', pax: 4, guide: 'Pak Hendra', status: 'Selesai', time: '09:00' },
    { no: 2, name: 'Siti Rahayu', group: 'Pelajar', pax: 32, guide: 'Bu Dewi', status: 'Berjalan', time: '10:30' },
    { no: 3, name: 'Ahmad Fauzi', group: 'Umum', pax: 2, guide: 'Pak Hendra', status: 'Selesai', time: '11:00' },
    { no: 4, name: 'Yayasan Al-Hikmah', group: 'Grup', pax: 18, guide: 'Pak Rizky', status: 'Menunggu', time: '13:00' },
    { no: 5, name: 'Universitas Pakuan', group: 'Pelajar', pax: 56, guide: 'Bu Dewi', status: 'Menunggu', time: '14:30' },
  ];

  const kiosks = [
    { id: 'K-01', location: 'Pintu Utama', status: 'online' },
    { id: 'K-02', location: 'Gedung Induk', status: 'online' },
    { id: 'K-03', location: 'Taman Barat', status: 'online' },
    { id: 'K-04', location: 'Museum', status: 'offline' },
    { id: 'K-05', location: 'Paviliun Bima', status: 'online' },
  ];

  const topGuides = [
    { name: 'Bu Dewi', rating: 4.9, tours: 12 },
    { name: 'Pak Hendra', rating: 4.8, tours: 10 },
    { name: 'Pak Rizky', rating: 4.6, tours: 7 },
  ];

  const statusStyle = {
    Selesai:   'bg-[#D1FAE5] text-[#065F46]',
    Berjalan:  'bg-[#DBEAFE] text-[#1E40AF]',
    Menunggu:  'bg-[#FEF3C7] text-[#92400E]',
  };

  return (
    <div className="p-6 md:p-8">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-3">
        <div>
          <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Selamat Datang, Admin!</h1>
          <p className="text-[13px] text-[#6B7280] mt-0.5 capitalize">{today}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-9 px-4 flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] text-[13px] text-[#374151] hover:bg-[#F9FAFB] transition-colors">
            <span className="material-symbols-outlined text-[16px]">refresh</span>
            Perbarui
          </button>
          <button className="h-9 px-4 flex items-center gap-1.5 rounded-lg bg-[#C9A84C] text-white text-[13px] font-semibold hover:bg-[#b8973d] transition-colors shadow-sm">
            <span className="material-symbols-outlined text-[16px]">download</span>
            Ekspor Laporan
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <span className={`text-[12px] font-semibold text-[#6B7280] uppercase tracking-wider leading-tight max-w-[100px]`}>{s.label}</span>
              <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center flex-shrink-0`}>
                <span className={`material-symbols-outlined text-[18px] ${s.color}`}>{s.icon}</span>
              </div>
            </div>
            <div>
              <p className="text-[28px] font-bold text-[#1A1A1A] leading-none">{s.value}</p>
              <p className={`text-[11px] mt-1 ${s.deltaPositive ? 'text-[#10B981]' : 'text-[#F59E0B]'}`}>{s.delta}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main area */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

        {/* Recent visits table — 8 cols */}
        <div className="xl:col-span-8 flex flex-col gap-6">
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="px-6 py-4 flex items-center justify-between border-b border-[#E5E7EB]">
              <div>
                <h2 className="text-[15px] font-bold text-[#1A1A1A]">Kunjungan Hari Ini</h2>
                <p className="text-[12px] text-[#9CA3AF] mt-0.5">Daftar tamu yang terdaftar untuk kunjungan hari ini</p>
              </div>
              <a href="/buku-tamu" className="text-[12px] text-[#C9A84C] font-semibold hover:underline flex items-center gap-1">
                Lihat semua
                <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB] text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
                    <th className="py-3 px-6 w-10">No.</th>
                    <th className="py-3 px-6">Nama Tamu</th>
                    <th className="py-3 px-6 hidden md:table-cell">Grup</th>
                    <th className="py-3 px-6 text-center hidden md:table-cell">Pax</th>
                    <th className="py-3 px-6 hidden lg:table-cell">Pemandu</th>
                    <th className="py-3 px-6 hidden md:table-cell">Waktu</th>
                    <th className="py-3 px-6 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="text-[13px]">
                  {recentVisits.map((v) => (
                    <tr key={v.no} className="border-b border-[#F3F4F6] hover:bg-[#FAFAFA] transition-colors">
                      <td className="py-3.5 px-6 text-[#9CA3AF]">{String(v.no).padStart(2, '0')}</td>
                      <td className="py-3.5 px-6 font-medium text-[#1A1A1A]">{v.name}</td>
                      <td className="py-3.5 px-6 text-[#6B7280] hidden md:table-cell">{v.group}</td>
                      <td className="py-3.5 px-6 text-center text-[#6B7280] hidden md:table-cell">{v.pax}</td>
                      <td className="py-3.5 px-6 text-[#6B7280] hidden lg:table-cell">{v.guide}</td>
                      <td className="py-3.5 px-6 text-[#6B7280] hidden md:table-cell font-mono">{v.time}</td>
                      <td className="py-3.5 px-6 text-center">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusStyle[v.status]}`}>
                          {v.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mini metric bar */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Total Kunjungan Bulan Ini', value: '1.248', icon: 'calendar_month', trend: '+8% vs bulan lalu' },
              { label: 'Total Foto di Galeri', value: '342', icon: 'photo_library', trend: '12 baru minggu ini' },
              { label: 'Respon Kuesioner', value: '89%', icon: 'bar_chart', trend: 'dari 47 kunjungan' },
            ].map((m) => (
              <div key={m.label} className="bg-white rounded-xl border border-[#E5E7EB] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-[16px] text-[#C9A84C]">{m.icon}</span>
                  <span className="text-[11px] text-[#9CA3AF] font-semibold uppercase tracking-wide leading-tight">{m.label}</span>
                </div>
                <p className="text-[22px] font-bold text-[#1A1A1A]">{m.value}</p>
                <p className="text-[11px] text-[#6B7280] mt-0.5">{m.trend}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — 4 cols */}
        <div className="xl:col-span-4 flex flex-col gap-6">

          {/* Kiosk status */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h2 className="text-[14px] font-bold text-[#1A1A1A]">Status Kiosk</h2>
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#10B981]">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
                4 / 5 Online
              </span>
            </div>
            <div className="divide-y divide-[#F3F4F6]">
              {kiosks.map((k) => (
                <div key={k.id} className="px-5 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold text-[#1A1A1A]">{k.id}</p>
                    <p className="text-[11px] text-[#9CA3AF]">{k.location}</p>
                  </div>
                  <span className={`flex items-center gap-1.5 text-[11px] font-semibold ${k.status === 'online' ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                    <span className={`w-2 h-2 rounded-full ${k.status === 'online' ? 'bg-[#10B981]' : 'bg-[#EF4444]'}`}></span>
                    {k.status === 'online' ? 'Online' : 'Offline'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top guides */}
          <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E5E7EB]">
              <h2 className="text-[14px] font-bold text-[#1A1A1A]">Pemandu Terbaik</h2>
              <p className="text-[11px] text-[#9CA3AF] mt-0.5">Berdasarkan rating bulan ini</p>
            </div>
            <div className="divide-y divide-[#F3F4F6]">
              {topGuides.map((g, i) => (
                <div key={g.name} className="px-5 py-3.5 flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 ${
                    i === 0 ? 'bg-[#C9A84C] text-white' : 'bg-[#F3F4F6] text-[#6B7280]'
                  }`}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#1A1A1A]">{g.name}</p>
                    <p className="text-[11px] text-[#9CA3AF]">{g.tours} tur bulan ini</p>
                  </div>
                  <div className="flex items-center gap-1 text-[#C9A84C]">
                    <span className="material-symbols-outlined text-[14px]" style={{fontVariationSettings:'"FILL" 1'}}>star</span>
                    <span className="text-[13px] font-bold text-[#1A1A1A]">{g.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-gradient-to-br from-[#C9A84C] to-[#a8863c] rounded-xl p-5 text-white shadow-sm">
            <h2 className="text-[14px] font-bold mb-1">Aksi Cepat</h2>
            <p className="text-[11px] text-white/70 mb-4">Pintasan ke fitur yang sering digunakan</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Tambah Kunjungan', icon: 'person_add', href: '/buku-tamu' },
                { label: 'Upload Foto', icon: 'add_photo_alternate', href: '/galeri/tambah' },
                { label: 'Tambah Banner', icon: 'ad_units', href: '/banner' },
                { label: 'Lihat Kuesioner', icon: 'description', href: '/kuesioner' },
              ].map((a) => (
                <a
                  key={a.label}
                  href={a.href}
                  className="flex flex-col items-center gap-1.5 bg-white/10 hover:bg-white/20 transition-colors rounded-lg p-3 text-center"
                >
                  <span className="material-symbols-outlined text-[20px]">{a.icon}</span>
                  <span className="text-[11px] font-medium leading-tight">{a.label}</span>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
