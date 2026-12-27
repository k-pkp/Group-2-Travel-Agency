import type { ReactElement } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Toaster } from 'sonner'
import LandingPage from './pages/LandingPage/LandingPage'
import HotelListing from './pages/SearchPage/HotelListing'
import DetailsPage from './pages/DetailsPage/DetailsPage'
import Account from './pages/Account/Account'
import Member from './pages/MemberPage/Member'
import Login from './pages/LogInPage/Login'
import Payment from './pages/PaymentPage/Payment'
import BookingPage from './pages/BookingPage/BookingPage'
import BookedPage from './pages/BookedPage/BookedPage'

/**
 * Sends visitors to the login page when no user is stored.
 * Reads localStorage on every render so it notices a login without a page reload.
 */
function RequireAuth({ children }: { children: ReactElement }) {
  const location = useLocation()
  const is_logged_in = !!localStorage.getItem('userId')
  if (!is_logged_in) {
    return <Navigate to="/Login" replace state={{ from: location.pathname }} />
  }
  return children
}

/** Top-level route table plus the global toast container. */
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/search" element={<HotelListing />} />
        <Route path="/search/:location" element={<HotelListing />} />
        <Route path="/Details" element={<DetailsPage />} />
        <Route path="/Account" element={<RequireAuth><Account /></RequireAuth>} />
        <Route path="/Member" element={<Member />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Payment" element={<RequireAuth><Payment /></RequireAuth>} />
        <Route path="/Booking" element={<RequireAuth><BookingPage /></RequireAuth>} />
        <Route path="/Booked" element={<RequireAuth><BookedPage /></RequireAuth>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster position="top-center" richColors closeButton />
    </>
  )
}

export default App
