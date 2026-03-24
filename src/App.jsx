import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import LoginPage from './components/pages/Login'
import RegisterPage from './components/pages/Register'
import DashboardPage from './components/pages/Dashboard'
import CollectionsPage from './components/pages/Collections'
import CollectionDetailPage from './components/pages/Collectiondetail'
import HistoryPage from './components/pages/History'
import CreditsPage from './components/pages/Credits'
import SettingsPage from './components/pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected — wrapped in AppLayout */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard"           element={<DashboardPage />} />
          <Route path="/collections"         element={<CollectionsPage />} />
          <Route path="/collections/:id"     element={<CollectionDetailPage />} />
          <Route path="/history"             element={<HistoryPage />} />
          <Route path="/credits"             element={<CreditsPage />} />
          <Route path="/settings"            element={<SettingsPage />} />
        </Route>

        {/* Default */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}