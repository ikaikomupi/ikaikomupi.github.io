import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
import Navbar from "./components/Navbar";
import { catatHalaman } from "./lib/analytics";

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
  useEffect(() => {
    if (!isAdmin) catatHalaman(pathname);
  }, [pathname, isAdmin]);
  return (
    <>
      <ScrollToTop />
      {!isAdmin && <Navbar />}
      <Suspense fallback={<div className="min-h-screen bg-stone-950" />}>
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
