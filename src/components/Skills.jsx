import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { supabase } from "../utils/supabase";

export default function Skills() {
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

  const groups = useMemo(() => {
    return {
      frontend: skills.filter(s => s.category === 'Frontend'),
      backend: skills.filter(s => s.category === 'Backend'),
      general: skills.filter(s => s.category === 'General' || (!s.category))
    };
  }, [skills]);

  if (loading) {
    return (
      <div className="bg-white py-24 flex items-center justify-center">
        <p className="text-black/20 font-bold animate-pulse">Loading Skills Architecture...</p>
      </div>
    );
  }

  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden relative" id="skills">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl bg-blue-500/[0.03] blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Central Hub */}
        <div className="flex flex-col items-center mb-24 relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="px-12 py-6 bg-white border border-black/5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] relative z-20 group cursor-default"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            <h2 className="text-black font-black tracking-[0.4em] text-xl lg:text-3xl uppercase text-center">
              Skill Architecture
            </h2>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-2 border-cyan-400 rounded-full z-30 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
          </motion.div>

          {/* Connection Lines (Desktop) */}
          <div className="hidden lg:block absolute top-full left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none">
            <svg width="800" height="400" viewBox="0 0 800 400" fill="none" className="overflow-visible">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0.2" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Path Definitions */}
              {/* Left Branch */}
              <AnimatedPath d="M400 0 V60 H160 V120" color="#22d3ee" />
              {/* Right Branch */}
              <AnimatedPath d="M400 0 V60 H640 V120" color="#a855f7" />
              {/* Center Branch */}
              <AnimatedPath d="M400 0 V240" color="#6366f1" />

              {/* Anchor Dots at Ends */}
              <motion.circle cx="160" cy="120" r="4" fill="#22d3ee" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1 }} />
              <motion.circle cx="640" cy="120" r="4" fill="#a855f7" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1 }} />
              <motion.circle cx="400" cy="240" r="4" fill="#6366f1" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1 }} />
            </svg>
          </div>
        </div>

        {/* Skill Clusters */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-32 gap-y-24 lg:gap-y-40 relative">
          
          {/* TOP LEFT: Frontend */}
          <SkillCluster 
            title="Frontend Ecosystem" 
            skills={groups.frontend} 
            className="lg:justify-self-end"
            accentColor="border-cyan-400/20"
            delay={0.2}
          />

          {/* TOP RIGHT: Backend */}
          <SkillCluster 
            title="Backend Architecture" 
            skills={groups.backend} 
            className="lg:justify-self-start"
            accentColor="border-purple-400/20"
            delay={0.4}
          />

          {/* BOTTOM CENTER (Spanning) */}
          <div className="lg:col-span-2 flex justify-center lg:mt-24">
            <SkillCluster 
              title="Languages & Tools" 
              skills={groups.general} 
              center 
              accentColor="border-indigo-400/20"
              delay={0.6}
            />
          </div>

        </div>
      </div>
    </section>
  );
}

function AnimatedPath({ d, color }) {
  return (
    <>
      {/* Base Path (Static/Faint) */}
      <path d={d} stroke="black" strokeWidth="1.5" strokeOpacity="0.08" />
      
      {/* Animated Growth Path */}
      <motion.path 
        d={d} 
        stroke={color} 
        strokeWidth="1.5" 
        strokeOpacity="0.3"
        initial={{ pathLength: 0 }} 
        whileInView={{ pathLength: 1 }} 
        transition={{ duration: 1.5, ease: "easeInOut" }}
        viewport={{ once: true }}
      />

      {/* Energy Pulse Path */}
      <motion.path 
        d={d} 
        stroke={color} 
        strokeWidth="2.5" 
        strokeOpacity="0.6"
        filter="url(#glow)"
        initial={{ pathLength: 0.1, pathOffset: 0 }}
        animate={{ pathOffset: 1 }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "linear",
          repeatDelay: 1
        }}
      />
    </>
  );
}

function SkillCluster({ title, skills, className = "", center = false, delay = 0, accentColor = "" }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      className={`flex flex-col ${center ? 'items-center' : ''} ${className} w-full max-w-xl`}
    >
      <div className={`flex flex-wrap gap-4 justify-center p-6 rounded-3xl border border-transparent hover:${accentColor} transition-all duration-500 bg-white shadow-[0_0_40px_rgba(0,0,0,0.02)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.05)]`}>
        {skills.map((skill, idx) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: delay + (idx * 0.05) }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.08, y: -2 }}
            className="px-5 py-2.5 bg-neutral-50 border border-neutral-200 rounded-xl text-neutral-800 text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2.5 cursor-default group hover:bg-white hover:border-black/10 hover:shadow-lg hover:shadow-black/5"
          >
            {skill.icon_url && (
              <img src={skill.icon_url} alt="" className="w-4 h-4 object-contain opacity-50 group-hover:opacity-100 transition-opacity" />
            )}
            {skill.name}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
