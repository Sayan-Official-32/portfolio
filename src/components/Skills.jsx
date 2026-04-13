import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "../utils/supabase";

export default function Skills() {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('created_at', { ascending: true });
        
      if (!error && data) {
        setSkills(data);
      }
      setLoading(false);
    };

    fetchSkills();
  }, []);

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
        {loading ? (
          <p className="text-center mt-10 text-gray-500 font-bold">Loading skills...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 text-lg font-bold mt-7 lg:mt-16 w-full place-items-center gap-y-8 lg:gap-y-12">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.id}
                onClick={() => navigate(`/skill/${skill.name.toLowerCase().replace(/\s+/g, "-")}`)}

                className="bg-white border-2 border-black rounded-xl p-3 h-36 w-36 lg:h-44 lg:w-44 flex flex-col items-center justify-center gap-4 cursor-pointer overflow-hidden relative group transition-all"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#fafafa",
                  y: -5
                }}
                transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <motion.div
                  className="z-10 flex items-center justify-center"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (index % 10) * 0.15
                  }}
                >
                  {skill.icon_url ? (
                    <img src={skill.icon_url} alt={skill.name} className="w-16 h-16 lg:w-20 lg:h-20 object-contain grayscale" />
                  ) : (
                    <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gray-200 rounded-lg grayscale" />
                  )}
                </motion.div>
                <p className="text-center font-bold text-base lg:text-lg z-10">{skill.name}</p>
                
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

