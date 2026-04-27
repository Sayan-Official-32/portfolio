import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { TbDownload } from "react-icons/tb";
import styled from "styled-components";
import { supabase } from "../utils/supabase";

// NEW: Animated Resume Button (as per your final code/style)
const ResumeButton = ({ onClick, className }) => (
  <StyledWrapper className={className}>
    <button onClick={onClick}>
      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        Resume <TbDownload size={16} />
      </span>
      <div className="star-1">
        <svg xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 784.11 815.53" style={{shapeRendering: 'geometricPrecision', textRendering: 'geometricPrecision', imageRendering: 'optimizeQuality', fillRule: 'evenodd', clipRule: 'evenodd'}} version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg">
          <g id="Layer_x0020_1">
            <metadata id="CorelCorpID_0Corel-Layer" />
            <path className="fil0" d="M392.05 0c-20.9,210.08 -184.06,378.41 -392.05,407.78 207.96,29.37 371.12,197.68 392.05,407.74 20.93,-210.06 184.09,-378.37 392.05,-407.74 -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z" />
          </g>
        </svg>
      </div>
      <div className="star-2">
        <svg xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 784.11 815.53" style={{shapeRendering: 'geometricPrecision', textRendering: 'geometricPrecision', imageRendering: 'optimizeQuality', fillRule: 'evenodd', clipRule: 'evenodd'}} version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg">
          <g id="Layer_x0020_1">
            <metadata id="CorelCorpID_0Corel-Layer" />
            <path className="fil0" d="M392.05 0c-20.9,210.08 -184.06,378.41 -392.05,407.78 207.96,29.37 371.12,197.68 392.05,407.74 20.93,-210.06 184.09,-378.37 392.05,-407.74 -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z" />
          </g>
        </svg>
      </div>
      <div className="star-3">
        <svg xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 784.11 815.53" style={{shapeRendering: 'geometricPrecision', textRendering: 'geometricPrecision', imageRendering: 'optimizeQuality', fillRule: 'evenodd', clipRule: 'evenodd'}} version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg">
          <g id="Layer_x0020_1">
            <metadata id="CorelCorpID_0Corel-Layer" />
            <path className="fil0" d="M392.05 0c-20.9,210.08 -184.06,378.41 -392.05,407.78 207.96,29.37 371.12,197.68 392.05,407.74 20.93,-210.06 184.09,-378.37 392.05,-407.74 -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z" />
          </g>
        </svg>
      </div>
      <div className="star-4">
        <svg xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 784.11 815.53" style={{shapeRendering: 'geometricPrecision', textRendering: 'geometricPrecision', imageRendering: 'optimizeQuality', fillRule: 'evenodd', clipRule: 'evenodd'}} version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg">
          <g id="Layer_x0020_1">
            <metadata id="CorelCorpID_0Corel-Layer" />
            <path className="fil0" d="M392.05 0c-20.9,210.08 -184.06,378.41 -392.05,407.78 207.96,29.37 371.12,197.68 392.05,407.74 20.93,-210.06 184.09,-378.37 392.05,-407.74 -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z" />
          </g>
        </svg>
      </div>
      <div className="star-5">
        <svg xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 784.11 815.53" style={{shapeRendering: 'geometricPrecision', textRendering: 'geometricPrecision', imageRendering: 'optimizeQuality', fillRule: 'evenodd', clipRule: 'evenodd'}} version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg">
          <g id="Layer_x0020_1">
            <metadata id="CorelCorpID_0Corel-Layer" />
            <path className="fil0" d="M392.05 0c-20.9,210.08 -184.06,378.41 -392.05,407.78 207.96,29.37 371.12,197.68 392.05,407.74 20.93,-210.06 184.09,-378.37 392.05,-407.74 -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z" />
          </g>
        </svg>
      </div>
      <div className="star-6">
        <svg xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 784.11 815.53" style={{shapeRendering: 'geometricPrecision', textRendering: 'geometricPrecision', imageRendering: 'optimizeQuality', fillRule: 'evenodd', clipRule: 'evenodd'}} version="1.1" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg">
          <g id="Layer_x0020_1">
            <metadata id="CorelCorpID_0Corel-Layer" />
            <path className="fil0" d="M392.05 0c-20.9,210.08 -184.06,378.41 -392.05,407.78 207.96,29.37 371.12,197.68 392.05,407.74 20.93,-210.06 184.09,-378.37 392.05,-407.74 -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z" />
          </g>
        </svg>
      </div>
    </button>
  </StyledWrapper>
);

