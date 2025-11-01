import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { TbDownload } from "react-icons/tb";
import styled from "styled-components";

// Animated Resume Button Component (inline)
const ResumeButton = ({ onClick, className }) => (
  <StyledWrapper className={className}>
    <button onClick={onClick}>
      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        Resume <TbDownload size={16} />
      </span>
      <div className="star-1">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 784.11 815.53">
          <path className="fil0" d="M392.05 0c-20.9,210.08-184.06,378.41-392.05,407.78
            207.96,29.37 371.12,197.68 392.05,407.74
            20.93,-210.06 184.09,-378.37 392.05,-407.74
            -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z"/>
        </svg>
      </div>
      <div className="star-2">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 784.11 815.53">
          <path className="fil0" d="M392.05 0c-20.9,210.08-184.06,378.41-392.05,407.78
            207.96,29.37 371.12,197.68 392.05,407.74
            20.93,-210.06 184.09,-378.37 392.05,-407.74
            -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z"/>
        </svg>
      </div>
      <div className="star-3">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 784.11 815.53">
          <path className="fil0" d="M392.05 0c-20.9,210.08-184.06,378.41-392.05,407.78
            207.96,29.37 371.12,197.68 392.05,407.74
            20.93,-210.06 184.09,-378.37 392.05,-407.74
            -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z"/>
        </svg>
      </div>
      <div className="star-4">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 784.11 815.53">
          <path className="fil0" d="M392.05 0c-20.9,210.08-184.06,378.41-392.05,407.78
            207.96,29.37 371.12,197.68 392.05,407.74
            20.93,-210.06 184.09,-378.37 392.05,-407.74
            -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z"/>
        </svg>
      </div>
      <div className="star-5">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 784.11 815.53">
          <path className="fil0" d="M392.05 0c-20.9,210.08-184.06,378.41-392.05,407.78
            207.96,29.37 371.12,197.68 392.05,407.74
            20.93,-210.06 184.09,-378.37 392.05,-407.74
            -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z"/>
        </svg>
      </div>
      <div className="star-6">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 784.11 815.53">
          <path className="fil0" d="M392.05 0c-20.9,210.08-184.06,378.41-392.05,407.78
            207.96,29.37 371.12,197.68 392.05,407.74
            20.93,-210.06 184.09,-378.37 392.05,-407.74
            -207.98,-29.38 -371.16,-197.69 -392.06,-407.78z"/>
        </svg>
      </div>
    </button>
  </StyledWrapper>
);

const StyledWrapper = styled.div`
  button {
    position: relative;
    padding: 12px 35px;
    background: #ffffffff;
    font-size: 17px;
    font-weight: 500;
    color: #181818;
    border: 3px solid #777675ff;
    border-radius: 8px;
    box-shadow: 0 0 0 #3d3c3b8c;
    transition: all 0.3s ease-in-out;
    cursor: pointer;
  }
  .star-1, .star-2, .star-3, .star-4, .star-5, .star-6 {
    position: absolute;
    filter: drop-shadow(0 0 0 #000000ff);
    z-index: -5;
    transition: all 1s cubic-bezier(0.05, 0.83, 0.43, 0.96);
  }
  .star-2 { top: 45%; left: 45%; width: 15px; }
  .star-3 { top: 45%; left: 40%; width: 5px; }
  .star-4 { top: 20%; left: 40%; width: 8px; transition: all 0.8s cubic-bezier(0, 0.4, 0, 1.01);}
  .star-5 { top: 25%; left: 45%; width: 15px; transition: all 0.6s cubic-bezier(0, 0.4, 0, 1.01);}
  .star-6 { top: 5%; left: 50%; width: 5px; transition: all 0.8s ease;}
  button:hover {
    background: transparent;
    color: #706761ff;
    box-shadow: 0 0 25px #0000008c;
  }
  button:hover .star-1 {top: -80%; left: -30%; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-2 {top: -25%; left: 10%; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-3 {top: 55%; left: 25%; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-4 {top: 30%; left: 80%; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-5 {top: 25%; left: 115%; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  button:hover .star-6 {top: 5%; left: 60%; filter: drop-shadow(0 0 10px #000000ff); z-index: 2;}
  .fil0 { fill: #000000ff; }
`;

export default function Navbar() {
  const [hasShadow, setHasShadow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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

  // Resume PDF download handler
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "public/assets/resume/resume.pdf";
    link.download = "Sayan-Paul-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed lg:px-28 px-5 top-0 left-0 w-full z-50 bg-white p-5 transition-shadow duration-300 ${hasShadow ? "shadow-md" : "shadow-none"}`}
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

        <ul className="hidden lg:flex items-center gap-x-7 font-semibold">
          {["home","skills", "about", "projects", "contact"].map((section) => (
            <motion.li
              key={section}
              className="group"
              whileHover={{ scale: 1.1 }}
            >
              <button onClick={() => scrollToSection(section)}>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
              <motion.span
                className="w-0 transition-all duration-300 group-hover:w-full h-[2px] bg-black flex"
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
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-0 right-0 h-full w-full bg-white shadow"
          >
            <button
              className="absolute top-5 right-5 text-2xl"
              onClick={() => setIsOpen(false)}
            >
              <HiX />
            </button>
            <ul className="flex flex-col items-start ml-16 mt-28 h-full gap-y-6 font-semibold">
              {["about", "skills", "projects", "contact"].map((section) => (
                <motion.li
                  key={section}
                  className="border-b"
                  whileHover={{ scale: 1.1 }}
                >
                  <button onClick={() => scrollToSection(section)}>
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
                </motion.li>
              ))}
              {/* Resume Button (Mobile) */}
              <div className="mt-3">
                <ResumeButton onClick={handleDownload} />
              </div>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
