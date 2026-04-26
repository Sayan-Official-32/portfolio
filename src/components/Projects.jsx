import React, { useState, useEffect } from 'react';
import { TbExternalLink } from "react-icons/tb";
import { motion } from 'framer-motion';
import { supabase } from '../utils/supabase';

export default function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: true }); // Ordering by ascending to keep chronological "01, 02" list styling

    if (!error && data) {
      setProjects(data);
    }
  };

  return (
    <div className="bg-black px-5 lg:px-28 py-8 my-8 lg:py-16 lg:my-16" id="projects">
      <h2 className="text-2xl lg:text-4xl text-center text-white font-medium">
        My <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Projects</span>
      </h2>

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
            <div className="lg:w-[500px] w-full rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.1)] hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-shadow duration-500 border border-white/10 relative group">
              {project.status === "Ongoing" && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold px-3 py-1 text-xs rounded-bl-lg z-10 shadow">Ongoing</div>
              )}
              {project.live_demo_link || project.github_link || project.video_demo_link ? (
                <a href={project.live_demo_link || project.github_link || project.video_demo_link} target="_blank" rel="noopener noreferrer">
                  <img
                    className="w-full h-full min-h-[250px] lg:min-h-[300px] hover:scale-105 transition-all duration-700 cursor-pointer object-cover bg-neutral-900"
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
                    <span key={i} className="text-xs bg-white/10 text-cyan-200 border border-white/5 px-3 py-1.5 rounded-full font-semibold tracking-wider backdrop-blur-md shadow-sm">{tech}</span>
                 ))}
                 {project.featured && <span className="text-xs bg-gradient-to-r from-yellow-500 to-amber-500 text-black px-3 py-1.5 rounded-full font-bold uppercase tracking-wider">Featured</span>}
              </div>

              <p className="font-light text-sm/6 lg:text-base text-[#A1A1AA] whitespace-pre-wrap">
                {project.short_description}
              </p>

              <div className="flex items-center gap-4 pt-3">
                {(project.live_demo_link || project.github_link) && (
                  <a href={project.live_demo_link || project.github_link} className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-5 py-3 rounded-lg font-bold tracking-wide hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-white/10" target="_blank" rel="noopener noreferrer">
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
        {projects.length === 0 && (
          <p className="text-[#71717A] text-center text-lg italic mt-10">More projects coming soon.</p>
        )}
      </div>
    </div>
  );
}
