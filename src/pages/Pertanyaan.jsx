import { useState } from 'react';

const QUESTIONS = [
  { id: 1, id_text: 'Seberapa puaskah Anda dengan pelayanan pemandu istana?', en_text: 'How satisfied are you with the palace guide service?',          active: true  },
  { id: 2, id_text: 'Apakah fasilitas yang disediakan sudah memadai?',         en_text: 'Are the facilities provided adequate?',                          active: true  },
  { id: 3, id_text: 'Bagaimana kebersihan area toilet pengunjung?',            en_text: 'How is the cleanliness of the visitor restroom area?',            active: false },
  { id: 4, id_text: 'Apakah Anda akan merekomendasikan Istana Cipanas?',       en_text: 'Would you recommend Istana Cipanas to others?',                   active: true  },
];

function Modal({ item, onClose }) {
  const isEdit = !!item;
  const [tab, setTab] = useState('id');
  const [active, setActive] = useState(item?.active ?? true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-[520px] mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB]">
          <h2 className="text-[15px] font-bold text-[#1A1A1A]">{isEdit ? 'Edit Pertanyaan' : 'Tambah Pertanyaan'}</h2>
          <button onClick={onClose} className="text-[#9CA3AF] hover:text-[#374151] p-1 transition-colors">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4">
          {/* Language tabs */}
          <div>
            <div className="flex gap-1 border-b border-[#E5E7EB] mb-3">
              <button
                onClick={() => setTab('id')}
                className={`px-4 py-2 text-[13px] font-semibold transition-colors border-b-2 -mb-px ${tab === 'id' ? 'text-[#C9A84C] border-[#C9A84C]' : 'text-[#9CA3AF] border-transparent hover:text-[#374151]'}`}
              >
                Indonesia (ID)
              </button>
              <button
                onClick={() => setTab('en')}
                className={`px-4 py-2 text-[13px] font-semibold transition-colors border-b-2 -mb-px ${tab === 'en' ? 'text-[#C9A84C] border-[#C9A84C]' : 'text-[#9CA3AF] border-transparent hover:text-[#374151]'}`}
              >
                English (EN)
              </button>
            </div>
            {tab === 'id' && (
              <div>
                <label className="block text-[12px] font-semibold text-[#374151] mb-1.5">
                  Teks Pertanyaan (ID) <span className="text-red-500">*</span>
                </label>
                <textarea
                  className="w-full h-[100px] px-3 py-2.5 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none resize-none"
                  defaultValue={isEdit ? item.id_text : ''}
                  placeholder="Masukkan teks pertanyaan dalam Bahasa Indonesia..."
                />
              </div>
            )}
            {tab === 'en' && (
              <div>
                <label className="block text-[12px] font-semibold text-[#374151] mb-1.5">
                  Question Text (EN) <span className="text-red-500">*</span>
                </label>
                <textarea
                  className="w-full h-[100px] px-3 py-2.5 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none resize-none"
                  defaultValue={isEdit ? item.en_text : ''}
                  placeholder="Enter question text in English..."
                />
              </div>
            )}
          </div>

          {/* Status toggle */}
          <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
            <div>
              <p className="text-[13px] font-semibold text-[#374151]">Status Aktif</p>
              <p className="text-[12px] text-[#9CA3AF] mt-0.5">Pertanyaan aktif akan muncul di kuesioner pengunjung</p>
            </div>
            <button
              onClick={() => setActive(!active)}
              className={`relative w-10 h-6 rounded-full transition-colors flex-shrink-0 ${active ? 'bg-[#C9A84C]' : 'bg-[#E5E7EB]'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${active ? 'translate-x-5' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-[#E5E7EB]">
          <button onClick={onClose} className="h-10 px-5 border border-[#E5E7EB] text-[#6B7280] text-[13px] font-semibold rounded-lg hover:bg-[#F9FAFB] transition-colors">Batal</button>
          <button className="h-10 px-6 bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] rounded-lg transition-colors shadow-sm">Simpan</button>
        </div>
      </div>
    </div>
  );
}

export default function Pertanyaan() {
  const [modal, setModal] = useState(null);

  return (
    <div className="p-6 md:p-8">
      {modal !== null && <Modal item={modal === 'new' ? null : modal} onClose={() => setModal(null)} />}

      {/* Page Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Manajemen Pertanyaan</h1>
          <p className="text-[13px] text-[#6B7280] mt-1">Kelola daftar pertanyaan yang digunakan dalam kuesioner kunjungan.</p>
        </div>
        <button
          onClick={() => setModal('new')}
          className="bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] px-5 h-10 rounded-lg flex items-center gap-2 transition-colors shadow-sm flex-shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Tambah Pertanyaan
        </button>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm px-5 py-4 mb-4 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[18px]">search</span>
          <input
            className="w-full pl-10 pr-4 h-10 border border-[#E5E7EB] rounded-lg text-[13px] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none"
            placeholder="Cari pertanyaan..."
            type="text"
          />
        </div>
        <select className="h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] bg-white focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none">
          <option value="">Semua Status</option>
          <option value="aktif">Aktif</option>
          <option value="nonaktif">Nonaktif</option>
        </select>
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E5E7EB] flex items-center justify-between">
          <span className="text-[13px] font-semibold text-[#1A1A1A]">Daftar Pertanyaan</span>
          <span className="text-[12px] text-[#9CA3AF]">{QUESTIONS.length} pertanyaan</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-12">No.</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Pertanyaan (ID)</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Question (EN)</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-28">Status</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-24 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {QUESTIONS.map((q, i) => (
                <tr key={q.id} className="hover:bg-[#FAFAFA] transition-colors group">
                  <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">{String(i + 1).padStart(2, '0')}</td>
                  <td className="py-3.5 px-5 text-[13px] text-[#374151]">{q.id_text}</td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280] italic">{q.en_text}</td>
                  <td className="py-3.5 px-5">
                    {q.active
                      ? <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D1FAE5] text-[#065F46] text-[11px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />Aktif
                        </span>
                      : <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3F4F6] text-[#6B7280] text-[11px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#9CA3AF]" />Nonaktif
                        </span>
                    }
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setModal(q)} className="text-[#9CA3AF] hover:text-[#C9A84C] transition-colors p-1" title="Edit">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button className="text-[#9CA3AF] hover:text-red-500 transition-colors p-1" title="Hapus">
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
          <span>Menampilkan 1–4 dari 4 pertanyaan</span>
          <div className="flex gap-1">
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded text-[#6B7280] hover:bg-[#F9FAFB] disabled:opacity-40" disabled>«</button>
            <button className="px-2.5 py-1 border border-[#C9A84C] bg-[#C9A84C] text-white rounded font-semibold">1</button>
            <button className="px-2.5 py-1 border border-[#E5E7EB] rounded text-[#6B7280] hover:bg-[#F9FAFB]">»</button>
          </div>
        </div>
      </div>
    </div>
  );
}
