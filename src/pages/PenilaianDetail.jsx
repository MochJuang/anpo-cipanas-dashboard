import { useNavigate } from 'react-router-dom';

const VISITOR = {
  name: 'Rina Melati',
  date: '12 Oktober 2024',
  guide: 'Budi Santoso',
  avg: 5.0,
  comment: 'Pelayanan sangat memuaskan, pemandu sangat berpengetahuan luas tentang sejarah istana. Fasilitas bersih dan terawat. Sangat merekomendasikan untuk wisata edukasi keluarga.',
};

const ANSWERS = [
  {
    no: 1,
    id_text: 'Seberapa puaskah Anda dengan pelayanan pemandu istana?',
    en_text: 'How satisfied are you with the palace guide service?',
    score: 5,
  },
  {
    no: 2,
    id_text: 'Apakah fasilitas yang disediakan sudah memadai?',
    en_text: 'Are the facilities provided adequate?',
    score: 5,
  },
  {
    no: 3,
    id_text: 'Bagaimana kebersihan area toilet pengunjung?',
    en_text: 'How is the cleanliness of the visitor restroom area?',
    score: 4,
  },
  {
    no: 4,
    id_text: 'Apakah Anda akan merekomendasikan Istana Cipanas?',
    en_text: 'Would you recommend Istana Cipanas to others?',
    score: 5,
  },
];

function Stars({ score, size = 16 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`material-symbols-outlined ${i <= score ? 'fill text-[#C9A84C]' : 'text-[#E5E7EB]'}`}
          style={{ fontSize: size }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default function PenilaianDetail() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/penilaian')}
          className="flex items-center gap-1.5 text-[13px] text-[#6B7280] hover:text-[#C9A84C] transition-colors mb-4"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Kembali ke Daftar Penilaian
        </button>
        <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">Detail Kunjungan</h1>
        <p className="text-[13px] text-[#6B7280] mt-1">Jawaban kuesioner dan ulasan dari pengunjung.</p>
      </div>

      {/* Visitor Info Card */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-6 mb-5">
        <h2 className="text-[13px] font-bold text-[#6B7280] uppercase tracking-wider mb-4">Informasi Pengunjung</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <p className="text-[11px] text-[#9CA3AF] uppercase tracking-wider mb-1">Nama</p>
            <p className="text-[14px] font-semibold text-[#1A1A1A]">{VISITOR.name}</p>
          </div>
          <div>
            <p className="text-[11px] text-[#9CA3AF] uppercase tracking-wider mb-1">Tanggal Kunjungan</p>
            <p className="text-[14px] font-semibold text-[#1A1A1A]">{VISITOR.date}</p>
          </div>
          <div>
            <p className="text-[11px] text-[#9CA3AF] uppercase tracking-wider mb-1">Pemandu</p>
            <p className="text-[14px] font-semibold text-[#1A1A1A]">{VISITOR.guide}</p>
          </div>
          <div>
            <p className="text-[11px] text-[#9CA3AF] uppercase tracking-wider mb-1">Rata-rata Penilaian</p>
            <div className="flex items-center gap-2">
              <span className="text-[20px] font-bold text-[#C9A84C]">{VISITOR.avg.toFixed(1)}</span>
              <Stars score={Math.round(VISITOR.avg)} size={16} />
            </div>
          </div>
        </div>
      </div>

      {/* Questionnaire Answers */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden mb-5">
        <div className="px-5 py-3.5 border-b border-[#E5E7EB]">
          <span className="text-[13px] font-semibold text-[#1A1A1A]">Jawaban Kuesioner</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-12">No.</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Pertanyaan (ID)</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Question (EN)</th>
                <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-36">Penilaian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {ANSWERS.map((a) => (
                <tr key={a.no} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="py-3.5 px-5 text-[13px] text-[#9CA3AF]">{String(a.no).padStart(2, '0')}</td>
                  <td className="py-3.5 px-5 text-[13px] text-[#374151]">{a.id_text}</td>
                  <td className="py-3.5 px-5 text-[13px] text-[#6B7280] italic">{a.en_text}</td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2">
                      <Stars score={a.score} size={15} />
                      <span className="text-[13px] font-semibold text-[#374151]">{a.score}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comment Card */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-6">
        <h2 className="text-[13px] font-bold text-[#6B7280] uppercase tracking-wider mb-3">Saran / Komentar</h2>
        {VISITOR.comment ? (
          <p className="text-[14px] text-[#374151] italic leading-relaxed">"{VISITOR.comment}"</p>
        ) : (
          <p className="text-[13px] text-[#9CA3AF]">Tidak ada komentar.</p>
        )}
      </div>
    </div>
  );
}
