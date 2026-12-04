import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import Navbar from "./components/Navbar";
import { catatHalaman } from "./lib/analytics";
import { useJudulRute } from "./lib/judul";

// Pindah halaman lewat link: mulai dari atas. Tombol Back/Forward (POP): biarkan browser
// mengembalikan posisi gulir, supaya posisi baca di daftar tidak hilang.
function ScrollToTop() {
  const { pathname } = useLocation();
  const jenis = useNavigationType();
  useEffect(() => {
    if (jenis !== "POP") window.scrollTo(0, 0);
  }, [pathname, jenis]);
  return null;
}

// Tampil sebentar saat kode halaman diunduh. Ikut tema (bukan hitam pekat di mode terang).
function Memuat() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ika-bg pt-16" role="status" aria-live="polite">
      <span className="h-6 w-6 animate-spin rounded-full border-2 border-ika-line border-t-ika-oranye" aria-hidden="true" />
      <span className="sr-only">Memuat halaman…</span>
    </div>
  );
}

const LandingPage = lazy(() => import("./components/LandingPage"));
const Directory = lazy(() => import("./components/Directory"));
const ProfilePage = lazy(() => import("./components/ProfilePage"));
const RegisterForm = lazy(() => import("./components/RegisterForm"));
const TentangPage = lazy(() => import("./components/TentangPage"));
const PublikasiPage = lazy(() => import("./components/PublikasiPage"));
const AkreditasiPage = lazy(() => import("./components/AkreditasiPage"));
const OrgPage = lazy(() => import("./components/OrgPage"));
const CecepPage = lazy(() => import("./components/CecepPage"));
const Admin = lazy(() => import("./components/Admin"));
const Events = lazy(() => import("./components/Events"));
const SetelahToga = lazy(() => import("./components/SetelahToga"));
const PostPage = lazy(() => import("./components/PostPage"));
const KarirPage = lazy(() => import("./components/KarirPage"));
const AdArtPage = lazy(() => import("./components/AdArtPage"));
const CpnsPage = lazy(() => import("./components/CpnsPage"));
const TtdPage = lazy(() => import("./components/TtdPage"));
const NotFound = lazy(() => import("./components/NotFound"));

function Layout() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");
  useJudulRute(pathname);
  useEffect(() => {
    if (!isAdmin) catatHalaman(pathname);
  }, [pathname, isAdmin]);
  return (
    <>
      <ScrollToTop />
      {!isAdmin && <Navbar />}
      <Suspense fallback={<Memuat />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/tentang" element={<TentangPage />} />
          <Route path="/publikasi" element={<PublikasiPage />} />
          <Route path="/akreditasi" element={<AkreditasiPage />} />
          <Route path="/organisasi" element={<OrgPage />} />
          <Route path="/calon-ketua" element={<CecepPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/events" element={<Events />} />
          <Route path="/setelah-toga" element={<SetelahToga />} />
          <Route path="/setelah-toga/:slug" element={<PostPage />} />
          <Route path="/karir" element={<KarirPage />} />
          <Route path="/ad-art" element={<AdArtPage />} />
          <Route path="/cpns/*" element={<CpnsPage />} />
          <Route path="/ttd/*" element={<TtdPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
