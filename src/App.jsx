import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Education from './components/Education'
import Footer from './components/Footer'
import CustomCursor from './utils/CursorAnimation'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'
import SkillDetail from './pages/SkillDetail'
import LibraryLogin from './pages/LibraryLogin'
import LibraryBrowser from './pages/LibraryBrowser'

function Portfolio() {
  // Scroll progress bar
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (bar) bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className='font-sora scroll-smooth overflow-x-hidden text-black selection:bg-cyan-500/30'>
      {/* Scroll Progress Bar */}
      <div id="scroll-progress" />
      <CustomCursor/>
      <Navbar />
      
      {/* 1. Home / Intro */}
      <Home />
      {/* 2. Education */}
      <Education />
      {/* 3. About / ML Journey */}
      <About />
      {/* 3. Projects */}
      <Projects />
      {/* 5. Skills */}
      <Skills />
      {/* 6. Experience */}
      <Experience />
      {/* 7. Certifications */}
      <Certifications />
      {/* 8. Contact */}
      <Contact />

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/skill/:skillName" element={<SkillDetail />} />
        <Route path="/library" element={<LibraryLogin />} />
        <Route path="/library/browse" element={<LibraryBrowser />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}
