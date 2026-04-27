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

  // Group skills by category if the category field is present
  const groupedSkills = skills.reduce((acc, skill) => {
    const cat = skill.category?.trim() || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  // Check if any skill has a category set
  const hasCategories = skills.some(s => s.category?.trim());

  const categoryOrder = ["Languages", "ML / AI", "Tools & DevOps", "Frameworks", "Databases", "Other"];
  const sortedCategories = hasCategories
    ? Object.keys(groupedSkills).sort(
        (a, b) =>
          (categoryOrder.indexOf(a) === -1 ? 99 : categoryOrder.indexOf(a)) -
          (categoryOrder.indexOf(b) === -1 ? 99 : categoryOrder.indexOf(b))
      )
    : null;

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
        ) : hasCategories && sortedCategories ? (
          // ── Grouped by category ──
          <div className="mt-10 lg:mt-16 space-y-10 lg:space-y-16">
            {sortedCategories.map((category, catIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Category label */}
                <div className="flex items-center gap-3 mb-6 lg:mb-8">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-purple-600 border border-black/10 px-3 py-1.5 rounded-full bg-black/5">
                    {category}
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-black/10 to-transparent" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 text-lg font-bold w-full place-items-center gap-y-8 lg:gap-y-10">
                  {groupedSkills[category].map((skill, index) => (
                    <SkillCard key={skill.id} skill={skill} index={index} navigate={navigate} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          // ── Flat grid (no categories set yet) ──
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 text-lg font-bold mt-7 lg:mt-16 w-full place-items-center gap-y-8 lg:gap-y-12">
            {skills.map((skill, index) => (
              <SkillCard key={skill.id} skill={skill} index={index} navigate={navigate} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

function SkillCard({ skill, index, navigate }) {
  return (
    <motion.div
      onClick={() => navigate(`/skill/${skill.name.toLowerCase().replace(/\s+/g, "-")}`)}
      className="bg-black/5 border border-black/10 backdrop-blur-md rounded-2xl p-4 w-full aspect-square max-w-[140px] md:max-w-none md:h-36 md:w-36 lg:h-44 lg:w-44 flex flex-col items-center justify-center gap-4 cursor-pointer overflow-hidden relative group transition-all shadow-sm hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:border-cyan-400/50"
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.05, y: -5 }}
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
  );
}
