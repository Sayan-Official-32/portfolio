import React from "react";
import { motion } from "framer-motion";
import { IoLogoLinkedin, IoLogoFacebook, IoLogoInstagram } from "react-icons/io5";
import { BiLogoGmail } from "react-icons/bi";
import { BsGithub } from "react-icons/bs";
import { TypeAnimation } from "react-type-animation";
import { SiX } from "react-icons/si";

export default function Home() {
  // Array of social media data
  const socialLinks = [
    { icon: BiLogoGmail, url: "mailto:aicoder001@gmail.com" },
    { icon: IoLogoLinkedin, url: "https://www.linkedin.com/in/sayan-paul-562497284" },
    { icon: SiX, url: "https://x.com/SayanPaul0685" },
    { icon: BsGithub, url: "https://github.com/Sayan-Official-32" },
    { icon: IoLogoFacebook , url: "https://www.facebook.com/share/1BZnjpDUXE/" }, 
    { icon: IoLogoInstagram , url: "https://www.instagram.com/sayanpaul7455" }, 
  ];

  return (
    <div className="mt-20" id="home">
      <div className="flex justify-between py-10 items-center px-5 lg:px-28 lg:flex-row flex-col-reverse">

        {/* Left Side Text Section */}
        <motion.div
          className="lg:w-[45%]"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <motion.div
            className="text-2xl lg:text-5xl flex flex-col mt-8 lg:mt-0 gap-2 lg:gap-5 text-nowrap"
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

            <motion.h2 variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <span className="font-extrabold">Mchine Learning</span>{" "}
              <span
                className="text-white font-extrabold"
                style={{ WebkitTextStroke: "1px black" }}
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
            className="flex items-center gap-x-5 mt-10 lg:mt-14"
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
                className="bg-white p-2 lg:p-3 rounded border-2 border-black"
                whileHover={{ scale: 1.1, backgroundColor: "#000", color: "#fff" }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side Image Section */}
        <motion.div
          className="lg:w-[55%] w-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <img className="h-full w-full" src="\assets\large-pic\hero-vector.png" alt="Hero Vector" />
        </motion.div>
      </div>
    </div>
  );
}
