import Navbar from "./Components/NavBar";
import  { useRef } from "react";
import { Route, Routes } from "react-router-dom"; // Remove BrowserRouter here
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Service from "./Pages/Service";
import NotFound from "./Pages/NotFound";
import Projects from "./Pages/Projects";
import WhatsappAndEmail from "./Components/WhatsappAndEmail";
import Footer from "./Components/Footer";
import TOC from "./Pages/Toc";
import ScrollToTop from "./ScrollToTop";
import Login from "./Pages/Login";
import './index.css';
import Profile from "./Pages/Profile.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import AdminRoute from "./routes/AdminRoute.jsx";
import Test from "./Pages/Test.jsx";
function App() {
  const parentRef = useRef(null);

  return (
    <>
      <ScrollToTop /> {/* Ensures scrolling to top on route change */}
      <div className="font-inter overflow-x-hidden  overflow-y-hidden  mb-0" ref={parentRef}>
        <WhatsappAndEmail />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/service" element={<Service />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/termsOfService" element={<TOC />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/dashboard"
            element={
              <AdminRoute>
                <Dashboard />
              </AdminRoute>
            }
          />
          <Route path="/test" element={<Test />} />
          <Route path="*" element={<NotFound />} />
          {/* <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} /> */}
        </Routes>
        <Footer parentRef={parentRef} />
      </div>
    </>
  );
}

export default App;
