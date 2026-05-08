import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate } from 'react-icons/fa';
import { supabase } from '../utils/supabase';

export default function Education() {
  const [educations, setEducations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEducation = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('education')
        .select('*')
        .order('start_year', { ascending: false });

      if (!error && data) setEducations(data);
      setLoading(false);
    };
    fetchEducation();
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 12 } },
  };

  return (
    <div className="bg-black px-5 lg:px-28 py-12 lg:py-20" id="education">
      {/* Header */}
      <motion.h2
        className="text-2xl lg:text-4xl text-center text-white font-medium"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        My <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Education</span>
      </motion.h2>

      <motion.p
        className="text-center text-[#D4D4D8] mt-4 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        viewport={{ once: true }}
      >
        Academic background and institutions that shaped my foundation in technology and machine learning.
      </motion.p>

      {loading ? (
        <div className="flex flex-col items-center justify-center mt-16 mb-8 py-10 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm max-w-3xl mx-auto shadow-2xl relative overflow-hidden">
           <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin mb-6"></div>
           <p className="text-white font-bold tracking-widest uppercase text-sm">Synchronizing Timeline...</p>
        </div>
      ) : educations.length === 0 ? (
        <motion.div 
          className="flex flex-col items-center justify-center mt-16 mb-12 p-12 lg:p-20 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md max-w-3xl mx-auto shadow-[0_0_40px_rgba(34,211,238,0.1)] relative overflow-hidden group"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          viewport={{ once: true }}
        >
          {/* Ambient colorful glowing ORBs in the background */}
          <div className="absolute top-0 right-[-10%] w-64 h-64 bg-cyan-500/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-cyan-500/30 transition-colors duration-700" />
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-purple-500/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-purple-500/30 transition-colors duration-700" />
          
          <div className="bg-black/20 p-6 rounded-full border border-white/10 mb-8 shadow-inner relative">
             <FaUserGraduate className="text-6xl text-white/70 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] group-hover:text-cyan-300 transition-colors duration-500" />
             <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          </div>
          
          <h3 className="text-3xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4 text-center">
            Journey Unwritten
          </h3>
          <p className="text-[#A1A1AA] text-center text-sm lg:text-base max-w-lg leading-relaxed">
            I am currently configuring my academic timeline. Check back soon for an interactive look into the milestones that shaped my foundation in tech!
          </p>
        </motion.div>
      ) : (
        <motion.div
          className="mt-12 lg:mt-16 relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {/* Vertical timeline line with gradient fade */}
          <div className="absolute left-5 lg:left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent -translate-x-1/2 hidden sm:block overflow-hidden">
            {/* Animated glowing streak moving from bottom to top */}
            <motion.div 
              className="absolute left-0 w-full h-40 bg-gradient-to-t from-transparent via-cyan-400 to-transparent"
              animate={{ 
                top: ["100%", "-40%"] 
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              style={{ 
                boxShadow: '0 0 15px rgba(34,211,238,0.6)',
              }}
            />
          </div>

          <div className="flex flex-col gap-10 lg:gap-16">
            {educations.map((edu, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={edu.id}
                  variants={itemVariants}
                  className={`relative flex flex-col sm:flex-row items-start gap-6 lg:gap-10 ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Glowing Timeline dot */}
                  <div className="hidden sm:flex absolute left-5 lg:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#050505] shadow-[0_0_15px_rgba(34,211,238,0.8)] top-6 z-10" />

                  {/* Glassmorphic Card */}
                  <motion.div
                    className={`w-full lg:w-[calc(50%-3rem)] bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:bg-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(34,211,238,0.15)] transition-all duration-300 group relative overflow-hidden ${
                      isEven ? 'lg:ml-auto' : 'lg:mr-auto'
                    }`}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                  >
                    {/* Top row: logo + institution + years */}
                    <div className="flex items-start gap-4">
                      {/* Institution logo or initials */}
                      {edu.logo_url ? (
                        <img
                          src={edu.logo_url}
                          alt={edu.institution}
                          className="w-12 h-12 object-contain rounded-lg border border-gray-100 shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gradient-to-br from-white/20 to-white/5 border border-white/10 text-white rounded-lg flex items-center justify-center font-extrabold text-xl shrink-0 shadow-inner">
                          {edu.institution.charAt(0)}
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <h3 className="font-extrabold text-lg lg:text-xl text-white leading-tight group-hover:text-cyan-300 transition-colors">
                          {edu.institution}
                        </h3>
                        <p className="text-[#D4D4D8] font-semibold text-sm mt-0.5">
                          {edu.degree}
                          {edu.field_of_study && (
                            <span className="text-[#A1A1AA]"> &mdash; {edu.field_of_study}</span>
                          )}
                        </p>
                      </div>

                      {/* Highlighted Year badge */}
                      <div className="shrink-0">
                        <span className="inline-block text-xs font-bold bg-cyan-500/20 text-cyan-200 border border-cyan-500/30 px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.2)] whitespace-nowrap">
                          {edu.start_year} &ndash; {edu.end_year || 'Present'}
                        </span>
                      </div>
                    </div>

                    {/* Tags container */}
                    <div className="flex flex-wrap gap-3 mt-5">
                      {edu.grade && (
                        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg backdrop-blur-md hover:bg-white/10 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                            className="text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                          </svg>
                          <span className="text-sm font-semibold text-white tracking-wide">{edu.grade}</span>
                        </div>
                      )}
                      
                      {edu.board_name && (
                        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg backdrop-blur-md hover:bg-white/10 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                            className="text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                          </svg>
                          <span className="text-sm font-semibold text-white tracking-wide">{edu.board_name}</span>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    {edu.description && (
                      <p className="mt-4 text-[#71717A] text-sm leading-relaxed whitespace-pre-wrap">
                        {edu.description}
                      </p>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
