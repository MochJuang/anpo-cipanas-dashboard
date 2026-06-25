import { useNavigate } from 'react-router-dom';

export default function SejarahProfil() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-8">
      <div>
      <h1 className="text-[22px] font-bold text-[#1A1A1A] leading-tight mb-2">Sejarah &amp; Profil Istana</h1>
      <p className="text-[13px] text-[#6B7280] max-w-2xl">Kelola informasi sejarah dan profil berbagai fasilitas yang ada di lingkungan Istana Kepresidenan Cipanas.</p>
      </div>
      <button onClick={() => navigate('/sejarah-profil/lokasi')} className="bg-[#C9A84C] hover:bg-[#b8973d] text-white font-semibold text-[13px] px-5 h-10 rounded-lg shadow-sm flex items-center gap-2 transition-colors flex-shrink-0">
      <span className="material-symbols-outlined text-sm">add</span>
                          Tambah Lokasi
                      </button>
      </div>
      {/* Bento Grid Layout for Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Data Table Section */}
      <div className="xl:col-span-12">
      <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-16 text-center">No.</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-24 text-center">Ikon</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-48">Judul (ID)</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-48">Judul (EN)</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Deskripsi</th>
      <th className="py-3 px-5 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider w-32 text-center">Aksi</th>
      </tr>
      </thead>
      <tbody className="divide-y divide-[#F3F4F6]">
      {/* Expanded Row */}
      <tr className="hover:bg-[#F9FAFB] transition-colors border-l-4 border-l-[#C9A84C]">
      <td className="py-3.5 px-5 text-[13px] text-center text-[#9CA3AF]">1</td>
      <td className="py-3.5 px-5 text-center">
      <div className="w-[34px] h-[34px] bg-[#F3F4F6] rounded flex items-center justify-center mx-auto border border-[#E5E7EB]">
      <img alt="Icon" className="w-5 h-5 object-contain" data-alt="A simple, minimalist line-art icon of a classical building with pillars, drawn in a dark slate color against a transparent background. The style is highly professional and suitable for an institutional UI." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwNf7ETFcNIfvnLD4UV0vEvrfFp-EkLu48h2ab6RmQScNQwFoGn3A4KQvz0htSVaR8zT3af8h4xaLuCsYFJK3TDV0YGHe9Y3YXYDYDq2k5wvN9o8KZ6rvSnyQ-SA5yD1Awdlr8m5UPTxdDnhOgwHqOXA-tPzw15FAvwWgkEMQrLHhSRFe9z9fRoTLulE_dvTowVoIBY9axDhumVnf5prdfnSfROgLOC4AVZN2FewiAAATFjngxqG0Xlryl__MbnvG6uq2NVpi8xxA"/>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] font-semibold text-[#C9A84C]">Gedung Induk</td>
      <td className="py-3.5 px-5 text-[13px] text-[#6B7280]">Main Building</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <p className="text-[#374151] mb-2">Gedung Induk merupakan bangunan utama di kompleks Istana Kepresidenan Cipanas. Bangunan ini memiliki nilai sejarah tinggi sebagai tempat peristirahatan para Gubernur Jenderal Hindia Belanda dan Presiden Republik Indonesia.</p>
      <p className="text-[#6B7280] text-sm">Gedung ini sering digunakan untuk acara kenegaraan, rapat kabinet terbatas, dan penerimaan tamu negara. Arsitekturnya mempertahankan gaya kolonial klasik dengan pilar-pilar kokoh berwarna putih.</p>
      </td>
      <td className="py-3.5 px-5 text-center">
      <div className="flex items-center justify-center gap-2">
      <button className="text-[#9CA3AF] hover:text-[#C9A84C] transition-colors p-1" onClick={() => navigate('/sejarah-profil/lokasi')} title="Edit">
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-red-400 hover:text-red-500 transition-colors p-1" title="Delete">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      <button className="text-[#6B7280] hover:text-[#C9A84C] transition-colors p-1 transform rotate-90" title="Collapse">
      <span className="material-symbols-outlined text-[20px]">chevron_right</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Standard Row 2 */}
      <tr className="hover:bg-[#FAFAFA] transition-colors">
      <td className="py-3.5 px-5 text-[13px] text-center text-[#9CA3AF]">2</td>
      <td className="py-3.5 px-5 text-center">
      <div className="w-[34px] h-[34px] bg-[#F9FAFB] rounded flex items-center justify-center mx-auto">
      <img alt="Icon" className="w-5 h-5 object-contain" data-alt="A simple, minimalist line-art icon of a small pavilion or gazebo, drawn in a dark slate color against a transparent background. The style is highly professional and suitable for an institutional UI." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvm7Srb8nH18j8w1_R3jFoUZrWGESniDf7kRXiFZhR_ihZdNZfQ_1SuoOUyzjikBbjogQZbTOw8hXU4HA9U2zgSilEpdAOb-8g_9cAsHWjOrFterXa4tiRzVlENx11dF70OZcPKNof5EHcDQ4hk4fxjIRI3xMMVyx6Oge8EjCqAGpjZenLWWghEuUj0xjwMyhwex0ALyLrSyvtPTzZGSQd2j8i9YymC87USkwDeel9dDrSQFKjuA33EUAangtfnqGNNCP0HUvjGLI"/>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] font-medium text-[#1A1A1A]">Paviliun Bima</td>
      <td className="py-3.5 px-5 text-[13px] text-[#6B7280]">Bima Pavilion</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <p className="text-[#6B7280] line-clamp-2">Paviliun Bima adalah salah satu bangunan penginapan yang terletak di sisi barat kompleks. Bangunan ini biasanya diperuntukkan bagi tamu-tamu setingkat menteri.</p>
      </td>
      <td className="py-3.5 px-5 text-center">
      <div className="flex items-center justify-center gap-2">
      <button className="text-[#9CA3AF] hover:text-[#C9A84C] transition-colors p-1" onClick={() => navigate('/sejarah-profil/lokasi')} title="Edit">
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-red-400 hover:text-red-500 transition-colors p-1">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      <button className="text-[#6B7280] hover:text-[#C9A84C] transition-colors p-1">
      <span className="material-symbols-outlined text-[20px]">chevron_right</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Standard Row 3 */}
      <tr className="hover:bg-[#FAFAFA] transition-colors">
      <td className="py-3.5 px-5 text-[13px] text-center text-[#9CA3AF]">3</td>
      <td className="py-3.5 px-5 text-center">
      <div className="w-[34px] h-[34px] bg-[#F9FAFB] rounded flex items-center justify-center mx-auto">
      <img alt="Icon" className="w-5 h-5 object-contain" data-alt="A simple, minimalist line-art icon of a small pavilion or gazebo, drawn in a dark slate color against a transparent background. The style is highly professional and suitable for an institutional UI." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh7A468eIIwXyqrw-dbIoEJVvClxvOyN0b49r3h6Si40ze_tL7JLc_3_GfjnerFhiciazmbPQvz7cQRvIXmd-9qRlduAL6GD854CWQSBAwyvLvVSzKoOcw6DNvKaFDXj8wkZKL7a2Vp3SN26wOiceL1W_xbbgJbFKZfDT6yjPv5BQyA7pm4KJRgK6E-CD69s4y-szY5wv7UTWi8c_YW0cdOxhJ1sQ4tOANp5WIrQKOEDcyjZbAUSVuSQzCuA1GaC5VZ28MYAfCNEI"/>
      </div>
      </td>
      <td className="py-3.5 px-5 text-[13px] font-medium text-[#1A1A1A]">Paviliun Yudistira</td>
      <td className="py-3.5 px-5 text-[13px] text-[#6B7280]">Yudistira Pavilion</td>
      <td className="py-3.5 px-5 text-[13px] text-[#374151]">
      <p className="text-[#6B7280] line-clamp-2">Berada berdekatan dengan Paviliun Bima, paviliun ini memiliki fasilitas lengkap untuk menunjang kegiatan peristirahatan tamu kehormatan.</p>
      </td>
      <td className="py-3.5 px-5 text-center">
      <div className="flex items-center justify-center gap-2">
      <button className="text-[#9CA3AF] hover:text-[#C9A84C] transition-colors p-1" onClick={() => navigate('/sejarah-profil/lokasi')} title="Edit">
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-red-400 hover:text-red-500 transition-colors p-1">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      <button className="text-[#6B7280] hover:text-[#C9A84C] transition-colors p-1">
      <span className="material-symbols-outlined text-[20px]">chevron_right</span>
      </button>
      </div>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      <div className="bg-[#F9FAFB] p-4 border-t border-[#E5E7EB] flex justify-between items-center text-sm text-[#6B7280]">
      <span>Menampilkan 1-3 dari 8 lokasi</span>
      <div className="flex gap-1">
      <button className="px-3 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] transition-colors disabled:opacity-50">Sebelumnya</button>
      <button className="px-3 py-1 bg-[#C9A84C] text-white font-semibold rounded">1</button>
      <button className="px-3 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] transition-colors">2</button>
      <button className="px-3 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] transition-colors">3</button>
      <button className="px-3 py-1 border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] transition-colors">Selanjutnya</button>
      </div>
      </div>
      </div>
      </div>
      {/* Form Section */}
      </div>
            {/* Footer */}
    </div>
  );
}
