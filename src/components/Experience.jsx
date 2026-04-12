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
    <div className="bg-black w-full py-8 lg:py-16" id="experience">
      <motion.h2
        className="text-2xl lg:text-4xl text-center text-white"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My <span className="font-extrabold">Experience</span>
      </motion.h2>

      <p className="text-center text-[#D4D4D8] mt-4 mb-4 lg:mb-10 max-w-2xl mx-auto px-5 lg:px-0">
        Internships and practical work where I applied machine learning and software engineering.
      </p>

      {/* Experience Cards */}
      <div className="px-5 lg:px-28 lg:mt-16 space-y-10">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            className="bg-black p-5 border border-[#D4D4D8] rounded-md hover:bg-[#27272A] transition-all cursor-pointer"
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
                <img className="w-10 object-contain" src={exp.logo} alt="" />
                <h2 className="font-semibold text-white text-lg lg:text-xl">
                  {exp.role} at {exp.company}
                </h2>
              </div>
              <span className="text-[#D4D4D8] font-semibold text-sm mt-4 lg:mt-0 lg:text-base">
                {exp.period}
              </span>
            </div>
            <p className="text-[#D4D4D8] mt-6 text-sm/6 lg:text-base font-light whitespace-pre-wrap">
              {exp.description}
            </p>
            {exp.certificate_url && (
              <a 
                href={exp.certificate_url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mt-6 inline-block bg-white text-black font-bold py-2 px-6 rounded-md hover:scale-105 transition-all outline outline-white hover:bg-black hover:text-white"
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
