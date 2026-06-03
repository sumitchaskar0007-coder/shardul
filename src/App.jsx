import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Layout Components
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import FloatingEnquiryButton from "./components/FloatingEnquiryButton.jsx";
import EnquiryModal from "./components/EnquiryModal.jsx";
import ProtectedRoute from "./components/ProtectedRoute";

// ================= PUBLIC PAGES =================
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

// Education
import Institution from "./pages/Institutions.jsx";
import Achievements from "./pages/Achievements.jsx";
import Life from "./pages/Life.jsx";
// Leadership
import LeadershipRoles from "./pages/LeadershipRoles.jsx";
import LeadershipVision from "./pages/LeadershipVision.jsx";

// Initiatives
import SocialInitiatives from "./pages/SocialInitiatives.jsx";
import YouthPrograms from "./pages/YouthPrograms.jsx";

// More
import Awards from "./pages/Awards.jsx";
import Gallery from "./pages/Gallery.jsx";
import Video from './pages/Video';
import MediaPress from "./pages/MediaPress.jsx";
// Other
import Udan from "./pages/Udan.jsx";
import NotFound from "./pages/NotFound.jsx";
import ScrollToTop from "./components/ScrollToTop";
// ================= ADMIN PAGES =================
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import GalleryAdmin from "./pages/admin/GalleryAdmin.jsx";
import AnnouncementAdmin from "./pages/admin/AnnouncementAdmin.jsx";
import CareerAdmin from "./pages/admin/CareerAdmin.jsx";
import VideoAdmin from './pages/admin/VideoAdmin';
import Blog from './pages/Blog.jsx';
import BlogDetails from './pages/BlogDetails.jsx';
import BlogAdmin from './pages/admin/BlogAdmin.jsx';
export default function App() {
  // const [enquiryOpen, setEnquiryOpen] = React.useState(false);

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
         <ScrollToTop />

        {/* HEADER */}
        <Header />

        {/* MAIN CONTENT */}
        <main className="flex-1">
          <Routes>

            {/* ===== PUBLIC ROUTES ===== */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            {/* Education */}
            <Route path="/education/institution" element={<Institution />} />
            <Route path="/education/achievements" element={<Achievements />} />
            <Route path="/life" element={<Life />} />
            {/* Leadership */}
            <Route path="/leadership/roles" element={<LeadershipRoles />} />
            <Route path="/leadership/vision" element={<LeadershipVision />} />

            {/* Initiatives */}
            <Route path="/initiatives/social" element={<SocialInitiatives />} />
            <Route path="/initiatives/youth" element={<YouthPrograms />} />
            <Route path="/blog" element={<Blog />} />
<Route path="/blog/:id" element={<BlogDetails />} />


            {/* More */}
            <Route path="/awards" element={<Awards />} />
            <Route path="/gallery" element={<Gallery />} />
             <Route path="/videos" element={<Video />} />
            <Route path="/media/press" element={<MediaPress />} />

            {/* Contact */}
            <Route path="/contact" element={<Contact />} />

            {/* Dynamic */}
            <Route path="/udan/:id" element={<Udan />} />

            {/* ===== ADMIN ROUTES ===== */}
            <Route path="/admin/login" element={<AdminLogin />} />

            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/gallery"
              element={
                <ProtectedRoute>
                  <GalleryAdmin />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/announcements"
              element={
                <ProtectedRoute>
                  <AnnouncementAdmin />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/careers"
              element={
                <ProtectedRoute>
                  <CareerAdmin />
                </ProtectedRoute>
              }
            />
             <Route
              path="/admin/blogs"
              element={
                <ProtectedRoute>
                  <BlogAdmin />
                </ProtectedRoute>
              }
            />
                  <Route path="/admin/videos" element={
        <ProtectedRoute>
          <VideoAdmin />
        </ProtectedRoute>
      } />


            {/* Redirects */}
            <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
            <Route path="*" element={<NotFound />} />

          </Routes>
        </main>

        {/* FOOTER */}
        <Footer />

        {/* FLOATING ENQUIRY */}
       

      </div>
    </AuthProvider>
  );
}
