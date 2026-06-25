import { useState } from 'react';

const RULES = [
  { no: '01', icon: 'block',           id: 'Kunjungan dapat dibatalkan apabila ada acara kenegaraan',             en: 'Visits may be cancelled if a state event occurs' },
  { no: '02', icon: 'money_off',       id: 'Tidak dipungut biaya apapun dalam bentuk apapun',                   en: 'No fees will be charged in any form' },
  { no: '03', icon: 'no_photography',  id: 'Dilarang mengambil foto di area tertentu yang ditetapkan',           en: 'Photography is prohibited in designated restricted areas' },
  { no: '04', icon: 'directions_walk', id: 'Pengunjung wajib mengikuti jalur yang telah ditentukan',             en: 'Visitors must follow the designated tour path' },
  { no: '05', icon: 'check_circle',    id: 'Kunjungan hanya diperbolehkan pada jam dan hari yang telah ditetapkan', en: 'Visits are only permitted on scheduled days and hours' },
];

function Modal({ item, onClose }) {
  const isEdit = !!item;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-[560px] mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB]">
          <h2 className="text-[15px] font-bold text-[#1A1A1A]">{isEdit ? 'Edit Tata Tertib' : 'Tambah Tata Tertib'}</h2>
          <button onClick={onClose} className="text-[#9CA3AF] hover:text-[#374151] p-1 transition-colors">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        {/* Body */}
        <div className="px-6 py-5 flex flex-col gap-5">
          {/* Icon */}
          <div>
            <label className="block text-[12px] font-semibold text-[#374151] mb-1.5">Ikon Representasi</label>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border-2 border-dashed border-[#E5E7EB] rounded-lg flex items-center justify-center bg-[#F9FAFB] hover:bg-[#F3F4F6] transition-colors cursor-pointer">
                {isEdit
                  ? <span className="material-symbols-outlined text-[#C9A84C] text-[22px]">{item.icon}</span>
                  : <span className="material-symbols-outlined text-[#9CA3AF] text-[22px]">add_photo_alternate</span>}
              </div>
              <p className="text-[12px] text-[#9CA3AF]">Format: SVG atau PNG transparan · Maks. 500 KB · 64×64 px</p>
            </div>
          </div>
          {/* Tab: ID / EN */}
          <div>
            <div className="flex gap-1 border-b border-[#E5E7EB] mb-3">
              <button className="px-4 py-2 text-[13px] font-semibold text-[#C9A84C] border-b-2 border-[#C9A84C] -mb-px">Indonesia (ID)</button>
              <button className="px-4 py-2 text-[13px] text-[#9CA3AF] hover:text-[#374151] transition-colors">English (EN)</button>
            </div>
            <label className="block text-[12px] font-semibold text-[#374151] mb-1.5">Deskripsi Aturan</label>
            <textarea
              className="w-full h-[100px] px-3 py-2.5 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none resize-none"
              defaultValue={isEdit ? item.id : ''}
              placeholder="Masukkan deskripsi tata tertib..."
            />
          </div>
        </div>
        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-[#E5E7EB]">
          <button onClick={onClose} className="h-10 px-5 border border-[#E5E7EB] text-[#6B7280] text-[13px] font-semibold rounded-lg hover:bg-[#F9FAFB] transition-colors">Batal</button>
          <button className="h-10 px-6 bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] rounded-lg transition-colors shadow-sm">Simpan</button>
        </div>
      </div>
    </div>
  );
}

export default function TataTertib() {
  const [modal, setModal] = useState(null); // null = closed, {} = tambah, rule = edit

  return (
    <div className="p-6 md:p-8">
      {modal !== null && <Modal item={modal === 'new' ? null : modal} onClose={() => setModal(null)} />}

      {/* Page Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Manajemen Tata Tertib</h1>
          <p className="text-[13px] text-[#6B7280] mt-1">Kelola aturan dan regulasi kunjungan Istana Kepresidenan Cipanas.</p>
        </div>
        <button
          onClick={() => setModal('new')}
          className="bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] px-5 h-10 rounded-lg flex items-center gap-2 transition-colors shadow-sm flex-shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Tambah Aturan
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm px-5 py-4 mb-4">
        <div className="relative w-full max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[18px]">search</span>
          <input
            className="w-full pl-10 pr-4 h-10 border border-[#E5E7EB] rounded-lg text-[13px] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none"
            placeholder="Cari tata tertib..."
            type="text"
          />
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-14">No.</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-16 text-center">Ikon</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Tata Tertib (ID)</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Tata Tertib (EN)</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider text-right w-24">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {RULES.map((r) => (
                <tr key={r.no} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">{r.no}</td>
                  <td className="py-3.5 px-5 text-center">
                    <div className="w-8 h-8 mx-auto bg-[#C9A84C]/10 text-[#C9A84C] flex items-center justify-center rounded-full">
                      <span className="material-symbols-outlined text-[18px]">{r.icon}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-[13px] text-[#374151]">{r.id}</td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280] italic">{r.en}</td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => setModal(r)} className="text-[#9CA3AF] hover:text-[#C9A84C] transition-colors p-1">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button className="text-[#9CA3AF] hover:text-red-500 transition-colors p-1">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#E5E7EB] flex justify-between items-center text-[12px] text-[#9CA3AF]">
          <span>Menampilkan 1–5 dari 9 data</span>
          <div className="flex gap-1">
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280] disabled:opacity-40" disabled>«</button>
            <button className="px-2.5 py-1 border border-[#C9A84C] bg-[#C9A84C] text-white rounded font-semibold">1</button>
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280]">2</button>
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] text-[#6B7280]">»</button>
          </div>
        </div>
      </div>
    </div>
  );
}
