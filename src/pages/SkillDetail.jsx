import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "../utils/supabase";
import { TbExternalLink } from "react-icons/tb";

export default function SkillDetail() {
  const { skillName } = useParams();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Replaces hyphens with space
  const formattedSkillName = skillName.replace(/-/g, " ");

  useEffect(() => {
    fetchFilteredProjects();
  }, [skillName]);

  const fetchFilteredProjects = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: true });
      
    if (!error && data) {
      // Filter projects where tech_stack contains the skill name (case-insensitive substring match)
      const keyword = formattedSkillName.toLowerCase();
      const filtered = data.filter(p => {
        if (!p.tech_stack) return false;
        return p.tech_stack.some(tech => tech.toLowerCase().includes(keyword));
      });
      setProjects(filtered);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black px-5 lg:px-28 py-12 font-sora">
      <div className="mb-10 text-center mt-10">
        <motion.h1
          className="text-4xl lg:text-6xl font-bold text-white mb-4 capitalize font-sora"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {formattedSkillName} Projects
        </motion.h1>
        <p className="text-gray-400 text-lg">
          Projects utilizing <span className="font-bold text-white capitalize">{formattedSkillName}</span>
        </p>
        
        <button
          onClick={() => navigate(-1)}
          className="mt-6 px-6 py-2 bg-white text-black font-bold rounded hover:bg-gray-200 transition"
        >
          &larr; Go Back
        </button>
      </div>

      {loading ? (
        <p className="text-white text-center text-xl mt-20">Loading projects...</p>
      ) : projects.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-gray-400 text-xl mb-6">No projects found using this skill yet.</p>
        </div>
      ) : (
        <div className="lg:mt-16 mt-8 lg:space-y-16 space-y-8 lg:pb-6 pb-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`flex justify-between items-center flex-col gap-8 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 10, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* IMAGE SECTION */}
              <div className="lg:w-[500px] w-full rounded-2xl overflow-hidden border border-white/10 relative group">
                {project.status === "Ongoing" && (
                  <div className="absolute top-0 right-0 bg-red-600 text-white font-bold px-3 py-1 text-xs rounded-bl-lg z-10 shadow">Ongoing</div>
                )}
                {project.live_demo_link || project.github_link || project.video_demo_link ? (
                  <a href={project.live_demo_link || project.github_link || project.video_demo_link} target="_blank" rel="noopener noreferrer">
                    <img
                      className="w-full h-full min-h-[250px] lg:min-h-[300px] hover:scale-105 transition-all duration-500 cursor-pointer object-cover bg-neutral-900"
                      src={project.project_image || '/assets/projects/project1.png'}
                      alt={project.title}
                    />
                  </a>
                ) : (
                  <img
                    className="w-full h-full min-h-[250px] lg:min-h-[300px] hover:scale-105 transition-all duration-500 cursor-pointer object-cover bg-neutral-900"
                    src={project.project_image || '/assets/projects/project1.png'}
                    alt={project.title}
                  />
                )}
              </div>

              {/* TEXT SECTION */}
              <div className="lg:w-1/2 lg:space-y-6 space-y-4">
                <h2 className="font-extrabold text-white mt-5 lg:mt-0 text-3xl lg:text-5xl">
                  {String(index + 1).padStart(2, "0")}
                </h2>
                <p className="font-bold text-white text-xl lg:text-3xl">{project.title}</p>
                
                <div className="flex flex-wrap gap-2">
                   {project.tech_stack && project.tech_stack.slice(0, 5).map((tech, i) => (
                      <span key={i} className="text-xs bg-white text-black px-2 py-1 rounded font-bold uppercase tracking-wider">{tech}</span>
                   ))}
                   {project.featured && <span className="text-xs bg-yellow-400 text-black px-2 py-1 rounded font-bold uppercase tracking-wider">Featured</span>}
                </div>

                <p className="font-light text-sm/6 lg:text-base text-[#71717A] whitespace-pre-wrap">
                  {project.short_description}
                </p>

                <div className="flex items-center gap-4 pt-3">
                  {(project.live_demo_link || project.github_link) && (
                    <a href={project.live_demo_link || project.github_link} className="text-black bg-white px-4 py-3 rounded font-bold tracking-wide hover:scale-105 transition-transform flex items-center gap-2" target="_blank" rel="noopener noreferrer">
                      View Project <TbExternalLink size={20} />
                    </a>
                  )}
                  {project.video_demo_link && (
                    <a href={project.video_demo_link} className="text-white border-2 border-white px-4 py-3 rounded font-bold tracking-wide hover:bg-white hover:text-black transition-colors flex items-center gap-2" target="_blank" rel="noopener noreferrer">
                      Watch Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
