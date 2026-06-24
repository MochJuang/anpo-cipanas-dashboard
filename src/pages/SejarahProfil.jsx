import { useNavigate } from 'react-router-dom';

export default function SejarahProfil() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      <div className="flex-1 p-gutter max-w-container_max_width mx-auto w-full">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-8">
      <div>
      <h1 className="font-h2 text-h2 text-on-surface mb-2">Sejarah &amp; Profil Istana</h1>
      <p className="text-on-surface-variant font-body-sm max-w-2xl">Kelola informasi sejarah dan profil berbagai fasilitas yang ada di lingkungan Istana Kepresidenan Cipanas.</p>
      </div>
      <button className="bg-primary-container text-on-primary px-6 py-2.5 rounded shadow-sm hover:shadow-md transition-all font-label-md text-label-md flex items-center gap-2">
      <span className="material-symbols-outlined text-sm">add</span>
                          Tambah Lokasi
                      </button>
      </div>
      {/* Bento Grid Layout for Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
      {/* Data Table Section */}
      <div className="xl:col-span-12">
      <div className="bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-[#E5E7EB]">
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="bg-[#F9FAFB] border-b border-gray-200 text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
      <th className="py-4 px-6 w-16 text-center">NO.</th>
      <th className="py-4 px-6 w-24 text-center">IKON</th>
      <th className="py-4 px-6 w-48">JUDUL (ID)</th>
      <th className="py-4 px-6 w-48">JUDUL (EN)</th>
      <th className="py-4 px-6">DESKRIPSI</th>
      <th className="py-4 px-6 w-32 text-center">AKSI</th>
      </tr>
      </thead>
      <tbody className="font-body-sm divide-y divide-surface-variant">
      {/* Expanded Row */}
      <tr className="hover:bg-[#F9FAFB] transition-colors border-l-4 border-l-primary">
      <td className="py-4 px-6 text-center font-medium">1</td>
      <td className="py-4 px-6 text-center">
      <div className="w-[34px] h-[34px] bg-surface-container-highest rounded flex items-center justify-center mx-auto border border-outline-variant">
      <img alt="Icon" className="w-5 h-5 object-contain" data-alt="A simple, minimalist line-art icon of a classical building with pillars, drawn in a dark slate color against a transparent background. The style is highly professional and suitable for an institutional UI." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwNf7ETFcNIfvnLD4UV0vEvrfFp-EkLu48h2ab6RmQScNQwFoGn3A4KQvz0htSVaR8zT3af8h4xaLuCsYFJK3TDV0YGHe9Y3YXYDYDq2k5wvN9o8KZ6rvSnyQ-SA5yD1Awdlr8m5UPTxdDnhOgwHqOXA-tPzw15FAvwWgkEMQrLHhSRFe9z9fRoTLulE_dvTowVoIBY9axDhumVnf5prdfnSfROgLOC4AVZN2FewiAAATFjngxqG0Xlryl__MbnvG6uq2NVpi8xxA"/>
      </div>
      </td>
      <td className="py-4 px-6 font-semibold text-primary">Gedung Induk</td>
      <td className="py-4 px-6 text-on-surface-variant">Main Building</td>
      <td className="py-4 px-6">
      <p className="text-on-surface mb-2">Gedung Induk merupakan bangunan utama di kompleks Istana Kepresidenan Cipanas. Bangunan ini memiliki nilai sejarah tinggi sebagai tempat peristirahatan para Gubernur Jenderal Hindia Belanda dan Presiden Republik Indonesia.</p>
      <p className="text-on-surface-variant text-sm">Gedung ini sering digunakan untuk acara kenegaraan, rapat kabinet terbatas, dan penerimaan tamu negara. Arsitekturnya mempertahankan gaya kolonial klasik dengan pilar-pilar kokoh berwarna putih.</p>
      </td>
      <td className="py-4 px-6 text-center">
      <div className="flex items-center justify-center gap-2">
      <button className="text-secondary hover:text-primary transition-colors p-1" onClick={() => { document.getElementById('edit-modal').classList.remove('hidden') }} title="Edit">
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-error/70 hover:text-error transition-colors p-1" title="Delete">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      <button className="text-on-surface-variant hover:text-primary transition-colors p-1 transform rotate-90" title="Collapse">
      <span className="material-symbols-outlined text-[20px]">chevron_right</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Standard Row 2 */}
      <tr className="hover:bg-surface-container-lowest transition-colors">
      <td className="py-4 px-6 text-center text-on-surface-variant">2</td>
      <td className="py-4 px-6 text-center">
      <div className="w-[34px] h-[34px] bg-surface-container rounded flex items-center justify-center mx-auto">
      <img alt="Icon" className="w-5 h-5 object-contain" data-alt="A simple, minimalist line-art icon of a small pavilion or gazebo, drawn in a dark slate color against a transparent background. The style is highly professional and suitable for an institutional UI." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvm7Srb8nH18j8w1_R3jFoUZrWGESniDf7kRXiFZhR_ihZdNZfQ_1SuoOUyzjikBbjogQZbTOw8hXU4HA9U2zgSilEpdAOb-8g_9cAsHWjOrFterXa4tiRzVlENx11dF70OZcPKNof5EHcDQ4hk4fxjIRI3xMMVyx6Oge8EjCqAGpjZenLWWghEuUj0xjwMyhwex0ALyLrSyvtPTzZGSQd2j8i9YymC87USkwDeel9dDrSQFKjuA33EUAangtfnqGNNCP0HUvjGLI"/>
      </div>
      </td>
      <td className="py-4 px-6 font-medium text-on-surface">Paviliun Bima</td>
      <td className="py-4 px-6 text-on-surface-variant">Bima Pavilion</td>
      <td className="py-4 px-6">
      <p className="text-on-surface-variant line-clamp-2">Paviliun Bima adalah salah satu bangunan penginapan yang terletak di sisi barat kompleks. Bangunan ini biasanya diperuntukkan bagi tamu-tamu setingkat menteri.</p>
      </td>
      <td className="py-4 px-6 text-center">
      <div className="flex items-center justify-center gap-2">
      <button className="text-secondary hover:text-primary transition-colors p-1" onClick={() => { document.getElementById('edit-modal').classList.remove('hidden') }}>
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-error/70 hover:text-error transition-colors p-1">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      <button className="text-on-surface-variant hover:text-primary transition-colors p-1">
      <span className="material-symbols-outlined text-[20px]">chevron_right</span>
      </button>
      </div>
      </td>
      </tr>
      {/* Standard Row 3 */}
      <tr className="hover:bg-surface-container-lowest transition-colors">
      <td className="py-4 px-6 text-center text-on-surface-variant">3</td>
      <td className="py-4 px-6 text-center">
      <div className="w-[34px] h-[34px] bg-surface-container rounded flex items-center justify-center mx-auto">
      <img alt="Icon" className="w-5 h-5 object-contain" data-alt="A simple, minimalist line-art icon of a small pavilion or gazebo, drawn in a dark slate color against a transparent background. The style is highly professional and suitable for an institutional UI." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh7A468eIIwXyqrw-dbIoEJVvClxvOyN0b49r3h6Si40ze_tL7JLc_3_GfjnerFhiciazmbPQvz7cQRvIXmd-9qRlduAL6GD854CWQSBAwyvLvVSzKoOcw6DNvKaFDXj8wkZKL7a2Vp3SN26wOiceL1W_xbbgJbFKZfDT6yjPv5BQyA7pm4KJRgK6E-CD69s4y-szY5wv7UTWi8c_YW0cdOxhJ1sQ4tOANp5WIrQKOEDcyjZbAUSVuSQzCuA1GaC5VZ28MYAfCNEI"/>
      </div>
      </td>
      <td className="py-4 px-6 font-medium text-on-surface">Paviliun Yudistira</td>
      <td className="py-4 px-6 text-on-surface-variant">Yudistira Pavilion</td>
      <td className="py-4 px-6">
      <p className="text-on-surface-variant line-clamp-2">Berada berdekatan dengan Paviliun Bima, paviliun ini memiliki fasilitas lengkap untuk menunjang kegiatan peristirahatan tamu kehormatan.</p>
      </td>
      <td className="py-4 px-6 text-center">
      <div className="flex items-center justify-center gap-2">
      <button className="text-secondary hover:text-primary transition-colors p-1" onClick={() => { document.getElementById('edit-modal').classList.remove('hidden') }}>
      <span className="material-symbols-outlined text-[20px]">edit</span>
      </button>
      <button className="text-error/70 hover:text-error transition-colors p-1">
      <span className="material-symbols-outlined text-[20px]">delete</span>
      </button>
      <button className="text-on-surface-variant hover:text-primary transition-colors p-1">
      <span className="material-symbols-outlined text-[20px]">chevron_right</span>
      </button>
      </div>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      <div className="bg-surface-container-lowest p-4 border-t border-surface-variant flex justify-between items-center text-sm text-on-surface-variant">
      <span>Menampilkan 1-3 dari 8 lokasi</span>
      <div className="flex gap-1">
      <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-container transition-colors disabled:opacity-50">Sebelumnya</button>
      <button className="px-3 py-1 bg-primary text-on-primary rounded">1</button>
      <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-container transition-colors">2</button>
      <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-container transition-colors">3</button>
      <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface-container transition-colors">Selanjutnya</button>
      </div>
      </div>
      </div>
      </div>
      {/* Form Section */}
      </div>
      </div>
      {/* Footer */}
    </div>
  );
}
