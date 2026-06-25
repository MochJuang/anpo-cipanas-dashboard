import { useNavigate } from "react-router-dom";

export default function Banner() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Page Content Canvas */}
      {/* Dashboard Controls */}
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h3 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">
            Daftar Banner Aktif
          </h3>
          <p className="text-on-surface-variant mt-1">
            Gunakan drag-and-drop untuk mengatur urutan tampilan pada unit
            kiosk.
          </p>
        </div>
      </div>
      {/* Bento-Style Grid for Banner Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6" id="banner-list">
        {/* Banner Item 1 (Active) */}
        <div className="banner-card bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant p-4 flex flex-col md:flex-row gap-6 hover:shadow-md transition-all duration-300 relative">
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors">
              <span className="material-symbols-outlined">edit</span>
            </button>
            <button className="p-2 text-error hover:bg-error/5 rounded-lg transition-colors">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
          <div className="drag-handle absolute -left-3 top-1/2 -translate-y-1/2 opacity-0 transition-opacity cursor-grab">
            <span className="material-symbols-outlined text-outline-variant">
              drag_indicator
            </span>
          </div>
          <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden bg-surface-container-high flex-shrink-0">
            <img
              className="w-full h-full object-cover"
              data-alt="A grand panoramic photograph of the Istana Cipanas main building, capturing its colonial architecture under a soft morning sun. The lush green lawns in the foreground and the misty Gede Pangrango mountains in the distance create a majestic and serene atmosphere. Professional travel photography style."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4T71Puj_fEJPhmXzFbbYD9XnkLh-umfagmNZusOr-UTHgFRgjIANPwCans59UkRQJGlEDH5g3cpmN9026-U9bthGPCwoc8PZO4L7KUpnmHEaG-WfzcaO-1A8_YpuW0lP0KirbSPRfnOfqeggcMSLhO23dhYZOjb7E7SGmta6ExbQaaIs3UUMq49HzsmyLg8RYpJQta59RaGBEGvQmW7qC19ldf6F5XZ38EVx-yXdy1t8pomcFDfV8L0ZpLMOtoWiIYs4zsjyfgbQ"
            />
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-primary-container/20 text-primary px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">
                  SLIDE 01
                </span>
                <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">
                  AKTIF
                </span>
              </div>
              <h4 className="font-h3 text-h3 text-on-surface text-lg">
                Selamat Datang di Istana Cipanas
              </h4>
              <p className="text-[13px] text-[#6B7280] mt-1 line-clamp-1">
                Banner utama untuk menyambut pengunjung di lobi utama.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-outline-variant pt-3">
              <div className="flex items-center gap-4 text-on-surface-variant text-sm">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    calendar_today
                  </span>{" "}
                  12 Okt 2024
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    visibility
                  </span>{" "}
                  1.2k tayangan
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-outline">SORT: 1</span>
                <div className="flex flex-col">
                  <button className="material-symbols-outlined text-sm leading-none hover:text-primary">
                    expand_less
                  </button>
                  <button className="material-symbols-outlined text-sm leading-none hover:text-primary">
                    expand_more
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Banner Item 2 (Active) */}
        <div className="banner-card bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant p-4 flex flex-col md:flex-row gap-6 hover:shadow-md transition-all duration-300 relative">
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors">
              <span className="material-symbols-outlined">edit</span>
            </button>
            <button className="p-2 text-error hover:bg-error/5 rounded-lg transition-colors">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
          <div className="drag-handle absolute -left-3 top-1/2 -translate-y-1/2 opacity-0 transition-opacity cursor-grab">
            <span className="material-symbols-outlined text-outline-variant">
              drag_indicator
            </span>
          </div>
          <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden bg-surface-container-high flex-shrink-0">
            <img
              className="w-full h-full object-cover"
              data-alt="Close-up artistic shot of historical artifacts inside the Cipanas Palace museum. Detailed gold embroidery on old flags, ancient carved wooden chests, and soft warm lighting highlighting the textures and rich history. Cinematic museum photography with shallow depth of field."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB96mRvB0ElWYC2PJbSB2kTfFxi5MU6uoLr89-sb0tssoU5oOM-hQhtc93Ln91b4usF_VUTJqnkXBmnIjBbfF3rLoj_vogwEZauMCzZ_ClYArp0fV3dSY7smwDT6BFYdbqQdZvCJpLmPaR_ylSRR7ej4lih9uBQzCI8WHEHd2qcKbzq6DHV60od6r_bj6cUuqfCXqjq3flwOWWYfYFms6z3KQlXvc1Gb0nVdRHEdN2CDta7Wi3Ct1tGq1IVmIbQPrcv_Delx3WrpGo"
            />
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-primary-container/20 text-primary px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">
                  SLIDE 02
                </span>
                <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">
                  AKTIF
                </span>
              </div>
              <h4 className="font-h3 text-h3 text-on-surface text-lg">
                Eksplorasi Sejarah Nusantara
              </h4>
              <p className="text-[13px] text-[#6B7280] mt-1 line-clamp-1">
                Promosi area museum dan koleksi lukisan kepresidenan.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-outline-variant pt-3">
              <div className="flex items-center gap-4 text-on-surface-variant text-sm">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    calendar_today
                  </span>{" "}
                  15 Okt 2024
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    visibility
                  </span>{" "}
                  850 tayangan
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-outline">SORT: 2</span>
                <div className="flex flex-col">
                  <button className="material-symbols-outlined text-sm leading-none hover:text-primary">
                    expand_less
                  </button>
                  <button className="material-symbols-outlined text-sm leading-none hover:text-primary">
                    expand_more
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Banner Item 3 (Inactive) */}
        <div className="banner-card bg-surface-container rounded-xl shadow-sm border border-outline-variant p-4 flex flex-col md:flex-row gap-6 opacity-80 hover:shadow-md transition-all duration-300 relative">
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors">
              <span className="material-symbols-outlined">edit</span>
            </button>
            <button className="p-2 text-error hover:bg-error/5 rounded-lg transition-colors">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
          <div className="drag-handle absolute -left-3 top-1/2 -translate-y-1/2 opacity-0 transition-opacity cursor-grab">
            <span className="material-symbols-outlined text-outline-variant">
              drag_indicator
            </span>
          </div>
          <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden bg-surface-container-high flex-shrink-0 grayscale">
            <img
              className="w-full h-full object-cover"
              data-alt="A group of smiling families participating in a guided tour through the sprawling botanical gardens of Istana Cipanas. The scene is bright and cheerful, with vibrant tropical flowers and ancient trees. The lighting is sunny and optimistic, reflecting a high-quality community event vibe."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAH-6w_SKTnx6S_b_wPLY6HC-UMqUqT9DYOTc9hM8x5lw60rCDcRoVOcH0uJG9wgGNA8iH96otPJqRBlUM5HRyPTA1KM9kexUDveN8MNy67RYby4439kfyiA1ztt_milDlEUggjwSCi5lIXcmsAzCvGpl9S9HZ_UenUFY7mC4Jf3Esz6HUNobrsYNfwV-GtZW3qrXvZ_VMzBJCFteorFFl2UCdfNu-yd_bJoTt-bWrL6GiZdj1jimRSlF2uK1WdfH9P2Ddqo73H3Hs"
            />
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-surface-container-highest text-on-surface-variant px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">
                  OFFLINE
                </span>
                <span className="bg-surface-variant text-on-surface-variant px-2 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase">
                  NON-AKTIF
                </span>
              </div>
              <h4 className="font-h3 text-h3 text-on-surface text-lg">
                Pendaftaran Kunjungan Grup
              </h4>
              <p className="text-[13px] text-[#6B7280] mt-1 line-clamp-1">
                Banner musiman untuk pendaftaran kunjungan kolektif sekolah.
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-outline-variant pt-3">
              <div className="flex items-center gap-4 text-on-surface-variant text-sm">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    calendar_today
                  </span>{" "}
                  01 Sep 2024
                </span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">
                    visibility
                  </span>{" "}
                  3.1k tayangan
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-outline">SORT: 3</span>
                <div className="flex flex-col">
                  <button className="material-symbols-outlined text-sm leading-none hover:text-primary">
                    expand_less
                  </button>
                  <button className="material-symbols-outlined text-sm leading-none hover:text-primary">
                    expand_more
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Empty State/Placeholder for Adding */}
        <div className="group border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
          <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <span className="material-symbols-outlined text-primary text-4xl">
              add
            </span>
          </div>
          <p className="font-h3 text-h3 text-on-surface-variant mt-4 text-lg">
            Tambah Banner Baru
          </p>
          <p className="text-outline text-sm text-center max-w-xs mt-2">
            Format yang disarankan: JPG, PNG (1920 x 1080px) maksimal 5MB.
          </p>
        </div>
      </div>
      {/* Quick Insights / Statistics Bento Section */}
    </div>
  );
}
