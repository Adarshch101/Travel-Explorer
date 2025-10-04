import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import ContinentPage from "./pages/ContinentPage";
import CountryPage from "./pages/CountryPage";
import NotFound from "./pages/NotFound";
import Hero from "./components/Hero";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

// Main Layout component
const Layout = ({ children }) => {
  const location = useLocation();
  const [showTop, setShowTop] = React.useState(false);
  const { isDark } = useTheme();

  React.useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      // delay to ensure child components are mounted
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 0);
    } else {
      // Scroll to top on route change without hash
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  // Scroll spy for home sections and reveal animations
  React.useEffect(() => {
    // Back-to-top visibility
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Reveal animations
    const revealEls = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('reveal-visible');
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    // Section hash spy only on home page
    let sectionObs;
    if (location.pathname === '/') {
      const sections = ['explore', 'about', 'contact']
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      sectionObs = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible && visible.target && location.pathname === '/') {
            const newHash = `#${visible.target.id}`;
            if (location.hash !== newHash) {
              window.history.replaceState(null, '', newHash);
            }
          }
        },
        { threshold: [0.25, 0.5, 0.75], rootMargin: '-100px 0px -40% 0px' }
      );
      sections.forEach((sec) => sectionObs.observe(sec));
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      revealObs.disconnect();
      if (sectionObs) sectionObs.disconnect();
    };
  }, [location.pathname, location.hash]);

  const bgClass = isDark
    ? "bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 text-slate-100"
    : "bg-gradient-to-b from-white via-indigo-50 to-slate-100 text-slate-900";

  return (
    <div className={`min-h-screen flex flex-col ${bgClass}`}>
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      {/* Back to Top button */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3 rounded-full shadow-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          aria-label="Back to Top"
        >
          ↑
        </button>
      )}
      <Footer />
    </div>
  );
};

Layout.propTypes = {
  children: PropTypes.node
};

// Home Layout component for home-specific sections
const HomeLayout = () => {
  return (
    <Layout>
      <Hero />
      <div className="pt-20">
        <Home />
      </div>
      <About />
      <Contact />
    </Layout>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomeLayout />} />
            <Route path="/explore" element={<Layout><Home /></Layout>} />
            <Route path="/about" element={<Layout><About /></Layout>} />
            <Route path="/contact" element={<Layout><Contact /></Layout>} />
            <Route
              path="/continent/:continentName"
              element={
                <Layout>
                  <ContinentPage />
                </Layout>
              }
            />
            <Route
              path="/continent/:continentName/:countryName"
              element={
                <Layout>
                  <CountryPage />
                </Layout>
              }
            />
            <Route path="*" element={<Layout><NotFound /></Layout>} />
          </Routes>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
