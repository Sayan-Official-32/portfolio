import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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
      <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto mb-12">
        Relevant courses, credentials, and achievements in Machine Learning and Software Engineering.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(showAll ? certifications : certifications.slice(0, 6)).map((cert, index) => (
          <motion.div
            key={cert.id}
            className="p-6 bg-black/5 border border-black/10 backdrop-blur-md rounded-xl shadow-sm hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {cert.image_url ? (
              <div className="w-full h-48 overflow-hidden rounded-lg mb-5 border border-black/10 bg-black/5 flex items-center justify-center cursor-pointer relative group-hover:border-cyan-500/30 transition-colors" onClick={() => window.open(cert.image_url, '_blank')}>
                <Document
                  file={cert.image_url}
                  loading={<p className="text-sm text-gray-500">Loading PDF...</p>}
                  error={<p className="text-sm text-red-500">Failed to load PDF</p>}
                >
                  <Page
                    pageNumber={1}
                    width={300}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                  />
                </Document>
                <div className="absolute inset-0 bg-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                  <span className="text-cyan-600 font-bold px-4 py-2 border-2 border-cyan-500 rounded-lg shadow-sm">View Full PDF</span>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-purple-500 to-cyan-500 text-white w-12 h-12 flex items-center justify-center rounded-lg mb-5 shrink-0 shadow-lg">
                <FiAward size={24} />
              </div>
            )}
            <h3 className="font-bold text-xl leading-tight text-black group-hover:text-cyan-600 transition-colors">{cert.title}</h3>
            <p className="text-purple-600 text-sm mt-1.5 mb-4 font-semibold tracking-wide">{cert.issuer} {cert.issue_date && `• ${cert.issue_date}`}</p>
            <p className="text-gray-600 text-sm flex-grow whitespace-pre-wrap leading-relaxed">{cert.description}</p>

            {cert.credential_url && (
              <div className="mt-5 pt-5 border-t border-black/10">
                <a href={cert.credential_url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold bg-black/5 border border-black/20 text-black px-5 py-2.5 rounded-lg inline-block hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 hover:text-white hover:border-transparent hover:shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all duration-300">
                  Verify Credential &rarr;
                </a>
              </div>
            )}
          </motion.div>
        ))}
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
      </div>
    </div>
  );
}
