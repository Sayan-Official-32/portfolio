import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { supabase } from '../utils/supabase';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function Certifications() {
  const [certifications, setCertifications] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    fetchCertifications();
  }, []);

  const fetchCertifications = async () => {
    const { data, error } = await supabase
      .from('certifications')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setCertifications(data);
    }
  };

  const sortedCerts = [...certifications].sort((a, b) => {
    let valA, valB;
    if (sortBy === 'title') {
      valA = a.title?.toLowerCase() || '';
      valB = b.title?.toLowerCase() || '';
    } else if (sortBy === 'status') {
      valA = a.credential_url ? 1 : 0;
      valB = b.credential_url ? 1 : 0;
    } else {
      valA = new Date(a.issue_date || a.created_at || 0).getTime();
      valB = new Date(b.issue_date || b.created_at || 0).getTime();
    }
    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const displayCerts = showAll ? sortedCerts : sortedCerts.slice(0, 6);

  return (
    <div className="bg-white px-5 lg:px-28 py-12 lg:py-20" id="certifications">
      <motion.h2
        className="text-2xl lg:text-4xl text-center text-black font-medium tracking-tight"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Certifications</span>
      </motion.h2>
      <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto mb-8">
        Relevant courses, credentials, and achievements in Machine Learning and Software Engineering.
      </p>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
        <div className="flex items-center bg-black/[0.03] border border-black/10 rounded-lg p-1">
          <button onClick={() => setViewMode('grid')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-black' : 'text-gray-400 hover:text-gray-600'}`}>
            Grid
          </button>
          <button onClick={() => setViewMode('compact')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${viewMode === 'compact' ? 'bg-white shadow-sm text-black' : 'text-gray-400 hover:text-gray-600'}`}>
            List
          </button>
        </div>

        <div className="relative">
          <button onClick={() => setShowSortMenu(!showSortMenu)}
            className="flex items-center gap-2 bg-white border border-black/10 rounded-lg px-4 py-2 text-xs font-bold hover:border-purple-500 transition-all shadow-sm">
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
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                  className="absolute left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-0 mt-2 w-44 bg-white border border-black/10 rounded-xl shadow-2xl z-50 p-1 overflow-hidden">
                  {[
                    ['title', 'Name'],
                    ['status', 'Verification Status'],
                    ['created_at', 'Date Issued']
                  ].map(([key, label]) => (
                    <button key={key} onClick={() => { setSortBy(key); setShowSortMenu(false); }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold transition-colors ${sortBy === key ? 'bg-purple-50 text-purple-600' : 'text-gray-500 hover:bg-gray-50'}`}>
                      {label}
                    </button>
                  ))}
                  <div className="h-px bg-black/5 my-1" />
                  <button onClick={() => { setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); setShowSortMenu(false); }}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50 flex items-center justify-between">
                    {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                    <span className="text-[10px] opacity-40">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      <motion.div 
        layout 
        transition={{ 
          layout: { type: "spring", stiffness: 180, damping: 28, mass: 1 } 
        }}
        className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4"}
      >
        <AnimatePresence mode="popLayout">
          {displayCerts.map((cert, index) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ 
                duration: 0.4,
                layout: { type: "spring", stiffness: 180, damping: 28, mass: 1 }
              }}
              onClick={() => cert.image_url && window.open(cert.image_url, '_blank')}
              className={`bg-black/5 border border-black/10 backdrop-blur-md rounded-xl shadow-sm hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300 flex ${viewMode === 'grid' ? 'flex-col h-full p-6' : 'flex-row items-center p-4 gap-6'} group ${cert.image_url ? 'cursor-pointer' : 'cursor-default'}`}
            >
              {cert.image_url ? (
                <motion.div 
                  layout
                  className={`${viewMode === 'grid' ? 'w-full h-48 mb-5' : 'w-24 h-24 sm:w-32 sm:h-32'} overflow-hidden rounded-lg border border-black/10 bg-black/5 flex items-center justify-center relative group-hover:border-cyan-500/30 transition-colors shrink-0`}
                >
                  <Document
                    file={cert.image_url}
                    loading={<div className="animate-pulse bg-gray-200 w-full h-full" />}
                  >
                    <Page
                      pageNumber={1}
                      width={300} 
                      scale={viewMode === 'grid' ? 1 : 0.5}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                    />
                  </Document>
                  <div className="absolute inset-0 bg-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                    <span className="text-cyan-600 font-bold px-3 py-1.5 border-2 border-cyan-500 rounded-lg shadow-sm text-[10px]">View PDF</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div layout className="bg-gradient-to-br from-purple-500 to-cyan-500 text-white w-12 h-12 flex items-center justify-center rounded-lg shrink-0 shadow-lg">
                  <FiAward size={24} />
                </motion.div>
              )}
              <motion.div layout className="flex-grow min-w-0">
                <motion.h3 layout className={`font-bold leading-tight text-black group-hover:text-cyan-600 transition-colors ${viewMode === 'grid' ? 'text-xl' : 'text-base sm:text-lg truncate'}`}>{cert.title}</motion.h3>
                <motion.p layout className="text-purple-600 text-xs mt-1 mb-2 font-semibold tracking-wide">{cert.issuer} {cert.issue_date && `• ${cert.issue_date}`}</motion.p>
                
                <AnimatePresence>
                  {viewMode === 'grid' && (
                    <motion.p 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-gray-600 text-sm flex-grow whitespace-pre-wrap leading-relaxed overflow-hidden"
                    >
                      {cert.description}
                    </motion.p>
                  )}
                </AnimatePresence>
                
                {cert.credential_url && (
                  <motion.div layout className={`${viewMode === 'grid' ? 'mt-5 pt-5 border-t border-black/10' : 'mt-2'}`}>
                    <a href={cert.credential_url} target="_blank" rel="noopener noreferrer" 
                      onClick={(e) => e.stopPropagation()}
                      className="text-[11px] font-bold bg-black/5 border border-black/20 text-black px-4 py-2 rounded-lg inline-block hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all duration-300">
                      Verify &rarr;
                    </a>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>

        {certifications.length === 0 && (
          <div className="col-span-full">
            <p className="text-gray-500 text-center italic mt-4">Certifications rolling in soon.</p>
          </div>
        )}

        {certifications.length > 6 && (
          <div className="col-span-full flex justify-center mt-8">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-10 py-4 rounded-xl font-bold hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] hover:scale-105 transition-all duration-300 tracking-wider shadow-xl"
            >
              {showAll ? "Show Less" : "Show More . . "}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
