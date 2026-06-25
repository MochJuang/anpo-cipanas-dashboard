import { useNavigate } from "react-router-dom";

export default function Galeri() {
  const navigate = useNavigate();

  return (
    <div className="p-6 md:p-8">
      {/* Main Canvas */}
      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-[22px] font-bold text-[#1A1A1A] leading-tight">
            Album &amp; Galeri
          </h2>
          <p className="text-[13px] text-[#6B7280] mt-1">
            Kelola koleksi foto dan dokumentasi kegiatan Istana Kepresidenan
            Cipanas.
          </p>
        </div>
        <button onClick={() => navigate('/galeri/tambah')} className="bg-primary-container text-on-primary font-label-md text-label-md px-6 py-3 rounded hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors shadow-[0px_4px_16px_rgba(0,0,0,0.06)] flex items-center gap-2">
          <span className="material-symbols-outlined">add</span>
          Tambah Album
        </button>
      </div>
      {/* Bento Grid / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A wide architectural shot of the main building of Istana Kepresidenan Cipanas in bright daylight, surrounded by manicured green lawns and tall trees. The aesthetic is institutional, clean, and prestigious."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDW7cXHD0e3Hna4hgP8SHw5MzsT6xUstGQkvlQp72UxeLyt648ZnDoTsLTbcfS3DhFRBxSSlSLQp8KYl5ikDq22ktWsN4mgYafvMxut3Dc8GD110I9SjADyQdL7Fv0O5IdkGDzH2-EleQ_3DSkFqRJsiEUp8S47AhMDvRuKkGvIu5ojTF4LEEOPJ_hj03pgPWzabCHv0DgARVqIQgTysliizvD5cCca4iTnBiQF5QE8BYnM1w_4xBWZ3xRlfFbk93J1UJamDigJADo"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              12 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Bangunan Utama
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">Main Building</p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 2 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A lush, expansive view of the botanical gardens within the Cipanas Presidential Palace grounds, featuring a variety of exotic plants and a well-maintained walking path under dappled sunlight. Institutional and serene aesthetic."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRO3Qrk3MY-APSyweZlaeadIjL1MhU4CZSWuqufjE0RQhD6QTlVbHc1TnZLj4W0NP21FySNbRv_G99vOTKkZKgjbAwW0nfnH_VWsrf3a4KFRQCO5Myq52KhE7VivYY7EJLTsPsiS21OZbW4Z1yzLe6awO7AnNVxBNTA9su7OOLfDrc80Epkq8SPSO9F4lpG6lzb31GZ-SFEtZrkInyPTjHxeJwnKZChmaM2O_VqGJUHH9YPL9Ms5BCSdYeOVrIMoN9KGXHnrkJykY"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              24 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Kebun Raya Hutan
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  Botanical Forest
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 3 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="Interior shot of a grand state dining room at the Cipanas Palace, featuring a long polished wood table, high-backed chairs, and ornate chandeliers. The lighting is warm and the mood is highly formal and prestigious."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAheH0pYbxZgKfmGOoBG9mlmplCuBGPSebx_ZEECG_56DIVtGG-opLCAvbB6ejxs6aHB5NT9Ls_Bw9uSPpBw6-P1ysRRR842MOMwNPwjMyCjNq3Ff3ZKB0OUqQnK9okMS2crNAm7ui45lEVG2icP0uuy_36cYhObfcdagscsPINA8Wfl8KRkMi-Ez9nPkAKXty6uSalTHQ_a20UaghB50QUbWnPWu0FMAD4--HSE-kiQJkZyriZKwa7irVkUYYQgHcAZjHAZOeErWc"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              8 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Ruang Makan Kenegaraan
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  State Dining Room
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 4 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A historic collection of presidential artifacts displayed in glass cases within a museum room of the palace. Soft museum lighting highlights the details of the items, maintaining an institutional, heritage-focused aesthetic."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOC71oAE6crb2nDU5hceK3iel_it5b-UeTlQZQac6A2MTw4ggw3REa8rLdfs6kBNlmvcQ51InDgZMV_VlQHNKkHcYinO9pQ1bTc3ZLUlSB12dWpt6zaCLyasi-ARoQXmdgK2tqmpdxlbFlvt48n42KudNbce3QH8ho5lz2bEt3TXx1Vf76mwdF4Wa56mT3EfhzCUyHDifIzXVwfDjSdmRhSvJCob6iCqvkGFJcAQblqlptdo4Og_eLMdgSRCPyLkiAfEmyG4fdbZQ"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              45 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Koleksi Museum
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  Museum Collection
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 5 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A photo showing a formal meeting room with a large oval table, leather chairs, and national flags in the background. The aesthetic is clean, authoritative, and fitting for a presidential palace meeting space."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLd1tys3B4TBG5SBTF6mC4LjzIBYrGW0R1OjX7MmN0xMLq5Z_2LGKwAgVSBJk0UPoS9ItakKE_mz9MKmVva4jIZDTU1moflo8a6qtA1KS4DnXqo1N0akjG4_UNZDLvsk4TRjHOghJLdXUBO_kMlUZzpSRds4ZaPcx8JXq8uTcPXfHI2F7JnzG_gqMrWGscq1jNsRyHM3EYYMrHh_NbBvv1IuRtmjQ5NC2FA-AXpXHPBvl-7NfEY7mvs2c-OhO2rIMMkfEuULXde1Y"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              15 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Ruang Pertemuan
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">Meeting Room</p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 6 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="An exterior view of the guest pavilions at the palace, featuring traditional Indonesian architectural elements mixed with colonial style, set against a backdrop of mountains and clear blue sky."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBniAPmZttT5qzXCerKI3eZx5nvQOK5psL2onXACCmVa390Az6ptyYlZcmMp09cBRG-OTQcGhMK6fMLhg1bB-pfepPKyGRrXCP2GJYxfDfPcgUi4nIqrZs-gF5_zwFhtvXhyaG4FEdXBZA1BIBY2PmS4yqTUJU4d-_4jKtEwVaege5HN2Bxxlu7in55DjTSEr-ExzYUD6TMYaTLD_Vp1qI0gnHZx5BOweipCurhTb_0p9SQlvRDmmsIRQOnRPL5nRG09Ce7VSTm7mA"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              32 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Paviliun Tamu
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  Guest Pavilions
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 7 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A detailed shot of the natural hot spring pool located within the palace grounds, showing clear water, stone borders, and lush surrounding vegetation. Calm and serene mood."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhqUsXniN__QgjhNFebu2CI-TxEOa0ytJUlH8MRH3MHPgX2jxLmFw71AC5ZRJxMZJ7Rpy48NPuCIHd2lqT6srno1s9Ugg4z_90BL9aRVEdcjk5DOcmsVrmt9WJL3o5l6-RHOO9Xrxb5IJvSzVmR3RgvPtQ_1B-BbUgqqZuPFeKEN6wXw59OM-iue8hBtDuJKL5Gu6-dO6AVRLZ00wLLDhIISROxItrgBbts2x8zmH8Ht9WXOd73yhfZIWPKeJuXHEoSqy8wtNziFs"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              10 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Pemandian Air Panas
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  Hot Spring Pool
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 8 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A wide shot capturing an official state ceremony at the palace courtyard, with uniformed guards standing at attention and dignitaries present. High-end institutional and authoritative aesthetic."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAL9cqI8aRVbSR2szBKFufsgGqrOQOcF3aZrp5fEkQlffxfLBIT5g8JRChj-U6h_mi84qX6ORRtibBIN--eXpiNu-E6b40O2zMSnqvvA0rEmRUOwfqiGoVJ1E7mP4ybXm1CRYwJJuQOJj0c_C99TFtD1OhKcYl6lGoLIBjPRRT0yuRtfdRHJznzXVVvLq8VbG8nE93XYkcmLFfYwJk27hAXfWNideuhXAsyff_wDnGicqAzzCATHlIhzml7B5_aH9oll-CFnJJm4Wo"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              56 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Upacara Kenegaraan
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  State Ceremonies
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 9 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A beautifully composed photograph of a historical painting hanging in a dimly lit, elegant corridor of the palace, highlighting the rich cultural heritage and art collection."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoJ3suY6WvQ9HpV1ct7UXShA0fEQXehQmHdvYECO9u7dYHUaXkr_D8wqNVhZQWeqtNmjdhBlvFXpqD7vq-KbcXFEpJfNxkd0PDKg0eDGG7puw5qu44wGsdM_LWhuQGxgnFcEEd5WSIABpQVS3z7zjjZiYP7zv-R170Faq1w887c9sTKucY2E96yfppiKH88ZmA8tBGurXvLRCv-pu3dZMXT2JbQao7XGvu08zLODO1rwC8LlKykmTtPmctnCSgC2yevnbYN29Pz6Q"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              21 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Koleksi Lukisan
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  Painting Collection
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 10 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A photo showing a group of official visitors taking a guided tour through the manicured grounds of the palace, emphasizing the public engagement and educational aspect of the institution."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjeGL4NpIDZJTJ0kwT0k8v-iAfOHItetKHcoYIeT72DmV3uoh27KrWemgCoS4EXlZf_gZYKlD8yMfL35_oowrYfStqZlogPlOvT2gN1VEQgD7n2MnwwJ1OoenCnwyGCqUwRi8Li7CmHoKzJ3iJhVYPtZwKkA13dnWMFm2MHtSEtngzyFWKeeHDNPuU9qs0RqwCrMgSxkpdPp0FJXIHY0MvlCy7Zzb4j9vw6Ql1VTyvt-e5frqRrjJTgmXPc7nbutCfBnsofRVMjC4"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              89 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Kunjungan Resmi
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  Official Visits
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 11 */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_16px_rgba(0,0,0,0.06)] overflow-hidden border border-surface-container-highest group">
          <div className="relative h-[155px] w-full">
            <img
              className="w-full h-full object-cover"
              data-alt="A close-up shot of the intricate wood carvings and architectural details found on the doors of a heritage building within the palace complex, showcasing craftsmanship and historical value."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgkTZQyUmypzbfcs7_7bxRE4rDxDRiKMdJgcciavB_pVNzQU6FYNdGS-uZ94PYxXsxN3wqJ4g86b1TWkCGZhZtPsmnOEu9xI0t0FwPdtiBzNc5iRXCHlyyAEUh2LuetR8G7dJRKflQeI4tC-Ho0aAd3u7XfjdhlSNYwPNBjRrcLR09Mp02ADsE1XhOaWZBsco30rYxS-VBzWzpq0n5eX_FYRGSZJI9OuD70-UtNyTV4q5Zn1FcYX2oNKmi8nXe2BltdI_u86ZAN9w"
            />
            <div className="absolute top-3 right-3 bg-primary-container text-on-primary font-label-sm text-label-sm px-2 py-1 rounded shadow-sm">
              18 Foto
            </div>
          </div>
          <div className="p-5 flex flex-col h-[calc(100%-155px)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-body-lg text-body-lg font-bold text-on-background leading-tight">
                  Detail Arsitektur
                </h3>
                <p className="text-[13px] text-[#6B7280] mt-1">
                  Architectural Details
                </p>
              </div>
            </div>
            <div className="mt-auto flex items-center gap-3 pt-4 border-t border-surface-container-highest">
              <button onClick={() => navigate('/galeri/gedung')} className="bg-primary-container text-on-primary px-4 py-2 rounded font-label-md text-label-md flex-1 hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors text-center">
                Lihat Foto
              </button>
              <button className="border border-primary-container text-primary-container px-4 py-2 rounded font-label-md text-label-md hover:bg-surface-container transition-colors text-center">
                Upload
              </button>
              <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded hover:bg-surface-container">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <button className="text-error hover:bg-error-container hover:text-on-error-container transition-colors p-2 rounded">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
        {/* Card 12 - Placeholder */}
        <button onClick={() => navigate('/galeri/tambah')} className="bg-transparent rounded-xl border-2 border-dashed border-primary-container/50 hover:bg-primary/5 hover:border-primary transition-colors min-h-[290px] flex flex-col items-center justify-center text-on-surface-variant hover:text-primary group">
          <span className="material-symbols-outlined text-[48px] text-primary-container group-hover:text-primary mb-4 transition-colors">
            add_circle
          </span>
          <span className="font-h3 text-h3 font-bold">Tambah Album</span>
          <span className="font-body-sm text-body-sm mt-2 opacity-70">
            Buat koleksi galeri baru
          </span>
        </button>
      </div>
      {/* Footer */}
    </div>
  );
}
