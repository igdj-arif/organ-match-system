import { Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import Loader from "./components/Loader.jsx";

import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import DonorDashboard from "./pages/DonorDashboard.jsx";
import RecipientDashboard from "./pages/RecipientDashboard.jsx";
import Profile from "./pages/Profile.jsx";
import FindMatches from "./pages/FindMatches.jsx";
import MatchDetails from "./pages/MatchDetails.jsx";
import Requests from "./pages/Requests.jsx";
import Notifications from "./pages/Notifications.jsx";
import Settings from "./pages/Settings.jsx";
import NotFound from "./pages/NotFound.jsx";

function AppShell() {
  const { loading } = useAuth();

  return (
    <>
      <Navbar />
      <main className="app-main">
        {loading ? (
          <Loader />
        ) : (
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/donor-dashboard"
              element={
                <PrivateRoute role="donor">
                  <DonorDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/recipient-dashboard"
              element={
                <PrivateRoute role="recipient">
                  <RecipientDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
            <Route
              path="/find-matches"
              element={
                <PrivateRoute>
                  <FindMatches />
                </PrivateRoute>
              }
            />
            <Route
              path="/matches/:userId"
              element={
                <PrivateRoute>
                  <MatchDetails />
                </PrivateRoute>
              }
            />
            <Route
              path="/requests"
              element={
                <PrivateRoute>
                  <Requests />
                </PrivateRoute>
              }
            />
            <Route
              path="/notifications"
              element={
                <PrivateRoute>
                  <Notifications />
                </PrivateRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <PrivateRoute>
                  <Settings />
                </PrivateRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
