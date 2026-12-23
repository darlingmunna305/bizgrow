import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'
import { ProtectedRoute } from './components/auth/ProtectedRoute'

const LandingPage = lazy(() => import('./pages/LandingPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const MarketInsightsPage = lazy(() => import('./pages/MarketInsightsPage'))
const PromotionsPublicPage = lazy(() => import('./pages/PromotionsPublicPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const LegalPage = lazy(() => import('./pages/LegalPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const ExplorePage = lazy(() => import('./pages/customer/ExplorePage'))
const BusinessDetailPage = lazy(() => import('./pages/customer/BusinessDetailPage'))
const CustomerDashboard = lazy(() => import('./pages/customer/CustomerDashboard'))
const FavouritesPage = lazy(() => import('./pages/customer/FavouritesPage'))
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const VerifyOtpPage = lazy(() => import('./pages/auth/VerifyOtpPage'))
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'))
const DashboardOverview = lazy(() => import('./pages/owner/DashboardOverview'))
const BusinessProfilePage = lazy(() => import('./pages/owner/BusinessProfilePage'))
const ProductsPage = lazy(() => import('./pages/owner/ProductsPage'))
const PromotionsPage = lazy(() => import('./pages/owner/PromotionsPage'))
const EnquiriesPage = lazy(() => import('./pages/owner/EnquiriesPage'))
const AnalyticsDashboard = lazy(() => import('./pages/owner/AnalyticsDashboard'))
const AIInsightsPage = lazy(() => import('./pages/owner/AIInsightsPage'))
const ReviewsPage = lazy(() => import('./pages/owner/ReviewsPage'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-navy-950">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-4 border-electric-200 border-t-electric-600 animate-spin" />
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Loading BizGrow...
        </p>
      </div>
    </div>
  )
}

export default function App() {
  const initAuth = useAuthStore((s) => s.initAuth)

  useEffect(() => {
    initAuth()
  }, [initAuth])

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          className:
            'dark:bg-navy-800 dark:text-white border border-slate-200 dark:border-navy-700 shadow-lg rounded-xl text-sm',
        }}
      />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/promotions" element={<PromotionsPublicPage />} />
          <Route path="/market-insights" element={<MarketInsightsPage />} />
          <Route path="/business/:id" element={<BusinessDetailPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />

          {/* Auth */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/verify-otp" element={<VerifyOtpPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          {/* Customer & Profile */}
          <Route
            path="/customer"
            element={
              <ProtectedRoute allowedRoles={['customer', 'owner', 'admin']}>
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={['customer', 'owner', 'admin']}>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Business Owner */}
          <Route
            path="/owner"
            element={
              <ProtectedRoute allowedRoles={['owner', 'admin']}>
                <DashboardOverview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/business"
            element={
              <ProtectedRoute allowedRoles={['owner', 'admin']}>
                <BusinessProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/products"
            element={
              <ProtectedRoute allowedRoles={['owner', 'admin']}>
                <ProductsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/promotions"
            element={
              <ProtectedRoute allowedRoles={['owner', 'admin']}>
                <PromotionsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/enquiries"
            element={
              <ProtectedRoute allowedRoles={['owner', 'admin']}>
                <EnquiriesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/analytics"
            element={
              <ProtectedRoute allowedRoles={['owner', 'admin']}>
                <AnalyticsDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/ai-insights"
            element={
              <ProtectedRoute allowedRoles={['owner', 'admin']}>
                <AIInsightsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/reviews"
            element={
              <ProtectedRoute allowedRoles={['owner', 'admin']}>
                <ReviewsPage />
              </ProtectedRoute>
            }
          />

          {/* Admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Informational & Legal */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
