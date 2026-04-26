import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BiLogoGmail } from 'react-icons/bi';
import { BsGithub } from 'react-icons/bs';
import { IoLogoLinkedin, IoLogoTwitter } from 'react-icons/io5';
import { IoMdMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
import { SiX } from "react-icons/si";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "60eef169-b935-4579-95c1-e07eee8d0b6b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent Successfully!");
      event.target.reset();
      setTimeout(() => setResult(""), 5000);
    } else {
      console.log("Error", data);
      setResult("Error submitting form");
    }
  };

  // Array of social media data
  const socialLinks = [
    { icon: BiLogoGmail, url: "mailto:paulsayan0685@gmail.com" },
    { icon: IoLogoLinkedin, url: "https://www.linkedin.com/in/sayan-paul-562497284" },
    { icon: SiX, url: "https://x.com/SayanPaul0685?t=LPOxhZutENzT6kjNMlo4Xg&s=08" },
    { icon: BsGithub, url: "https://github.com/Sayan-Official-32" },
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
      className='bg-white lg:py-16 lg:px-28 py-8 px-5'
      id='contact'
    >
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        className='text-2xl lg:text-4xl text-center text-black font-medium tracking-tight'
      >
        Contact <span className='font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500'>Me</span>
      </motion.h2>

      <div className='flex justify-between items-center mt-8 lg:mt-16 flex-col lg:flex-row'>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className='lg:w-[40%]'
        >
          <form
            className="w-full space-y-3 lg:space-y-5"
            onSubmit={onSubmit}
          >

            <input
              className="bg-black/5 border border-black/10 px-5 py-3 rounded-lg placeholder:text-gray-500 text-sm w-full focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-black"
              type="text"
              name="name"
              placeholder="Your name"
              required
            />

            <input
              className="bg-black/5 border border-black/10 px-5 py-3 rounded-lg placeholder:text-gray-500 text-sm w-full focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-black"
              type="email"
              name="email"
              placeholder="Email"
              required
            />

            <input
              className="bg-black/5 border border-black/10 px-5 py-3 rounded-lg placeholder:text-gray-500 text-sm w-full focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-black"
              type="text"
              name="website"
              placeholder="Your website (If exists)"
            />

            <textarea
              className="bg-black/5 border border-black/10 resize-none px-5 py-3 h-32 placeholder:text-gray-500 rounded-lg text-sm w-full focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-black"
              name="message"
              placeholder="How can I help?*"
              required
            ></textarea>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="flex justify-between items-center gap-5 w-full"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                type="submit"
                className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-3 py-3 rounded-lg flex items-center justify-center gap-x-3 font-bold w-[40%] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all"
              >
                {result === "Sending...." ? "Sending..." : "Get In Touch"}
              </motion.button>

                <div className="flex justify-evenly items-center w-[60%]">
                  {socialLinks.map(({ icon: Icon, url }, index) => (
                    <motion.a
                      key={index}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-neutral-900 p-3 lg:p-4 rounded-xl border border-neutral-800 text-white shadow-lg shadow-black/10"
                      whileHover={{ scale: 1.15, borderColor: "#0ea5e9", color: "#0ea5e9", boxShadow: "0 0 25px rgba(14, 165, 233, 0.4)" }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                    </motion.a>
                  ))}
                </div>
            </motion.div>
            {result && result !== "Sending...." && (
              <p className="text-sm font-semibold text-green-600">{result}</p>
            )}
          </form>
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8 }}
          className='lg:w-1/2'
        >
          <div className='font-extrabold text-2xl lg:text-5xl mt-5 lg:mt-0 space-y-1 lg:space-y-3 text-black'>
            <h2>Let's <span className='text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600'>talk</span> for</h2>
            <h2>Something special</h2>
          </div>

          <p className='text-gray-500 text-sm/6 lg:text-base mt-3 lg:mt-6'>I seek to push the limits of creativity to create high-engaging, user-friendly, and memorable interactive experiences.</p>

          <div className='font-semibold text-sm lg:text-xl flex flex-col mt-6 gap-2 lg:gap-4'>
            <motion.a
              whileHover={{ x: 5 }}
              className='flex items-center gap-2 group text-black hover:text-cyan-600 transition-colors'
              href="mailto:paulsayan0685@gmail.com"
            >
              <span className='border border-black/10 group-hover:border-cyan-500 group-hover:shadow-[0_0_10px_rgba(14,165,233,0.3)] rounded-full p-2 bg-black/5 transition-all text-black group-hover:text-cyan-600'>
                <IoMdMail className="w-4 h-4 lg:w-5 lg:h-5" />
              </span>
              paulsayan0685@gmail.com
            </motion.a>

            <motion.a
              whileHover={{ x: 5 }}
              className='flex items-center gap-2 group text-black hover:text-cyan-600 transition-colors'
              href="tel:+919134336227"
            >
              <span className='border border-black/10 group-hover:border-cyan-500 group-hover:shadow-[0_0_10px_rgba(14,165,233,0.3)] rounded-full p-2 bg-black/5 transition-all text-black group-hover:text-cyan-600'>
                <FaPhone className="w-3 h-3 lg:w-4 lg:h-4" />
              </span>
              +91 9134336227
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}


