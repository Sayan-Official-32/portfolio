import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaJs, FaNodeJs, FaPython, FaDatabase, FaJava } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { CgFigma } from "react-icons/cg";
import { SiC, SiMysql } from "react-icons/si";

export default function Skills() {
  const [skills] = useState([
    { id: 1, name: "Python", icon: <FaPython size={50} /> },
    { id: 2, name: "C Prog", icon: <SiC size={50}/> },
    { id: 3, name: "Java", icon: <FaJava size={50} /> },
    { id: 4, name: "JavaScript", icon: <FaJs size={50} /> },
    { id: 5, name: "Node.js", icon: <FaNodeJs size={50} /> },
    { id: 6, name: "MongoDB", icon: <FaDatabase size={50} /> },
    { id: 7, name: "MySQL", icon: <SiMysql size={50} /> },
    { id: 8, name: "Postgres", icon: <BiLogoPostgresql size={50} /> },
    { id: 9, name: "Tailwind", icon: <RiTailwindCssFill size={50} /> },
    { id: 10, name: "Figma", icon: <CgFigma size={50} /> },
  ]);

  return (
    <div className="py-8 lg:py-16 bg-white" id="skills">
      <div className="px-5 lg:px-28">

        <motion.h2
          className="text-2xl lg:text-4xl text-center text-black"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span className="font-extrabold">Skills</span>
        </motion.h2>

        <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto">
          Tools, frameworks, and technologies I leverage.
        </p>

        {/* Skill Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 text-lg font-bold mt-7 lg:mt-16 w-full place-items-center gap-y-6 lg:gap-y-12">
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              className="bg-white border-2 hover:bg-black hover:text-white transition-all cursor-pointer border-black rounded p-3 h-36 w-36 lg:h-44 lg:w-44 flex flex-col items-center justify-center gap-5 shadow-sm"
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: skill.id * 0.1 }}
              viewport={{ once: true }}
            >
              {skill.icon}
              <p className="text-center text-sm lg:text-base">{skill.name}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
