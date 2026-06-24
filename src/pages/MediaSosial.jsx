const PLATFORMS = [
  { name: 'Facebook',   icon: 'groups',       value: 'https://facebook.com/istanacipanas' },
  { name: 'Twitter / X', icon: 'tag',          value: '' },
  { name: 'Instagram',  icon: 'photo_camera', value: 'https://instagram.com/istanacipanas' },
  { name: 'YouTube',    icon: 'play_circle',  value: '' },
];

export default function MediaSosial() {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-[24px] font-bold text-[#111827]">Media Sosial</h1>
        <p className="text-[14px] text-[#6B7280] mt-1">Kelola tautan media sosial resmi Istana Kepresidenan Cipanas.</p>
      </div>

      <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] border-t-[3px] border-t-[#C9A84C] overflow-hidden max-w-[600px]">
        {PLATFORMS.map((p, i) => (
          <div
            key={p.name}
            className={`flex items-center h-[68px] px-6 gap-4${i < PLATFORMS.length - 1 ? ' border-b border-[#F3F4F6]' : ''}`}
          >
            <span className="material-symbols-outlined text-[26px] text-[#C9A84C] w-7 flex-shrink-0">{p.icon}</span>
            <span className="font-bold text-[14px] text-[#111827] w-[130px] flex-shrink-0">{p.name}</span>
            <input
              type="url"
              defaultValue={p.value}
              placeholder="https://..."
              className="flex-1 max-w-[340px] h-[38px] px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C]"
            />
          </div>
        ))}
        <div className="flex justify-end px-6 py-4 border-t border-[#F3F4F6]">
          <button className="h-[40px] px-6 bg-[#C9A84C] text-white font-bold text-[13px] rounded-lg hover:bg-[#b59542] transition-colors">
            Simpan Media Sosial
          </button>
        </div>
      </div>
    </div>
  );
}
