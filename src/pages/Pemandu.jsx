import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FIELD = 'w-full h-10 px-3 border border-[#E5E7EB] rounded-lg text-[13px] text-[#374151] focus:ring-2 focus:ring-[#C9A84C]/30 focus:border-[#C9A84C] outline-none bg-white';
const LABEL = 'block text-[12px] font-semibold text-[#374151] mb-1.5';

function PemanduModal({ mode, onClose }) {
  const isEdit = mode === 'edit';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-[460px] mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB]">
          <h2 className="text-[15px] font-bold text-[#1A1A1A]">{isEdit ? 'Edit Pemandu' : 'Tambah Pemandu'}</h2>
          <button onClick={onClose} className="text-[#9CA3AF] hover:text-[#374151] p-1 transition-colors">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4">
          {/* Foto profil */}
          <div className="flex flex-col items-center gap-2">
            <div className="w-24 h-24 rounded-full border-2 border-dashed border-[#E5E7EB] flex flex-col items-center justify-center cursor-pointer hover:border-[#C9A84C] transition-colors relative overflow-hidden bg-[#F9FAFB] group">
              <span className="material-symbols-outlined text-[28px] text-[#9CA3AF] group-hover:text-[#C9A84C] transition-colors">photo_camera</span>
              <span className="text-[11px] text-[#9CA3AF] mt-1">Unggah Foto</span>
              <input accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" type="file" />
            </div>
            <p className="text-[11px] text-[#9CA3AF]">JPG, PNG · Maks 2MB</p>
          </div>
          {[
            { label: 'Nama Lengkap', type: 'text', placeholder: 'Nama lengkap pemandu', req: true },
            { label: 'NIP / No. Identitas', type: 'text', placeholder: 'Contoh: 198012345...', req: true },
            { label: 'Nomor Telepon', type: 'tel', placeholder: 'Contoh: 081234567890', req: true },
          ].map((f) => (
            <div key={f.label}>
              <label className={LABEL}>{f.label}{f.req && <span className="text-red-500 ml-0.5">*</span>}</label>
              <input className={FIELD} type={f.type} placeholder={f.placeholder} />
            </div>
          ))}
          <div>
            <label className={LABEL}>Status <span className="text-red-500">*</span></label>
            <select className={FIELD}>
              <option value="aktif">Aktif</option>
              <option value="cuti">Cuti</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-[#E5E7EB]">
          <button onClick={onClose} className="h-10 px-5 border border-[#E5E7EB] text-[#6B7280] text-[13px] font-semibold rounded-lg hover:bg-[#F9FAFB] transition-colors">Batal</button>
          <button className="h-10 px-6 bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] rounded-lg transition-colors shadow-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">save</span>
            {isEdit ? 'Simpan Perubahan' : 'Tambah Pemandu'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Pemandu() {
  const navigate = useNavigate();
  const [modal, setModal] = useState(null);

  return (
    <div className="p-6 md:p-8">
      {modal && <PemanduModal mode={modal} onClose={() => setModal(null)} />}
      {/* Main Canvas */}
      <div className="flex flex-col gap-6">
      {/* Page Header & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
      <h1 className="text-[24px] font-bold text-[#111827]">Daftar Pemandu</h1>
      <p className="text-[14px] text-[#6B7280] mt-1">Kelola data pemandu istana, status aktif, dan performa ulasan.</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative">
      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] text-[20px]">search</span>
      <input className="h-10 pl-10 pr-4 rounded-lg border border-[#E5E7EB] bg-white text-[14px] w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#C9A84C] focus:border-transparent" placeholder="Cari pemandu..." type="text"/>
      </div>
      <button className="h-10 px-4 rounded-lg bg-white text-[#4B5563] border border-[#E5E7EB] flex items-center justify-center gap-2 hover:bg-[#F9FAFB] transition-colors shadow-sm">
      <span className="material-symbols-outlined text-[18px]">filter_list</span>
      <span className="text-[14px] font-medium">Filter</span>
      </button>
      <button onClick={() => setModal('new')} className="h-10 px-4 rounded-lg bg-[#C9A84C] text-white flex items-center justify-center gap-2 hover:bg-[#B49542] transition-colors shadow-sm">
      <span className="material-symbols-outlined text-[18px]">add</span>
      <span className="text-[14px] font-medium">Tambah Pemandu</span>
      </button>
      </div>
      </div>
      {/* Stat Bar (Bento Grid Style) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Stat Card 1 */}
      <div className="bg-white rounded-[12px] p-6 shadow-sm border border-[#E5E7EB] flex items-center gap-5">
      <div className="w-12 h-12 rounded-full bg-[#F3F4F6] text-[#4B5563] flex items-center justify-center">
      <span className="material-symbols-outlined text-[24px]">groups</span>
      </div>
      <div>
      <div className="text-[13px] font-medium text-[#6B7280] mb-1">Total Pemandu</div>
      <div className="text-[28px] font-bold text-[#111827] leading-none">42</div>
      </div>
      </div>
      {/* Stat Card 2 */}
      <div className="bg-white rounded-[12px] p-6 shadow-sm border border-[#E5E7EB] flex items-center gap-5 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-24 h-24 bg-[#C9A84C]/5 rounded-bl-full -z-0"></div>
      <div className="w-12 h-12 rounded-full bg-[#ECFDF5] text-[#059669] flex items-center justify-center z-10">
      <span className="material-symbols-outlined text-[24px]">how_to_reg</span>
      </div>
      <div className="z-10">
      <div className="text-[13px] font-medium text-[#6B7280] mb-1">Pemandu Aktif</div>
      <div className="text-[28px] font-bold text-[#111827] leading-none">38</div>
      </div>
      </div>
      {/* Stat Card 3 */}
      <div className="bg-white rounded-[12px] p-6 shadow-sm border border-[#C9A84C]/30 flex items-center gap-5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#C9A84C]/5 pointer-events-none"></div>
      <div className="w-12 h-12 rounded-full bg-[#FFFBEB] text-[#D97706] flex items-center justify-center z-10">
      <span className="material-symbols-outlined text-[24px]">grade</span>
      </div>
      <div className="z-10">
      <div className="text-[13px] font-medium text-[#6B7280] mb-1">Rata-rata Rating</div>
      <div className="flex items-baseline gap-2">
      <span className="text-[28px] font-bold text-[#111827] leading-none">4.6</span>
      <span className="material-symbols-outlined fill text-[#F59E0B] text-[18px]">star</span>
      </div>
      </div>
      </div>
      </div>
      {/* Guide Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {/* Guide Card 1 (Top Guide) */}
      <div className="bg-white rounded-[12px] shadow-sm border border-[#E5E7EB] flex flex-col p-6 items-center text-center group hover:-translate-y-1 transition-transform duration-300 relative">
      {/* Top Guide Badge */}
      <div className="absolute top-4 right-4 text-[#C9A84C]" title="Top Rated">
      <span className="material-symbols-outlined fill text-[24px]">workspace_premium</span>
      </div>
      {/* Status */}
      <div className="absolute top-4 left-4">
      <span className="bg-[#C9A84C] text-white px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Aktif</span>
      </div>
      <div className="relative mt-4 mb-4">
      <img className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm ring-2 ring-[#C9A84C]" data-alt="A dignified, well-lit professional headshot of a male Indonesian presidential palace tour guide. He is wearing a formal, immaculately tailored dark uniform with gold accents. Soft, natural light illuminating a warm smile, set against a pristine white background. High institutional quality." src="https://lh3.googleusercontent.com/aida-public/AB6AXuClA6VxLd_sf5pRPpK6wHfBqJaAtgp7xhlRbYZgIcpFXflOS3fAKeSDDE7Yy-CMAHQWY4-FkHUb5r8W7GtQY0iKdgCXWjyccJaxSjlyTXyyvlw1h5DACsFHelSRg2Rn5DuZhP9lf9GbMSUkmoIvi5I1sREMtHvdUFSIduzYe-3EdUxIVuI0UrYQH9IRsM_Qyh3MuFlv-vlpcQqDab2EKOKTjHNjWQniX1z_cmWlFZnauSiH0zwqxplspqehqGlvrxpk9ei4UmP33ZA"/>
      </div>
      <h3 className="font-h3 text-h3 text-[#111827] mb-1 text-[18px]">Budi Santoso</h3>
      <p className="font-body-sm text-body-sm text-[#6B7280] mb-3 font-mono text-[12px]">NIP: 198005122005011002</p>
      <div className="flex gap-1 mb-6 text-[#F59E0B]">
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="text-[#6B7280] font-label-sm ml-1 self-center text-[12px]">(124)</span>
      </div>
      <div className="w-full flex gap-2 mt-auto border-t border-[#E5E7EB] pt-4">
      <button onClick={() => navigate('/pemandu/detail')} className="flex-1 py-1.5 rounded border border-[#C9A84C] text-[#C9A84C] text-[13px] font-medium hover:bg-[#C9A84C]/5 transition-colors">Detail</button>
      <button onClick={() => setModal('edit')} className="w-8 flex items-center justify-center rounded border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F4F6] transition-colors" title="Edit">
      <span className="material-symbols-outlined text-[16px]">edit</span>
      </button>
      <button className="w-8 flex items-center justify-center rounded border border-[#E5E7EB] text-[#9CA3AF] hover:text-red-600 hover:border-red-600 hover:bg-red-50 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[16px]">delete</span>
      </button>
      </div>
      </div>
      {/* Guide Card 2 */}
      <div className="bg-white rounded-[12px] shadow-sm border border-[#E5E7EB] flex flex-col p-6 items-center text-center group hover:-translate-y-1 transition-transform duration-300 relative">
      {/* Status */}
      <div className="absolute top-4 left-4">
      <span className="bg-[#C9A84C] text-white px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Aktif</span>
      </div>
      <div className="relative mt-4 mb-4">
      <img className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm ring-1 ring-[#E5E7EB]" data-alt="A highly detailed professional portrait of a female Indonesian government tour guide in formal uniform, modern corporate lighting, bright white background, conveying authority and institutional elegance. Deep slate and crisp white colors, sharp focus, serene expression." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoetwtK7tKH_zHN7u5efYp6YZ6RvNi9-kyIgoXzvw4augU_GhzkkmxjmAh3WE2-TgBMFmWw9EkXkRhbNoLu4yYH2G9etnCCrBy8_K24Lh8UDuRi0o5-W4QbkW4gE5DwDCdktExOjCgmweYWkks4iGvPxszfjGs10Nyak5gaH0WfH0OJpUgahy4cWIC57DvRH8xNo_UelIR_xQcCn-U6M0w5b9Y8NSItjWbZV9CFaJ1WSRJVA4ec5Tyy-hcYEaeIQJ4qmtB8u5XkfY"/>
      </div>
      <h3 className="font-h3 text-h3 text-[#111827] mb-1 text-[18px]">Siti Aminah</h3>
      <p className="font-body-sm text-body-sm text-[#6B7280] mb-3 font-mono text-[12px]">NIP: 198510202010012005</p>
      <div className="flex gap-1 mb-6 text-[#F59E0B]">
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined text-[16px]">star_half</span>
      <span className="text-[#6B7280] font-label-sm ml-1 self-center text-[12px]">(89)</span>
      </div>
      <div className="w-full flex gap-2 mt-auto border-t border-[#E5E7EB] pt-4">
      <button onClick={() => navigate('/pemandu/detail')} className="flex-1 py-1.5 rounded border border-[#C9A84C] text-[#C9A84C] text-[13px] font-medium hover:bg-[#C9A84C]/5 transition-colors">Detail</button>
      <button onClick={() => setModal('edit')} className="w-8 flex items-center justify-center rounded border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F4F6] transition-colors" title="Edit">
      <span className="material-symbols-outlined text-[16px]">edit</span>
      </button>
      <button className="w-8 flex items-center justify-center rounded border border-[#E5E7EB] text-[#9CA3AF] hover:text-red-600 hover:border-red-600 hover:bg-red-50 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[16px]">delete</span>
      </button>
      </div>
      </div>
      {/* Guide Card 3 */}
      <div className="bg-white rounded-[12px] shadow-sm border border-[#E5E7EB] flex flex-col p-6 items-center text-center group hover:-translate-y-1 transition-transform duration-300 relative">
      {/* Status */}
      <div className="absolute top-4 left-4">
      <span className="bg-[#F3F4F6] text-[#4B5563] px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Cuti</span>
      </div>
      <div className="relative mt-4 mb-4">
      <img className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm ring-1 ring-[#E5E7EB] grayscale-[30%]" data-alt="A dignified, well-lit professional headshot of a younger male Indonesian presidential palace tour guide. Formal, immaculately tailored dark uniform with gold accents. Soft, natural light, set against a pristine white background. High institutional quality, slightly muted colors." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqr1pzE1FKI3JKDuerqyW5t437HsD3XRVa5PBdpk93QGiIzgCoSW8VrUKZAl9-bDTQ7bSWCHyfGPe04DAluPg1NxN0WLPYHSU1KkM9y9b6ZXEAr2-MXec7YwWLSMp_b2HAPgJT3QFTztJYdTZOhbe0vpbLLaKxarK4bIegMoxsfGBTiUgesoI5Wbfbrqd63P2mKdZOiNX1ccHjMRjYQmTHm8YyipOsPZ002dZl15BQJHYSlLhk_fzaSHRrh7aDrB_zzyOMeGt8_Ds"/>
      </div>
      <h3 className="font-h3 text-h3 text-[#111827] mb-1 text-[18px]">Rizky Pratama</h3>
      <p className="font-body-sm text-body-sm text-[#6B7280] mb-3 font-mono text-[12px]">NIP: 199203152015021001</p>
      <div className="flex gap-1 mb-6 text-[#F59E0B]">
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined text-[16px]">star_border</span>
      <span className="text-[#6B7280] font-label-sm ml-1 self-center text-[12px]">(42)</span>
      </div>
      <div className="w-full flex gap-2 mt-auto border-t border-[#E5E7EB] pt-4">
      <button onClick={() => navigate('/pemandu/detail')} className="flex-1 py-1.5 rounded border border-[#C9A84C] text-[#C9A84C] text-[13px] font-medium hover:bg-[#C9A84C]/5 transition-colors">Detail</button>
      <button onClick={() => setModal('edit')} className="w-8 flex items-center justify-center rounded border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F4F6] transition-colors" title="Edit">
      <span className="material-symbols-outlined text-[16px]">edit</span>
      </button>
      <button className="w-8 flex items-center justify-center rounded border border-[#E5E7EB] text-[#9CA3AF] hover:text-red-600 hover:border-red-600 hover:bg-red-50 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[16px]">delete</span>
      </button>
      </div>
      </div>
      {/* Guide Card 4 */}
      <div className="bg-white rounded-[12px] shadow-sm border border-[#E5E7EB] flex flex-col p-6 items-center text-center group hover:-translate-y-1 transition-transform duration-300 relative">
      {/* Status */}
      <div className="absolute top-4 left-4">
      <span className="bg-[#C9A84C] text-white px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">Aktif</span>
      </div>
      <div className="relative mt-4 mb-4">
      <img className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-sm ring-1 ring-[#E5E7EB]" data-alt="A highly detailed professional portrait of a senior female Indonesian government tour guide in formal uniform, modern corporate lighting, bright white background, conveying authority and deep institutional knowledge. Deep slate and crisp white colors, sharp focus." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8HnP-a2_2iXq99slomtmrZAcLR-QeG8HwGFUc-JW1FXS2JaqNDLnikZA2cW6xVy_jYx76kcwqPuXmR4ZVOoPB7KvAigS9T2CosJE3s7cEAQT3D1O0aoLt7Yya4Y1WCgzvs13Y0FiJbH5vj21qu_BxAHXlD4lROufIzib6gL2aQEbyH3UI9D8DbDaJDl2Bl8_AjLaD2Bpn7LI-P8R3I7-62Rtspjtz9Eap97IGxG8f_yD5dgV07mGAVf9YbvuZKZrzYsM6Hydouts"/>
      </div>
      <h3 className="font-h3 text-h3 text-[#111827] mb-1 text-[18px]">Dian Ekawati</h3>
      <p className="font-body-sm text-body-sm text-[#6B7280] mb-3 font-mono text-[12px]">NIP: 197811222002122003</p>
      <div className="flex gap-1 mb-6 text-[#F59E0B]">
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="material-symbols-outlined fill text-[16px]">star</span>
      <span className="text-[#6B7280] font-label-sm ml-1 self-center text-[12px]">(215)</span>
      </div>
      <div className="w-full flex gap-2 mt-auto border-t border-[#E5E7EB] pt-4">
      <button onClick={() => navigate('/pemandu/detail')} className="flex-1 py-1.5 rounded border border-[#C9A84C] text-[#C9A84C] text-[13px] font-medium hover:bg-[#C9A84C]/5 transition-colors">Detail</button>
      <button onClick={() => setModal('edit')} className="w-8 flex items-center justify-center rounded border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F4F6] transition-colors" title="Edit">
      <span className="material-symbols-outlined text-[16px]">edit</span>
      </button>
      <button className="w-8 flex items-center justify-center rounded border border-[#E5E7EB] text-[#9CA3AF] hover:text-red-600 hover:border-red-600 hover:bg-red-50 transition-colors" title="Hapus">
      <span className="material-symbols-outlined text-[16px]">delete</span>
      </button>
      </div>
      </div>
      </div>
      {/* Pagination */}
      <div className="flex justify-center mt-6">
      <div className="flex items-center gap-1">
      <button className="w-8 h-8 rounded border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-50" disabled="">
      <span className="material-symbols-outlined text-[18px]">chevron_left</span>
      </button>
      <button className="w-8 h-8 rounded bg-[#C9A84C] text-white text-[13px] font-medium flex items-center justify-center">1</button>
      <button className="w-8 h-8 rounded border border-[#E5E7EB] text-[#4B5563] hover:bg-[#F3F4F6] text-[13px] font-medium flex items-center justify-center">2</button>
      <button className="w-8 h-8 rounded border border-[#E5E7EB] text-[#4B5563] hover:bg-[#F3F4F6] text-[13px] font-medium flex items-center justify-center">3</button>
      <span className="text-[#6B7280] px-1">...</span>
      <button className="w-8 h-8 rounded border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] hover:bg-[#F3F4F6]">
      <span className="material-symbols-outlined text-[18px]">chevron_right</span>
      </button>
      </div>
      </div>
      </div>
      {/* Footer */}
    </div>
  );
}
