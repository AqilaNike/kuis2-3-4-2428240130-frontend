import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '@/context/AuthContext.jsx';

// Halaman wajib login.
export default function ProtectedRoute() {
  const { isLoggedIn } = useAuth();
  const location = useLocation();

  if (!isLoggedIn) {
    // Simpan halaman tujuan agar setelah login kembali ke sana
    return <Navigate to="/login" replace state={{ dari: location.pathname, pesan: 'Silakan login terlebih dahulu.' }} />;
  }
  return <Outlet />;
}
