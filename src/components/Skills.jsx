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
    <div className="bg-white py-8 lg:py-16" id="skills">
      <div className="px-5 lg:px-28">

        <motion.h2
          className="text-2xl lg:text-4xl text-center text-black font-medium tracking-tight"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Skills</span>
        </motion.h2>

        <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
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

                className="bg-black/5 border border-black/10 backdrop-blur-md rounded-2xl p-4 h-36 w-36 lg:h-44 lg:w-44 flex flex-col items-center justify-center gap-4 cursor-pointer overflow-hidden relative group transition-all shadow-sm hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:border-cyan-400/50"
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{
                  scale: 1.05,
                  y: -5
                }}
                transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <motion.div
                  className="z-10 flex items-center justify-center transition-all duration-300"
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (index % 10) * 0.15
                  }}
                >
                  {skill.icon_url ? (
                    <img src={skill.icon_url} alt={skill.name} className="w-16 h-16 lg:w-20 lg:h-20 object-contain drop-shadow-md" />
                  ) : (
                    <div className="w-16 h-16 lg:w-20 lg:h-20 bg-black/5 border border-black/10 rounded-lg backdrop-blur-md" />
                  )}
                </motion.div>
                <p className="text-center font-bold text-base lg:text-lg z-10 text-black group-hover:text-cyan-600 transition-colors tracking-wide">{skill.name}</p>
                
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