const StyledWrapper = styled.div`
  button {
    position: relative;
    padding: 10px 25px;
    background: #000;
    font-size: 16px;
    font-weight: 600;
    color: #fff;
    border-radius: 10px;
    border: 1px solid #000;
    transition: all 0.3s ease-in-out;
    cursor: pointer;
  }
  .star-1, .star-2, .star-3, .star-4, .star-5, .star-6 {
    position: absolute;
    filter: drop-shadow(0 0 0 #fffdef);
    z-index: -5;
    transition: all 0.8s cubic-bezier(0.05, 0.83, 0.43, 0.96);
  }
  .star-1 { top: 20%; left: 20%; width: 25px;}
  .star-2 { top: 45%; left: 45%; width: 15px;}
  .star-3 { top: 40%; left: 40%; width: 5px;}
  .star-4 { top: 20%; left: 40%; width: 8px;}
  .star-5 { top: 25%; left: 45%; width: 15px;}
  .star-6 { top: 5%; left: 50%; width: 5px;}
  button:hover {
    background: rgba(14, 165, 233, 0.1);
    color: #000;
    box-shadow: 0 0 20px rgba(14, 165, 233, 0.2);
  }
  button:hover .star-1 {top: -20%; left: -20%; width: 20px; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-2 {top: 35%; left: -25%; width: 15px; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-3 {top: 80%; left: -10%; width: 10px; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-4 {top: -25%; left: 105%; width: 20px; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-5 {top: 30%; left: 115%; width: 15px; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-6 {top: 80%; left: 105%; width: 10px; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  .fil0 { fill: #0ea5e9; transition: fill 0.3s ease; }
  button:hover .fil0 { fill: #000; }
`;

export default function Navbar() {
  const [hasShadow, setHasShadow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [resumeUrl, setResumeUrl] = useState('/assets/resume/resume.pdf'); // fallback to local

  // Fetch dynamic resume URL from Supabase
  useEffect(() => {
    const fetchResumeUrl = async () => {
      const { data } = await supabase.from('site_settings').select('resume_url').eq('id', 1).single();
      if (data?.resume_url) setResumeUrl(data.resume_url);
    };
    fetchResumeUrl();
  }, []);

  // Add Navbar shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setHasShadow(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to sections
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 110,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  // Resume PDF download handler — uses dynamic URL from Supabase
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Sayan-Paul-Resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed lg:px-28 px-5 top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md text-black ${hasShadow ? "bg-white/95 shadow-md border-b border-gray-200 py-4" : "bg-white py-5"}`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <motion.img
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => scrollToSection("home")}
          className="h-9 cursor-pointer"
          src="\assets\name\favicon.png"
          alt="Logo"
        />

        <ul className="hidden lg:flex items-center gap-x-6 font-semibold text-sm">
          {["home", "about", "projects", "skills", "certifications", "contact"].map((section) => (
            <motion.li
              key={section}
              className="group"
              whileHover={{ scale: 1.1 }}
            >
              <button onClick={() => scrollToSection(section)}>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
              <motion.span
                className="w-0 transition-all duration-300 group-hover:w-full h-[2px] bg-gradient-to-r from-cyan-400 to-purple-400 mt-1 block"
                layout
              ></motion.span>
            </motion.li>
          ))}
        </ul>

        {/* Resume Button (Desktop) */}
        <div className="hidden lg:inline-block">
          <ResumeButton onClick={handleDownload} />
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="lg:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.2 }}
        >
          {isOpen ? <HiX /> : <HiOutlineMenu />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 h-screen w-full bg-white/98 backdrop-blur-xl text-black z-[100] flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-5 right-5 text-3xl hover:text-cyan-500 transition-colors focus:outline-none"
              onClick={() => setIsOpen(false)}
            >
              <HiX />
            </button>
            
            <ul className="flex flex-col items-center gap-y-8 font-extrabold text-2xl tracking-wide">
              {["home", "about", "projects", "skills", "certifications", "contact"].map((section) => (
                <motion.li
                  key={section}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button 
                    onClick={() => scrollToSection(section)}
                    className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 transition-all duration-300 capitalize focus:outline-none"
                  >
                    {section}
                  </button>
                </motion.li>
              ))}
              
              {/* Resume Button (Mobile) */}
              <li className="mt-4">
                <ResumeButton onClick={handleDownload} />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
