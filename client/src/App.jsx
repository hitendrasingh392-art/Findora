import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import ToastContainer from "./components/ui/ToastContainer";
import PublicLayout from "./components/layout/PublicLayout";
import AppLayout from "./components/layout/AppLayout";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import VerifyEmailPage from "./pages/VerifyEmailPage";
import HomeDashboardPage from "./pages/HomeDashboardPage";
import ReportLostPage from "./pages/ReportLostPage";
import ReportFoundPage from "./pages/ReportFoundPage";
import BrowseItemsPage from "./pages/BrowseItemsPage";
import ItemDetailsPage from "./pages/ItemDetailsPage";
import MatchingItemsPage from "./pages/MatchingItemsPage";
import ClaimRequestPage from "./pages/ClaimRequestPage";
import MyListingsPage from "./pages/MyListingsPage";
import MyClaimsPage from "./pages/MyClaimsPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Marketing & Auth Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Route>

              {/* Workspace / Dashboard Routes */}
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<HomeDashboardPage />} />
                <Route path="/report-lost" element={<ReportLostPage />} />
                <Route path="/report-found" element={<ReportFoundPage />} />
                <Route path="/browse" element={<BrowseItemsPage />} />
                <Route path="/items/:id" element={<ItemDetailsPage />} />
                <Route path="/matches" element={<MatchingItemsPage />} />
                <Route path="/claims/new/:itemId" element={<ClaimRequestPage />} />
                <Route path="/my-listings" element={<MyListingsPage />} />
                <Route path="/my-claims" element={<MyClaimsPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
          <ToastContainer />
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
