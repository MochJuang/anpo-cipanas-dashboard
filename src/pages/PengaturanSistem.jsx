const DAYS = [
  { name: 'Senin',   open: '08:00', close: '16:00', tutup: false },
  { name: 'Selasa',  open: '08:00', close: '16:00', tutup: false },
  { name: 'Rabu',    open: '08:00', close: '16:00', tutup: false },
  { name: 'Kamis',   open: '08:00', close: '16:00', tutup: false },
  { name: "Jum'at",  open: '08:00', close: '11:30', tutup: true  },
  { name: 'Sabtu',   open: '08:00', close: '14:00', tutup: false },
  { name: 'Minggu',  open: '08:00', close: '14:00', tutup: false },
];

const CONTACT_FIELDS = [
  { label: 'Email',     type: 'email', value: 'admin@istanacipanas.go.id' },
  { label: 'WhatsApp',  type: 'tel',   value: '+62 812 3456 7890' },
  { label: 'Telepon',   type: 'tel',   value: '+62 263 512 345' },
  { label: 'Website',   type: 'url',   value: 'https://istanacipanas.go.id' },
];

function Toggle({ on }) {
  return (
    <div className={`relative inline-flex h-[22px] w-[42px] items-center rounded-full cursor-pointer transition-colors ${on ? 'bg-[#C9A84C]' : 'bg-[#D1D5DB]'}`}>
      <span className={`inline-block h-[18px] w-[18px] rounded-full bg-white shadow transition-transform ${on ? 'translate-x-[22px]' : 'translate-x-[2px]'}`} />
    </div>
  );
}

function Card({ title, children, onSave, saveLabel }) {
  return (
    <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
      <div className="px-6 py-4 border-b border-[#F3F4F6]">
        <h2 className="font-bold text-[15px] text-[#111827]">{title}</h2>
      </div>
      {children}
      <div className="flex justify-end px-6 py-4 border-t border-[#F3F4F6]">
        <button className="h-[40px] px-6 bg-[#C9A84C] text-white font-bold text-[13px] rounded-lg hover:bg-[#b59542] transition-colors">
          {saveLabel}
        </button>
      </div>
    </div>
  );
}

export default function PengaturanSistem() {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111827]">Pengaturan Sistem</h1>
        <p className="text-[14px] text-[#6B7280] mt-1">Kelola konfigurasi sistem, jam operasional, dan pengaturan kiosk.</p>
      </div>

      <div className="flex flex-col gap-4 max-w-[700px]">

        {/* Kartu 1 — Informasi Kontak */}
        <Card title="Informasi Kontak" saveLabel="Simpan Kontak">
          <div className="px-6 py-5 grid grid-cols-2 gap-4">
            {CONTACT_FIELDS.map(f => (
              <div key={f.label}>
                <label className="block text-[12px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1">{f.label}</label>
                <input
                  type={f.type}
                  defaultValue={f.value}
                  className="w-full h-[40px] px-3 border border-[#E5E7EB] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C]"
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Kartu 2 — Jam Operasional */}
        <Card title="Jam Operasional" saveLabel="Simpan Jam Operasional">
          <div>
            {DAYS.map((day, i) => (
              <div
                key={day.name}
                className={`flex items-center h-[52px] px-6 gap-4${i < DAYS.length - 1 ? ' border-b border-[#F3F4F6]' : ''}`}
              >
                <span className={`w-[76px] text-[13px] font-semibold flex-shrink-0 ${day.tutup ? 'text-[#9CA3AF]' : 'text-[#111827]'}`}>
                  {day.name}
                </span>
                <div className="flex items-center gap-2 flex-1">
                  <input
                    type="time"
                    defaultValue={day.open}
                    disabled={day.tutup}
                    className="h-[34px] px-2 border border-[#E5E7EB] rounded text-[13px] text-[#374151] disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF] focus:outline-none focus:border-[#C9A84C]"
                  />
                  <span className="text-[#9CA3AF] text-[13px]">—</span>
                  <input
                    type="time"
                    defaultValue={day.close}
                    disabled={day.tutup}
                    className="h-[34px] px-2 border border-[#E5E7EB] rounded text-[13px] text-[#374151] disabled:bg-[#F9FAFB] disabled:text-[#9CA3AF] focus:outline-none focus:border-[#C9A84C]"
                  />
                </div>
                <div className="flex items-center gap-2 ml-auto">
                  <Toggle on={day.tutup} />
                  <span className={`text-[11px] font-bold uppercase w-[42px] ${day.tutup ? 'text-[#C9A84C]' : 'text-[#9CA3AF]'}`}>
                    TUTUP
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Kartu 3 — Pengaturan Kiosk */}
        <Card title="Pengaturan Kiosk" saveLabel="Simpan Pengaturan Kiosk">
          <div className="px-6 py-5 flex flex-col gap-0 divide-y divide-[#F3F4F6]">

            {/* Waktu idle */}
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="text-[14px] font-semibold text-[#111827]">Waktu Idle</p>
                <p className="text-[12px] text-[#6B7280] mt-0.5">Durasi tidak aktif sebelum layar direset</p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="1"
                  max="10"
                  defaultValue="3"
                  className="w-[120px] accent-[#C9A84C]"
                />
                <span className="text-[14px] font-bold text-[#C9A84C] w-[56px] text-right">3 menit</span>
              </div>
            </div>

            {/* Reset otomatis */}
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="text-[14px] font-semibold text-[#111827]">Reset Otomatis</p>
                <p className="text-[12px] text-[#6B7280] mt-0.5">Otomatis kembali ke halaman utama setelah idle</p>
              </div>
              <Toggle on={true} />
            </div>

            {/* Bahasa default */}
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="text-[14px] font-semibold text-[#111827]">Bahasa Default</p>
                <p className="text-[12px] text-[#6B7280] mt-0.5">Bahasa awal tampilan kiosk</p>
              </div>
              <div className="flex gap-2">
                <button className="h-[34px] px-5 bg-[#C9A84C] text-white text-[13px] font-bold rounded-full">
                  Indonesia
                </button>
                <button className="h-[34px] px-5 border border-[#C9A84C] text-[#C9A84C] text-[13px] font-semibold rounded-full hover:bg-[#C9A84C]/5">
                  English
                </button>
              </div>
            </div>

          </div>
        </Card>

      </div>
    </div>
  );
}
