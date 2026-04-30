import React, { useState, useEffect } from 'react';
import { TbExternalLink } from "react-icons/tb";
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../utils/supabase';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [viewMode, setViewMode] = useState('classic'); // 'classic' (alternating) or 'grid'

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

  const sortedProjects = [...projects].sort((a, b) => {
    let valA, valB;
    if (sortBy === 'title') {
      valA = a.title?.toLowerCase() || '';
      valB = b.title?.toLowerCase() || '';
    } else if (sortBy === 'status') {
      valA = a.status === 'Completed' ? 1 : 0;
      valB = b.status === 'Completed' ? 1 : 0;
    } else {
      valA = new Date(a.created_at || 0).getTime();
      valB = new Date(b.created_at || 0).getTime();
    }
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <div className="bg-black px-5 lg:px-28 py-8 my-8 lg:py-16 lg:my-16" id="projects">
      <h2 className="text-2xl lg:text-4xl text-center text-white font-medium">
        My <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Projects</span>
      </h2>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 lg:mt-12">
        <div className="flex items-center bg-white/[0.05] border border-white/10 rounded-lg p-1">
          <button onClick={() => setViewMode('classic')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'classic' ? 'bg-white text-black shadow-lg shadow-white/5' : 'text-white/40 hover:text-white/70'}`}>
            Classic
          </button>
          <button onClick={() => setViewMode('grid')}
            className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white text-black shadow-lg shadow-white/5' : 'text-white/40 hover:text-white/70'}`}>
            Grid
          </button>
        </div>

        <div className="relative">
          <button onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center gap-2 bg-white/[0.05] border border-white/10 rounded-lg px-4 py-2 text-xs font-bold text-white/80 hover:border-cyan-400 transition-all shadow-sm">
            Sort: {sortBy === 'title' ? 'Name' : sortBy === 'status' ? 'Status' : 'Date'}
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${showSortMenu ? 'rotate-180' : ''}`}>
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          
          <AnimatePresence>
            {showSortMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowSortMenu(false)} />
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-0 mt-2 w-44 bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl z-50 p-1 overflow-hidden">
                  {[
                    ['title', 'Name'],
                    ['status', 'Project Status'],
                    ['created_at', 'Release Date']
                  ].map(([key, label]) => (
                    <button key={key} onClick={() => { setSortBy(key); setShowSortMenu(false); }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold transition-colors ${sortBy === key ? 'bg-white/5 text-cyan-400' : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'}`}>
                      {label}
                    </button>
                  ))}
                  <div className="h-px bg-white/5 my-1" />
                  <button onClick={() => { setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); setShowSortMenu(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold text-white/40 hover:text-white/70 hover:bg-white/[0.02] transition-colors flex items-center justify-between">
                    {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                    <span className="text-[10px] opacity-40">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className={viewMode === 'classic' ? "lg:mt-16 mt-8 lg:space-y-16 space-y-8 lg:pb-6 pb-3" : "lg:mt-16 mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 pb-6"}>
        {sortedProjects.map((project, index) => (
          <motion.div
            key={project.id}
            layout
            className={`flex justify-between items-center ${viewMode === 'classic' ? `flex-col gap-8 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}` : 'flex-col gap-5 p-6 bg-white/[0.02] border border-white/5 rounded-3xl hover:bg-white/[0.04] transition-all'}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 10, delay: index * 0.05 }}
            viewport={{ once: true }}
          >
            {/* IMAGE SECTION */}
            <div className={`${viewMode === 'classic' ? 'lg:w-[500px]' : 'w-full'} w-full rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(34,211,238,0.1)] hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-shadow duration-500 border border-white/10 relative group`}>
              {project.status === "Ongoing" && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold px-3 py-1 text-xs rounded-bl-lg z-10 shadow">Ongoing</div>
              )}
              {project.live_demo_link || project.github_link || project.video_demo_link ? (
                <a href={project.live_demo_link || project.github_link || project.video_demo_link} target="_blank" rel="noopener noreferrer">
                  <img
                    className={`${viewMode === 'classic' ? 'min-h-[250px] lg:min-h-[300px]' : 'aspect-video'} w-full hover:scale-105 transition-all duration-700 cursor-pointer object-cover bg-neutral-900`}
                    src={project.project_image || '/assets/projects/project1.png'}
                    alt={project.title}
                  />
                </a>
              ) : (
                <img
                  className={`${viewMode === 'classic' ? 'min-h-[250px] lg:min-h-[300px]' : 'aspect-video'} w-full hover:scale-105 transition-all duration-500 cursor-pointer object-cover bg-neutral-900`}
                  src={project.project_image || '/assets/projects/project1.png'}
                  alt={project.title}
                />
              )}
            </div>

            {/* TEXT SECTION */}
            <div className={`${viewMode === 'classic' ? 'lg:w-1/2 lg:space-y-6' : 'w-full space-y-4'} space-y-4`}>
              {viewMode === 'classic' && (
                <h2 className="font-extrabold text-white mt-5 lg:mt-0 text-3xl lg:text-5xl">
                  {String(index + 1).padStart(2, "0")}
                </h2>
              )}
              <p className={`font-bold text-white ${viewMode === 'classic' ? 'text-xl lg:text-3xl' : 'text-xl'}`}>{project.title}</p>
              
              <div className="flex flex-wrap gap-2">
                 {project.tech_stack && project.tech_stack.slice(0, 5).map((tech, i) => (
                    <span key={i} className="text-[10px] bg-white/10 text-cyan-200 border border-white/5 px-2.5 py-1 rounded-full font-semibold tracking-wider backdrop-blur-md shadow-sm">{tech}</span>
                 ))}
                 {project.featured && <span className="text-[10px] bg-gradient-to-r from-yellow-500 to-amber-500 text-black px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">Featured</span>}
              </div>

              <p className={`font-light text-sm/6 lg:text-base text-[#A1A1AA] whitespace-pre-wrap ${viewMode === 'grid' ? 'line-clamp-3' : ''}`}>
                {project.short_description}
              </p>

              <div className="flex items-center gap-4 pt-2">
                {(project.live_demo_link || project.github_link) && (
                  <a href={project.live_demo_link || project.github_link} className={`${viewMode === 'classic' ? 'px-5 py-3' : 'px-4 py-2 text-sm'} bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg font-bold tracking-wide hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:scale-105 transition-all duration-300 flex items-center gap-2 border border-white/10`} target="_blank" rel="noopener noreferrer">
                    {viewMode === 'classic' ? 'View Project' : 'View'} <TbExternalLink size={viewMode === 'classic' ? 20 : 16} />
                  </a>
                )}
                {project.video_demo_link && (
                  <a href={project.video_demo_link} className={`${viewMode === 'classic' ? 'px-4 py-3' : 'px-3 py-2 text-sm'} text-white border-2 border-white rounded font-bold tracking-wide hover:bg-white hover:text-black transition-colors flex items-center gap-2`} target="_blank" rel="noopener noreferrer">
                    Demo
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
