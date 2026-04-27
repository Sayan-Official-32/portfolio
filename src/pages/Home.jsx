import React from "react";
import { motion } from "framer-motion";
import { IoLogoLinkedin, IoLogoFacebook, IoLogoInstagram } from "react-icons/io5";
import { BiLogoGmail } from "react-icons/bi";
import { BsGithub } from "react-icons/bs";
import { TypeAnimation } from "react-type-animation";
import { SiX } from "react-icons/si";
import { TbArrowRight } from "react-icons/tb";
import { MdWorkOutline } from "react-icons/md";

export default function Home() {
  // Array of social media data
  const socialLinks = [
    { icon: BiLogoGmail, url: "mailto:paulsayan0685@gmail.com" },
    { icon: IoLogoLinkedin, url: "https://www.linkedin.com/in/sayan-paul-562497284" },
    { icon: SiX, url: "https://x.com/SayanPaul0685" },
    { icon: BsGithub, url: "https://github.com/Sayan-Official-32" },
    { icon: IoLogoFacebook , url: "https://www.facebook.com/share/1BZnjpDUXE/" }, 
    { icon: IoLogoInstagram , url: "https://www.instagram.com/sayanpaul7455" }, 
  ];

  const scrollToProjects = () => {
    const section = document.getElementById("projects");
    if (section) window.scrollTo({ top: section.offsetTop - 110, behavior: "smooth" });
  };

  return (
    <div className="bg-white text-black mt-20 min-h-[calc(100vh-80px)] flex items-center justify-center lg:mb-24 mb-12" id="home">
      <div className="flex justify-between py-10 items-center px-5 lg:px-28 lg:flex-row flex-col-reverse w-full">

        {/* Left Side Text Section */}
        <motion.div
          className="lg:w-[45%]"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <motion.div
            className="text-2xl lg:text-5xl flex flex-col mt-8 lg:mt-0 gap-2 lg:gap-5 whitespace-normal lg:whitespace-nowrap"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.2, ease: "easeInOut" },
              },
            }}
          >
            {/* ── Open to Opportunities Badge ── */}
            <motion.button
              onClick={() => {
                const section = document.getElementById("contact");
                if (section) window.scrollTo({ top: section.offsetTop - 110, behavior: "smooth" });
              }}
              variants={{ hidden: { opacity: 0, scale: 0.8, y: 10 }, visible: { opacity: 1, scale: 1, y: 0 } }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-fit cursor-pointer outline-none group"
            >
              {/* Outer container with clipping for the spinning border */}
              <div className="relative p-[2px] rounded-full overflow-hidden shadow-[0_0_20px_rgba(74,222,128,0.6)] group-hover:shadow-[0_0_30px_rgba(34,211,238,0.9)] transition-all duration-500 hover:-translate-y-0.5">
                
                {/* Spinning conic gradient layer */}
                <div className="absolute inset-[-1000%] animate-[spin_2.5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#4ade80_0%,#06b6d4_33%,#a855f7_66%,#4ade80_100%)] group-hover:bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#a855f7_33%,#ec4899_66%,#06b6d4_100%)] transition-colors duration-500 opacity-90" />

                {/* Inner pill */}
                <div className="relative flex items-center gap-2.5 bg-white/95 backdrop-blur-md rounded-full px-4 py-2 overflow-hidden z-10 shadow-inner">

                  {/* Shimmer sweep */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent -skew-x-12 opacity-50"
                    animate={{ x: ["-120%", "220%"] }}
                    transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }}
                  />

                  {/* Beautiful Glowing Dot */}
                  <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-green-400 opacity-60 group-hover:bg-cyan-400 transition-colors" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-tr from-green-500 to-green-300 group-hover:from-cyan-500 group-hover:to-cyan-300 shadow-[0_0_8px_rgba(74,222,128,0.8)] group-hover:shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all" />
                  </span>

                  {/* Work icon */}
                  <MdWorkOutline className="text-green-600 group-hover:text-cyan-600 transition-colors w-4 h-4 shrink-0 drop-shadow-sm" />

                  {/* Text */}
                  <span className="text-xs font-extrabold tracking-wide text-gray-800 whitespace-nowrap group-hover:text-gray-900 transition-colors drop-shadow-sm">
                    Open to Opportunities
                  </span>
                </div>
              </div>
            </motion.button>

            <motion.h2 variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              Hello,{" "}
              <TypeAnimation
                sequence={[
                  "I am Sayan Paul",
                  1000,
                ]}
                speed={10}
                style={{ fontWeight: 600 }}
                repeat={Infinity}
              />
            </motion.h2>

            <motion.h2 variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} className="text-black">
              <span className="font-extrabold">Machine Learning</span>{" "}
              <span
                className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-purple-600 to-cyan-500 animate-gradient-x"
              >
                Engineer
              </span>
            </motion.h2>

            <motion.h2 variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              Based In <span className="font-extrabold">India.</span>
            </motion.h2>
          </motion.div>

          <motion.p
            className="text-[#71717A] text-sm lg:text-base mt-5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
          <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          I am a passionate <b>Machine Learning enthusiast</b> working towards becoming a Machine Learning Engineer. I have hands-on experience with Python, data preprocessing, exploratory data analysis, and building machine learning models.
          </p>
          <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          I enjoy exploring how data can be transformed into meaningful insights and intelligent applications. My goal is to build practical ML solutions and grow as a problem-solver in the AI field.
          </p>
          </motion.p>

          {/* Social Media Icons */}
          <motion.div
            className="flex flex-wrap items-center gap-4 mt-10 lg:mt-14"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            {socialLinks.map(({ icon: Icon, url }, index) => (
              <motion.a
                key={index}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-900 p-3 lg:p-4 rounded-xl border border-neutral-800 text-white shadow-lg shadow-black/10 transition-all"
                whileHover={{ scale: 1.15, borderColor: "#0ea5e9", color: "#0ea5e9", boxShadow: "0 0 25px rgba(14, 165, 233, 0.4)" }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
              </motion.a>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.button
            onClick={scrollToProjects}
            className="mt-6 lg:mt-8 inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Projects <TbArrowRight size={18} />
          </motion.button>
        </motion.div>

        {/* Right Side Image Section */}
        <motion.div
          className="lg:w-[55%] w-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <div className="relative inline-block w-full max-w-full max-h-[300px] lg:max-h-full overflow-hidden">
            <img className="w-full max-h-[300px] lg:max-h-full object-contain" src="\assets\large-pic\hero-vector.png" alt="Hero Vector" />
            
            {/* 1. Realistic Volumetric Conic Light Beam casting down to the desk */}
            <div 
              className="absolute top-[23.5%] left-[26.0%] h-[45%] w-[45%] bg-gradient-to-b from-yellow-100/40 via-white/20 to-transparent blur-[12px] animate-flicker pointer-events-none origin-top -translate-x-1/2 z-10"
              style={{ clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)" }}
            ></div>

            {/* 2. Soft Ambient Glow around the lampshade opening */}
            <div className="absolute top-[23%] left-[26.0%] w-[10%] h-[8%] bg-white/60 blur-[900px] rounded-full animate-flicker pointer-events-none -translate-x-1/2 z-0"></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
