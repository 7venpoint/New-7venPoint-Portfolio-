import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
const AboutPage = lazy(() => import("./pages/About"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage"));
const TermsOfServicePage = lazy(() => import("./pages/TermsOfServicePage"));
import AIChatBubble from "./components/shared/AIChatBubble";
import ScrollToTop from "./components/shared/ScrollToTop";
import { ContentProvider } from "./context/ContentContext";
const Admin = lazy(() => import("./pages/admin/Admin"));
const Posts = lazy(() => import("./pages/Posts"));
import "./custom.css";

function AppRoutes() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
    <Routes>
      <Route path="/admin/*" element={<Admin />} />
      <Route path="/blog" element={<Posts type="post" />} />
      <Route path="/blog/:slug" element={<Posts type="post" />} />
      <Route path="/p/:slug" element={<Posts type="page" />} />
      <Route index element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/faq" element={<FAQPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-of-service" element={<TermsOfServicePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  );
}

function App() {
  return (
      <ContentProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary relative flex flex-col">
            <Toaster position="top-right" expand={false} richColors />
            <Navbar />
            <main className="flex-grow pt-0">
              <AppRoutes />
            </main>
            <Footer />
            <AIChatBubble />
          </div>
        </Router>
      </ContentProvider>
  );
}

export default App;