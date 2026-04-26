import React from 'react';
import { motion } from 'framer-motion';
import { IoLogoLinkedin, IoLogoInstagram } from 'react-icons/io5';
import { BsGithub } from 'react-icons/bs';
import { SiX } from 'react-icons/si';
import { BiLogoGmail } from 'react-icons/bi';

const socialLinks = [
  { icon: BiLogoGmail,     url: "mailto:paulsayan0685@gmail.com",                             label: "Email",     external: false },
  { icon: IoLogoLinkedin,  url: "https://www.linkedin.com/in/sayan-paul-562497284",            label: "LinkedIn",  external: true  },
  { icon: SiX,             url: "https://x.com/SayanPaul0685",                                label: "X",         external: true  },
  { icon: BsGithub,        url: "https://github.com/Sayan-Official-32",                        label: "GitHub",    external: true  },
  { icon: IoLogoInstagram, url: "https://www.instagram.com/sayanpaul7455",                     label: "Instagram", external: true  },
];

const navLinks = [
  { label: "Home",          id: "home"          },
  { label: "About",         id: "about"         },
  { label: "Projects",      id: "projects"      },
  { label: "Skills",        id: "skills"        },
  { label: "Certifications",id: "certifications"},
  { label: "Contact",       id: "contact"       },
];

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 110, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-black text-white overflow-hidden">

      {/* ── Ambient background glow ── */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-b from-cyan-500/10 via-purple-500/5 to-transparent blur-3xl rounded-full" />
      </div>

      {/* ── Top gradient line ── */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="relative z-10 px-5 lg:px-28 pt-16 pb-8">

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">

          {/* Col 1 — Brand */}
          <div className="flex flex-col items-start gap-5">
            <motion.img
              className="invert h-8 lg:h-10 cursor-pointer"
              src="\assets\name\favicon.png"
              alt="Sayan Paul"
              onClick={() => scrollTo("home")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            />
            <p className="text-[#888] text-sm leading-relaxed max-w-[260px]">
              Machine Learning Engineer based in India — turning raw data into real-world intelligent systems.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-2.5 mt-1">
              {socialLinks.map(({ icon: Icon, url, label, external }, i) => (
                <motion.a
                  key={label}
                  href={url}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={label}
                  title={label}
                  className="group flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-[#888] hover:bg-white/10 hover:border-cyan-400/50 hover:text-cyan-400 hover:shadow-[0_0_18px_rgba(34,211,238,0.2)] transition-all duration-300"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Col 2 — Nav Links (centred on desktop) */}
          <div className="flex flex-col items-start lg:items-center gap-4">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Navigate
            </p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 w-full lg:w-auto">
              {navLinks.map(({ label, id }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                  viewport={{ once: true }}
                >
                  <button
                    onClick={() => scrollTo(id)}
                    className="group flex items-center gap-1.5 text-[#888] text-sm font-medium hover:text-white transition-colors duration-200"
                  >
                    <span className="w-0 h-px bg-gradient-to-r from-cyan-400 to-purple-400 group-hover:w-3 transition-all duration-300 rounded-full" />
                    {label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Get in touch */}
          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Get In Touch
            </p>
            <div className="flex flex-col gap-3 lg:items-end">
              <a
                href="mailto:paulsayan0685@gmail.com"
                className="text-[#888] text-sm hover:text-cyan-400 transition-colors duration-200 font-medium"
              >
                paulsayan0685@gmail.com
              </a>
              <a
                href="tel:+919134336227"
                className="text-[#888] text-sm hover:text-cyan-400 transition-colors duration-200 font-medium"
              >
                +91 9134336227
              </a>

              {/* CTA */}
              <motion.a
                href="mailto:paulsayan0685@gmail.com"
                className="mt-2 inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 border border-cyan-500/30 text-cyan-300 text-xs font-bold px-4 py-2 rounded-lg hover:from-cyan-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_20px_rgba(34,211,238,0.35)] transition-all duration-300"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Say Hello 👋
              </motion.a>
            </div>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="my-10 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[#555] text-xs">
          <p>© 2026 <span className="text-[#888] font-semibold">Sayan Paul</span>. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with
            <span className="text-red-400 text-sm leading-none">♥</span>
            using React, Vite &amp; Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
}
