import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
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

const PALETTES = [
  { from: "#3b82f6", to: "#06b6d4", shadow: "rgba(59,130,246,0.15)", light: "#eff6ff" },
  { from: "#8b5cf6", to: "#6366f1", shadow: "rgba(139,92,246,0.15)", light: "#f5f3ff" },
  { from: "#ec4899", to: "#f43f5e", shadow: "rgba(236,72,153,0.15)", light: "#fdf2f8" },
  { from: "#10b981", to: "#14b8a6", shadow: "rgba(16,185,129,0.15)", light: "#f0fdf4" },
  { from: "#f59e0b", to: "#f97316", shadow: "rgba(245,158,11,0.15)", light: "#fffbeb" },
  { from: "#64748b", to: "#334155", shadow: "rgba(100,116,139,0.15)", light: "#f8fafc" },
];

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <div className="bg-white py-24 flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
            <div className="absolute inset-0 rounded-full border-4 border-t-cyan-500 animate-spin" />
          </div>
          <p className="text-black/30 font-bold tracking-[0.3em] uppercase text-[10px]">Loading Expertise...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-white py-12 lg:py-20 relative overflow-hidden" id="skills">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.025)_1px,transparent_1px)] bg-[size:44px_44px] pointer-events-none" />
      {/* Top fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white to-transparent pointer-events-none z-10" />
      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-10" />

      <div className="max-w-6xl mx-auto px-6 relative z-20">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 lg:mb-20 text-center"
        >
          <h2 className="text-4xl lg:text-5xl font-medium tracking-tight text-black leading-none mb-6">
            My <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Skills</span>
          </h2>
          <p className="text-black/40 text-base max-w-xl mx-auto leading-relaxed">
            Technologies and tools I use to build intelligent, scalable systems.
          </p>
        </motion.div>

        {/* ── Cards Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {grouped.map((cat, idx) => {
            const p = PALETTES[idx % PALETTES.length];
            const IconComp = ICON_MAP[cat.icon_name] || FiLayers;
            const hasTags = cat.items.length > 0;
            const hasDesc = cat.description?.trim().length > 0;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: "easeOut" }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group relative bg-white rounded-[28px] p-8 flex flex-col overflow-hidden cursor-default"
                style={{
                  border: `1.5px solid ${p.from}40`,
                  boxShadow: `0 8px 32px ${p.from}15, 0 2px 8px rgba(0,0,0,0.04)`,
                }}
              >
                {/* Hover glow layer */}
                <div
                  className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `0 20px 60px ${p.shadow}, 0 4px 16px ${p.shadow}` }}
                />

                {/* Top gradient bar */}
                <div
                  className="absolute top-0 left-6 right-6 h-[2px] rounded-b-full opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{ background: `linear-gradient(to right, ${p.from}, ${p.to})` }}
                />

                {/* Watermark icon — large, background */}
                <div
                  className="absolute -bottom-6 -right-6 w-36 h-36 opacity-[0.045] group-hover:opacity-[0.09] transition-opacity duration-500 pointer-events-none"
                  style={{ color: p.from }}
                >
                  <IconComp className="w-full h-full" />
                </div>

                {/* ── Card Header ── */}
                <div className="flex items-start gap-4 mb-7 relative z-10">
                  {/* Icon box */}
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${p.from}18, ${p.to}28)`,
                      border: `1.5px solid ${p.from}25`,
                    }}
                  >
                    <IconComp className="w-5 h-5" style={{ color: p.from }} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-black text-[15px] uppercase tracking-wider text-black leading-tight">
                      {cat.name}
                    </h3>
                    {cat.items.length > 0 && (
                      <p className="text-[11px] font-semibold mt-0.5" style={{ color: p.from }}>
                        {cat.items.length} {cat.items.length === 1 ? "skill" : "skills"}
                      </p>
                    )}
                  </div>
                </div>

                {/* ── Card Body ── */}
                <div className="flex-1 flex flex-col relative z-10">
                  {/* Description */}
                  {hasDesc && (
                    <p className="text-[13px] text-black/50 leading-relaxed mb-6 font-medium">
                      {cat.description}
                    </p>
                  )}

                  {/* Skills */}
                  {hasTags ? (
                    hasDesc ? (
                      /* Bullet list for description cards */
                      <ul className="space-y-2.5 mt-auto">
                        {cat.items.map((skill, sIdx) => (
                          <motion.li
                            key={skill.id}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 + sIdx * 0.05 }}
                            className="flex items-center gap-3 text-[13px] text-black/65 font-semibold group/item"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0 group-hover/item:scale-125 transition-transform"
                              style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}
                            />
                            <span className="group-hover/item:text-black transition-colors">{skill.name}</span>
                            {skill.is_featured && (
                              <FiStar size={10} className="shrink-0" style={{ color: "#f59e0b" }} />
                            )}
                          </motion.li>
                        ))}
                      </ul>
                    ) : (
                      /* Tag chips for no-description cards */
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {cat.items.map((skill, sIdx) => (
                          <motion.span
                            key={skill.id}
                            initial={{ opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.05 + sIdx * 0.04 }}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-bold uppercase tracking-wide border transition-all duration-200 ${
                              skill.is_featured
                                ? "text-white border-transparent shadow-[0_4px_15px_rgba(0,0,0,0.1)]"
                                : "bg-gray-50/80 text-black/65 border-black/[0.06] hover:border-black/15 hover:bg-white hover:text-black hover:shadow-sm"
                            }`}
                            style={skill.is_featured ? {
                              background: `linear-gradient(135deg, ${p.from}, ${p.to})`,
                              boxShadow: `0 4px 14px ${p.shadow}`,
                            } : {}}
                          >
                            {skill.is_featured && <FiStar size={9} />}
                            {skill.name}
                          </motion.span>
                        ))}
                      </div>
                    )
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center bg-gray-50/50 rounded-2xl border-2 border-dashed border-black/[0.04] mt-2 py-6">
                      <div className="flex items-center gap-2 opacity-50">
                        <div className="w-6 h-6 rounded-full bg-black/5 flex items-center justify-center">
                          <IconComp className="w-3 h-3 text-black/60" />
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-black/50">No Skills Added</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-8 right-8 h-[1.5px] rounded-t-full opacity-0 group-hover:opacity-60 transition-all duration-500"
                  style={{ background: `linear-gradient(to right, transparent, ${p.from}, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Empty state */}
        {grouped.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-black/5">
              <FiLayers className="w-7 h-7 text-black/20" />
            </div>
            <p className="text-black/30 font-bold uppercase tracking-widest text-sm">No skills configured yet</p>
          </div>
        )}
      </div>
    </section>
  );
}
