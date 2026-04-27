import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "../utils/supabase";

export default function Experience() {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    const { data, error } = await supabase
      .from("experiences")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching experiences:", error);
    } else if (data) {
      setExperiences(data);
    }
  };

  return (
    <div className="bg-black w-full py-8 lg:py-16 px-5 lg:px-28" id="experience">
      <motion.h2
        className="text-2xl lg:text-4xl text-center text-white font-medium"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Experience</span>
      </motion.h2>

      <p className="text-center text-[#D4D4D8] mt-4 mb-4 lg:mb-10 max-w-2xl mx-auto px-5 lg:px-0">
        Internships and practical work where I applied machine learning and software engineering.
      </p>

      {/* Experience Cards */}
      <div className="lg:mt-16 mt-8 space-y-10">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            className="bg-white/5 backdrop-blur-sm p-6 lg:p-8 border-y border-r border-white/10 border-l-4 border-l-cyan-400 rounded-xl hover:bg-white/10 shadow-[0_0_20px_rgba(34,211,238,0.05)] hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] transition-all cursor-pointer group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between flex-col items-start lg:flex-row lg:items-center">
              <div className="flex items-center gap-5">
                <div className="bg-white p-2 rounded-lg shrink-0">
                  <img className="w-10 h-10 object-contain" src={exp.logo} alt="" />
                </div>
                <h2 className="font-bold text-white text-lg lg:text-2xl group-hover:text-cyan-300 transition-colors">
                  {exp.role} <span className="font-light text-gray-400 text-base">at {exp.company}</span>
                </h2>
              </div>
              <span className="text-purple-300 bg-purple-500/10 px-4 py-1.5 rounded-full font-semibold text-sm mt-4 lg:mt-0 border border-purple-500/20 shadow-sm">
                {exp.period}
              </span>
            </div>
            <p className="text-[#A1A1AA] mt-6 text-sm/6 lg:text-base font-light whitespace-pre-wrap leading-relaxed">
              {exp.description}
            </p>
            {exp.certificate_url && (
              <a 
                href={exp.certificate_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mt-6 inline-block bg-white/5 border border-white/20 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-cyan-500 hover:border-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300"
              >
                View Certificate
              </a>
            )}
          </motion.div>
        ))}
        {experiences.length === 0 && (
           <p className="text-[#D4D4D8] text-center italic mt-10">Experience timeline starting soon.</p>
        )}
      </div>
    </div>
  );
}
