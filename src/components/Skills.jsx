import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "../utils/supabase";
import {
  FiMonitor, FiServer, FiCpu, FiLayers, FiDatabase,
  FiCode, FiBox, FiZap, FiGlobe, FiCloud, FiShield, FiStar,
  FiActivity, FiAward, FiPackage, FiTool, FiTerminal, FiSettings
} from "react-icons/fi";

const ICON_MAP = {
  monitor: FiMonitor, server: FiServer, cpu: FiCpu, layers: FiLayers,
  database: FiDatabase, code: FiCode, box: FiBox, zap: FiZap,
  globe: FiGlobe, cloud: FiCloud, shield: FiShield, brain: FiActivity,
  dataset: FiDatabase, python: FiTerminal, docker: FiPackage,
  tool: FiTool, terminal: FiTerminal, settings: FiSettings, award: FiAward,
};

// Each palette tuned for dark backgrounds
// Each palette tuned for white/light backgrounds
const PALETTES = [
  { from: "#6366f1", to: "#8b5cf6", glow: "rgba(99,102,241,0.18)",  border: "rgba(99,102,241,0.15)",  bg: "rgba(99,102,241,0.06)"  },
  { from: "#0891b2", to: "#0ea5e9", glow: "rgba(8,145,178,0.18)",   border: "rgba(8,145,178,0.15)",   bg: "rgba(8,145,178,0.06)"   },
  { from: "#db2777", to: "#f43f5e", glow: "rgba(219,39,119,0.18)",  border: "rgba(219,39,119,0.15)",  bg: "rgba(219,39,119,0.06)"  },
  { from: "#059669", to: "#0d9488", glow: "rgba(5,150,105,0.18)",   border: "rgba(5,150,105,0.15)",   bg: "rgba(5,150,105,0.06)"   },
  { from: "#d97706", to: "#ea580c", glow: "rgba(217,119,6,0.18)",   border: "rgba(217,119,6,0.15)",   bg: "rgba(217,119,6,0.06)"   },
  { from: "#7c3aed", to: "#a21caf", glow: "rgba(124,58,237,0.18)",  border: "rgba(124,58,237,0.15)",  bg: "rgba(124,58,237,0.06)"  },
];

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [skillsRes, catsRes] = await Promise.all([
        supabase.from("skills").select("*").order("priority", { ascending: true }),
        supabase.from("skill_categories").select("*").order("display_order", { ascending: true }),
      ]);
      if (!skillsRes.error) setSkills(skillsRes.data || []);
      if (!catsRes.error) setCategories(catsRes.data || []);
      setLoading(false);
    };
    fetchData();
  }, []);

  const grouped = useMemo(() =>
    categories.map(cat => ({ ...cat, items: skills.filter(s => s.category_id === cat.id) })),
    [skills, categories]
  );

  const totalSkills = skills.length;
  const featuredCount = skills.filter(s => s.is_featured).length;

  if (loading) {
    return (
      <div className="bg-white w-full py-16 flex items-center justify-center min-h-[300px]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 rounded-full border-4 border-purple-100" />
            <div className="absolute inset-0 rounded-full border-4 border-t-purple-500 animate-spin" />
          </div>
          <p className="text-black/30 font-bold tracking-[0.3em] uppercase text-[10px]">Loading Expertise...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white w-full px-5 lg:px-28 py-8 lg:py-16" id="skills">

      {/* ── Section Heading — matches other sections exactly ── */}
      <motion.h2
        className="text-2xl lg:text-4xl text-center text-black font-medium"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My{" "}
        <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
          Skills
        </span>
      </motion.h2>

      <p className="text-center text-[#71717A] mt-4 mb-6 lg:mb-10 max-w-2xl mx-auto">
        Technologies and tools I use to build intelligent, scalable systems.
      </p>

      {/* ── Stats Row ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="flex items-center justify-center gap-8 lg:gap-14 mb-8 lg:mb-10"
      >
        {[
          { label: "Total Skills",  value: totalSkills,      gradient: "from-purple-600 to-indigo-600" },
          { label: "Categories",    value: categories.length, gradient: "from-cyan-600 to-blue-600"    },
          { label: "Featured",      value: featuredCount,     gradient: "from-pink-600 to-rose-600"    },
        ].map(({ label, value, gradient }) => (
          <div key={label} className="text-center">
            <div className={`text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r ${gradient}`}>
              {value}
            </div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-black/30 mt-1">{label}</div>
          </div>
        ))}
      </motion.div>

      {/* ── Cards Grid ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {grouped.map((cat, idx) => {
            const p = PALETTES[idx % PALETTES.length];
            const IconComp = ICON_MAP[cat.icon_name] || FiLayers;
            const isHovered = hoveredCard === cat.id;

            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                onHoverStart={() => setHoveredCard(cat.id)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative rounded-2xl p-6 lg:p-7 flex flex-col overflow-hidden cursor-default"
                style={{
                  background: isHovered
                    ? `linear-gradient(145deg, ${p.bg}, rgba(255,255,255,0.9))`
                    : "#fff",
                  border: `1.5px solid ${isHovered ? p.from + "40" : "rgba(0,0,0,0.07)"}`,
                  boxShadow: isHovered
                    ? `0 8px 40px ${p.glow}, 0 2px 8px rgba(0,0,0,0.06)`
                    : "0 2px 12px rgba(0,0,0,0.05)",
                  transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
                  transform: isHovered ? "translateY(-5px)" : "translateY(0)",
                }}
              >
                {/* Top accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl transition-all duration-500"
                  style={{
                    background: `linear-gradient(to right, ${p.from}, ${p.to})`,
                    opacity: isHovered ? 1 : 0.3,
                  }}
                />

                {/* Watermark icon */}
                <div
                  className="absolute -bottom-6 -right-6 w-36 h-36 pointer-events-none transition-all duration-500"
                  style={{
                    color: p.from,
                    opacity: isHovered ? 0.12 : 0.05,
                    transform: isHovered ? "scale(1.1) rotate(-5deg)" : "scale(1)",
                  }}
                >
                  <IconComp className="w-full h-full" />
                </div>

                {/* ── Card Header ── */}
                <div className="flex items-start gap-4 mb-5 relative z-10">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                    style={{
                      background: p.bg,
                      border: `1px solid ${p.border}`,
                      boxShadow: isHovered ? `0 0 20px ${p.glow}` : "none",
                      transform: isHovered ? "scale(1.1)" : "scale(1)",
                    }}
                  >
                    <IconComp className="w-5 h-5" style={{ color: p.from }} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-black text-[14px] uppercase tracking-wider text-black leading-tight">
                      {cat.name}
                    </h3>
                    {cat.items.length > 0 && (
                      <p className="text-[11px] font-semibold mt-0.5" style={{ color: p.from }}>
                        {cat.items.length} {cat.items.length === 1 ? "skill" : "skills"}
                      </p>
                    )}
                  </div>

                  {cat.items.some(s => s.is_featured) && (
                    <div
                      className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                      style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)", boxShadow: "0 0 12px rgba(245,158,11,0.5)" }}
                    >
                      <FiStar size={10} className="text-white" />
                    </div>
                  )}
                </div>

                {/* Description */}
                {cat.description?.trim() && (
                  <p className="text-[13px] text-black/45 leading-relaxed mb-4 font-medium relative z-10">
                    {cat.description}
                  </p>
                )}

                {/* ── Skill Pills ── */}
                <div className="flex-1 relative z-10">
                  {cat.items.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map((skill, sIdx) => (
                        <motion.span
                          key={skill.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.05 + sIdx * 0.04, duration: 0.25 }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide transition-all duration-200"
                          style={
                            skill.is_featured
                              ? {
                                  background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                                  color: "#fff",
                                  boxShadow: `0 2px 10px ${p.glow}`,
                                  border: "1px solid transparent",
                                }
                              : {
                                  background: p.bg,
                                  color: p.from,
                                  border: `1px solid ${p.border}`,
                                }
                          }
                        >
                          {skill.is_featured && <FiStar size={8} />}
                          {skill.name}
                        </motion.span>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 bg-black/[0.02] rounded-xl border border-dashed border-black/[0.07] px-4 py-5">
                      <IconComp className="w-3.5 h-3.5 text-black/20" />
                      <p className="text-[10px] font-bold uppercase tracking-widest text-black/25">No skills yet</p>
                    </div>
                  )}
                </div>
              </motion.div>
            );
        })}
      </motion.div>

      {/* ── Empty State ── */}
      {grouped.length === 0 && (
        <div className="text-center py-16">
          <div className="w-14 h-14 bg-black/[0.03] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-black/[0.06]">
            <FiLayers className="w-6 h-6 text-black/20" />
          </div>
          <p className="text-black/30 font-bold uppercase tracking-widest text-sm">No skills configured yet</p>
        </div>
      )}
    </div>
  );
}
