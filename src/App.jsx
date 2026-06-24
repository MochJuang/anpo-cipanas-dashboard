import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';

import BukuTamu from './pages/BukuTamu';
import BukuTamuTambah from './pages/BukuTamuTambah';
import Pemandu from './pages/Pemandu';
import PemanduDetail from './pages/PemanduDetail';
import PemanduForm from './pages/PemanduForm';
import Penilaian from './pages/Penilaian';
import PenilaianForm from './pages/PenilaianForm';
import Kuesioner from './pages/Kuesioner';
import KuesionerForm from './pages/KuesionerForm';
import KuesionerJawaban from './pages/KuesionerJawaban';
import Pertanyaan from './pages/Pertanyaan';
import Galeri from './pages/Galeri';
import GaleriDetailGedung from './pages/GaleriDetailGedung';
import GaleriTambah from './pages/GaleriTambah';
import SejarahProfil from './pages/SejarahProfil';
import Banner from './pages/Banner';
import TataTertib from './pages/TataTertib';
import TentangIstana from './pages/TentangIstana';
import MediaSosial from './pages/MediaSosial';
import PengaturanSistem from './pages/PengaturanSistem';
import Pengguna from './pages/Pengguna';
import CadanganLog from './pages/CadanganLog';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/buku-tamu" element={<BukuTamu />} />
          <Route path="/buku-tamu/tambah" element={<BukuTamuTambah />} />
          <Route path="/pemandu" element={<Pemandu />} />
          <Route path="/pemandu/detail" element={<PemanduDetail />} />
          <Route path="/pemandu/form" element={<PemanduForm />} />
          <Route path="/penilaian" element={<Penilaian />} />
          <Route path="/penilaian/form" element={<PenilaianForm />} />
          <Route path="/kuesioner" element={<Kuesioner />} />
          <Route path="/kuesioner/form" element={<KuesionerForm />} />
          <Route path="/kuesioner/jawaban" element={<KuesionerJawaban />} />
          <Route path="/pertanyaan" element={<Pertanyaan />} />
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/galeri/gedung" element={<GaleriDetailGedung />} />
          <Route path="/galeri/tambah" element={<GaleriTambah />} />
          <Route path="/sejarah-profil" element={<SejarahProfil />} />
          <Route path="/banner" element={<Banner />} />
          <Route path="/tata-tertib" element={<TataTertib />} />
          <Route path="/tentang-istana" element={<TentangIstana />} />
          <Route path="/media-sosial" element={<MediaSosial />} />
          <Route path="/pengaturan-sistem" element={<PengaturanSistem />} />
          <Route path="/pengguna" element={<Pengguna />} />
          <Route path="/cadangan-log" element={<CadanganLog />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
