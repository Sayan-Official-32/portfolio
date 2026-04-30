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

  const categories = useMemo(() => {
    const groups = skills.reduce((acc, skill) => {
      const cat = skill.category?.trim() || "General";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    }, {});
    
    return Object.entries(groups).map(([name, items]) => ({
      name,
      items
    }));
  }, [skills]);

  if (loading) {
    return (
      <div className="bg-white py-24 flex items-center justify-center">
        <p className="text-black/20 font-bold animate-pulse">Initializing Architecture...</p>
      </div>
    );
  }

  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden relative" id="skills">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl max-h-4xl bg-blue-500/[0.02] blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Dynamic Tree Structure */}
        <div className="flex flex-col items-center">
          
          {/* Main Hub */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-12 py-6 bg-white border border-black/5 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.08)] relative z-30 mb-16 group hover:scale-[1.02] transition-transform duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            <h2 className="text-black font-black tracking-[0.4em] text-xl lg:text-3xl uppercase text-center relative z-10">
              Expertise Map
            </h2>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-2 border-black/10 rounded-full z-40" />
          </motion.div>

          {/* Spine and Clusters Container */}
          <div className="w-full relative flex flex-col items-center">
            
            {/* The Spinal Cord (Vertical Line) */}
            <motion.div 
              className="absolute top-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-black/20 via-black/10 to-transparent z-0"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />

            {/* Clusters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-12 lg:gap-y-24 w-full relative z-10">
              {categories.map((cat, idx) => (
                <SkillCluster 
                  key={cat.name}
                  category={cat}
                  index={idx}
                />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function SkillCluster({ category, index }) {
  const isEven = index % 2 === 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`relative flex flex-col ${isEven ? 'md:items-end md:text-right' : 'md:items-start md:text-left'} items-center`}
    >
      {/* Horizontal Connector Line (Desktop Only) */}
      <div className={`hidden md:block absolute top-10 ${isEven ? 'left-full w-16' : 'right-full w-16'} h-px bg-black/10 z-0`}>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 + (index * 0.1) }}
          className="h-full bg-gradient-to-r from-cyan-400/40 to-purple-500/40 shadow-[0_0_8px_rgba(34,211,238,0.3)]"
        />
        {/* Connection Pulse Dot */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 2, delay: index * 0.5 }}
          className={`absolute top-1/2 -translate-y-1/2 ${isEven ? 'left-0' : 'right-0'} w-2 h-2 rounded-full bg-black/10`} 
        />
      </div>

      {/* Cluster Content */}
      <div className="w-full max-w-md group">
        <div className="mb-4 flex items-center gap-3 justify-center md:justify-start">
          <span className={`text-[10px] font-black uppercase tracking-[0.2em] text-black/40 px-3 py-1 rounded-full border border-black/5 bg-neutral-50 group-hover:text-black transition-colors`}>
            {category.name}
          </span>
          <div className="flex-1 h-px bg-black/[0.03] md:group-hover:bg-black/5 transition-colors" />
        </div>

        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {category.items.map((skill, sIdx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: (index * 0.1) + (sIdx * 0.05) }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-4 py-2 bg-white border border-black/[0.05] rounded-xl text-black/60 text-[11px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:border-black/10 hover:text-black"
            >
              {skill.icon_url && (
                <img src={skill.icon_url} alt="" className="w-3.5 h-3.5 object-contain grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
              )}
              {skill.name}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
