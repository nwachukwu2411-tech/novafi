import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ComingSoon from "./pages/ComingSoon";
import ScrollToTop from "./components/ScrollToTop"; // <--- 1. Import This

export default function App() {
  return (
    <Router>
      <ScrollToTop /> {/* <--- 2. Add this specific line here */}
      <div className="min-h-screen bg-light dark:bg-dark text-slate-900 dark:text-white transition-colors duration-300 flex flex-col">
        <Routes>
          {/* Public Routes (With Navbar & Footer) */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <main>
                  <Home />
                </main>
                <Footer />
              </>
            }
          />

          <Route
            path="/login"
            element={
              <>
                <Navbar />
                <main>
                  <Login />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/signup"
            element={
              <>
                <Navbar />
                <main>
                  <Signup />
                </main>
                <Footer />
              </>
            }
          />

          {/* Placeholder Routes */}
          <Route
            path="/about"
            element={
              <>
                <Navbar />
                <main>
                  <ComingSoon />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/careers"
            element={
              <>
                <Navbar />
                <main>
                  <ComingSoon />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/blog"
            element={
              <>
                <Navbar />
                <main>
                  <ComingSoon />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/legal"
            element={
              <>
                <Navbar />
                <main>
                  <ComingSoon />
                </main>
                <Footer />
              </>
            }
          />

          {/* Private Route (Dashboard) */}
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}
