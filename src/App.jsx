import { Routes, Route, Navigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MakePayment from "./pages/MakePayment.jsx";
import Verify2FA from "./pages/Verify2FA.jsx";
import Success from "./pages/Success.jsx";
import { getCurrentUser, signOut } from "./lib/auth.js";

// ⭐ NEW imports for employee portal
import EmployeeLogin from "./pages/EmployeeLogin.jsx";
import EmployeePortal from "./pages/EmployeePortal.jsx";
import { getCurrentEmployee } from "./lib/employeeAuth.js";

function useAuth() {
  const [user, setUser] = useState(getCurrentUser());

  useEffect(() => {
    // Check auth state on mount
    setUser(getCurrentUser());

    // Listen for storage events to detect auth changes
    const handleStorage = () => {
      setUser(getCurrentUser());
    };

    window.addEventListener("storage", handleStorage);
    document.addEventListener("login", handleStorage);
    document.addEventListener("logout", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
      document.removeEventListener("login", handleStorage);
      document.removeEventListener("logout", handleStorage);
    };
  }, []);

  return user;
}

function Nav() {
  const user = useAuth();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-8xl mx-auto bg-white/10 backdrop-blur-md rounded-full px-10 py-4 flex items-center justify-between border border-white/20">
        <Link className="font-bold text-white text-xl tracking-wide" to="/">
          💳 SecurePay
        </Link>
        <nav className="flex items-center gap-6">
          {/* ⭐ Always visible link to employee portal (no registration) */}
          <Link
            className="text-white/90 hover:text-teal-400 transition-colors"
            to="/employee/login"
          >
            Staff portal
          </Link>

          {user ? (
            <>
              <Link
                className="text-white/90 hover:text-teal-400 transition-colors"
                to="/dashboard"
              >
                Dashboard
              </Link>
              <Link
                className="text-white/90 hover:text-teal-400 transition-colors"
                to="/pay"
              >
                Make Payment
              </Link>
              <button
                className="px-4 py-2 bg-teal-500 text-white rounded-full hover:bg-teal-400 transition-colors"
                onClick={() => {
                  signOut();
                  document.dispatchEvent(new Event("logout"));
                  location.href = "/";
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                className="text-white/90 hover:text-teal-400 transition-colors"
                to="/login"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-teal-500 text-white rounded-full hover:bg-teal-400 transition-colors"
              >
                Create account
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function PrivateRoute({ children }) {
  return getCurrentUser() ? children : <Navigate to="/login" replace />;
}

// ⭐ Separate private route for employees
function EmployeePrivateRoute({ children }) {
  return getCurrentEmployee() ? (
    children
  ) : (
    <Navigate to="/employee/login" replace />
  );
}

export default function App() {
  return (
    <div className="min-h-full flex flex-col">
      <Nav />
      <main className="container grow">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Customer routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/pay"
            element={
              <PrivateRoute>
                <MakePayment />
              </PrivateRoute>
            }
          />
          <Route path="/verify" element={<Verify2FA />} />
          <Route
            path="/success"
            element={
              <PrivateRoute>
                <Success />
              </PrivateRoute>
            }
          />

          {/* ⭐ Employee routes */}
          <Route path="/employee/login" element={<EmployeeLogin />} />
          <Route
            path="/employee/dashboard"
            element={
              <EmployeePrivateRoute>
                <EmployeePortal />
              </EmployeePrivateRoute>
            }
          />

          <Route path="*" element={<h3>Not found</h3>} />
        </Routes>
      </main>
    </div>
  );
}
