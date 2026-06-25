import { useNavigate } from "react-router-dom";

export default function GaleriDetailGedung() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Canvas */}
      <div className="mb-8">
        <h2 className="text-[22px] font-bold text-[#1A1A1A] leading-tight mb-2">
          Gedung Induk
        </h2>
        <p className="text-[13px] text-[#6B7280] text-body-sm flex items-center space-x-2">
          <span className="">12 foto</span>
          <span className="">·</span>
          <span className="flex items-center">
            <span className="material-symbols-outlined text-[16px] mr-1">
              drag_indicator
            </span>{" "}
            Seret untuk mengubah urutan tampilan.
          </span>
        </p>
      </div>
      {/* Photo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Tile 1 */}
        <div className="group bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow relative">
          <div className="h-[170px] bg-surface-variant relative">
            <img
              className="w-full h-full object-cover"
              data-alt="A majestic wide shot of the historical Gedung Induk building at Cipanas Palace during golden hour, pristine white colonial architecture, lush green manicured lawns, serene and authoritative atmosphere."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkeP5bGdK5ZxE-jjT-lZmdc6xnYTG4-e0YqGQnwJLLvy8o3ZuAjX_-rTX2wbO2HubXG698LNdSIbrLBbzeTa_qcL85rcORSkz6vJL9WArOTc1Yx2D_WRx3V400DavjqQdyW1RHkzgkSTiB3_MUAx7EUnc81q4iLRy6s_VAautlqmOuxCVFlW0c5mNsKOiyAgdWaTv1KiHa5--ejzwrpRtYEBHiguBRz7hKK3cljTWKJF2Q5-fto2HWtFMkBhmbm69hughk7se9l_8"
            />
            <div className="absolute top-2 left-2 bg-surface-container-lowest/80 backdrop-blur-sm p-1 rounded cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-on-surface-variant">
                drag_handle
              </span>
            </div>
          </div>
          <div className="p-3 flex justify-between items-center border-t border-outline-variant bg-surface-container-lowest">
            <span className="text-on-surface-variant font-label-sm text-label-sm">
              12 Jun 2024
            </span>
            <div className="flex space-x-2">
              <button className="text-tertiary hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[20px]">
                  visibility
                </span>
              </button>
              <button className="text-tertiary hover:text-error transition-colors">
                <span className="material-symbols-outlined text-[20px]">
                  delete
                </span>
              </button>
            </div>
          </div>
        </div>
        {/* Tile 2 */}
        <div className="group bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow relative">
          <div className="h-[170px] bg-surface-variant relative">
            <img
              className="w-full h-full object-cover"
              data-alt="Interior view of the main hall in Gedung Induk, Cipanas Palace, featuring elegant classical furniture, polished wooden floors, large windows letting in bright natural light, formal and prestigious aesthetic."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtrPLEFGyJfyp5D8TpYiFSrH8ruFx8UtPkQMLPQRHOWT2Wh4qTfaEH3ql15fp9TZXZu_PFM3IIr7ZAnsSO9RG5NuDus66ppk2s5pAiSyB6NUFeQF-LyK-SbCyYoRQOjaSntosvnpCiXh8vi-TylQ8YdQWZYRoRlA4_Y2D0vAF096Cbfdmvyt1Q3tsGpcu5BWgyAbWlovycEEDcg76zxX6jvr_IX6VeLjLS3ivsgem07fo7dydkyd9bAwFfltzqkd0mpocxqfbJk64"
            />
            <div className="absolute top-2 left-2 bg-surface-container-lowest/80 backdrop-blur-sm p-1 rounded cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-on-surface-variant">
                drag_handle
              </span>
            </div>
          </div>
          <div className="p-3 flex justify-between items-center border-t border-outline-variant bg-surface-container-lowest">
            <span className="text-on-surface-variant font-label-sm text-label-sm">
              12 Jun 2024
            </span>
            <div className="flex space-x-2">
              <button className="text-tertiary hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[20px]">
                  visibility
                </span>
              </button>
              <button className="text-tertiary hover:text-error transition-colors">
                <span className="material-symbols-outlined text-[20px]">
                  delete
                </span>
              </button>
            </div>
          </div>
        </div>
        {/* Tile 3 */}
        <div className="group bg-surface-container-lowest rounded-lg border border-outline-variant overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-md transition-shadow relative">
          <div className="h-[170px] bg-surface-variant relative">
            <img
              className="w-full h-full object-cover"
              data-alt="Close up architectural detail of a classical white pillar at Gedung Induk Cipanas Palace, sharp shadows, bright clear day, emphasizing the institutional heritage and clean modern classicism."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-_Fa04vulmFNdxJhIcgjO-k_30jxCkKFHVDK7SiS4UIimh1uzDjelhAck4rOC1lUCPoegdZDyn31BqlvP-7Iga97MB6QP8Xjf4B5QJEPb18JUcAiQRK5buxuKFu9ZKbSTjtVPes61cgZYig27fncAGZG_B69Oma6TDATi9zWHjA7hC5UNBv8HyQ31QMzYOwSsA7FJ4XRFrKIO7l9zP3wsapnMDdl5oMwkOHrMHyKSkl8IRN-tC-YKn4TK-vMUcCDsYYSX13wGM8o"
            />
            <div className="absolute top-2 left-2 bg-surface-container-lowest/80 backdrop-blur-sm p-1 rounded cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-on-surface-variant">
                drag_handle
              </span>
            </div>
          </div>
          <div className="p-3 flex justify-between items-center border-t border-outline-variant bg-surface-container-lowest">
            <span className="text-on-surface-variant font-label-sm text-label-sm">
              10 Jun 2024
            </span>
            <div className="flex space-x-2">
              <button className="text-tertiary hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[20px]">
                  visibility
                </span>
              </button>
              <button className="text-tertiary hover:text-error transition-colors">
                <span className="material-symbols-outlined text-[20px]">
                  delete
                </span>
              </button>
            </div>
          </div>
        </div>
        {/* Upload Tile */}
        <button className="bg-surface-bright border-2 border-dashed border-primary-container/50 rounded-lg flex flex-col items-center justify-center hover:bg-surface-container-low transition-colors hover:border-primary-container group min-h-[220px]">
          <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-primary-container text-3xl">
              add
            </span>
          </div>
          <span className="text-[13px] text-[#6B7280] text-body-sm group-hover:text-primary transition-colors">
            Upload Foto
          </span>
        </button>
      </div>
    </div>
  );
}
