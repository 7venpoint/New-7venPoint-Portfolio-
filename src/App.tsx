import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import FAQPage from "./pages/FAQPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import AIChatBubble from "./components/shared/AIChatBubble";
import ScrollToTop from "./components/shared/ScrollToTop";
import { ContentProvider } from "./context/ContentContext";
import Admin from "./pages/admin/Admin";
import Posts from "./pages/Posts";
import "./custom.css";

function AppRoutes() {
  return (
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