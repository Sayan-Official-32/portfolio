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
    <div className="bg-white px-5 lg:px-28 py-12 lg:py-20 border-t border-gray-100" id="certifications">
      <motion.h2
        className="text-2xl lg:text-4xl text-center text-black"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        My <span className="font-extrabold">Certifications</span>
      </motion.h2>
      <p className="text-center text-gray-500 mt-4 max-w-2xl mx-auto mb-12">
        Relevant courses, credentials, and achievements in Machine Learning and Software Engineering.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(showAll ? certifications : certifications.slice(0, 6)).map((cert, index) => (
          <motion.div
            key={cert.id}
            className="p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {cert.image_url ? (
              <div className="w-full h-48 overflow-hidden rounded mb-4 border bg-gray-50 flex items-center justify-center cursor-pointer relative group" onClick={() => window.open(cert.image_url, '_blank')}>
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
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-bold px-3 py-1 border-2 border-white rounded">View Full PDF</span>
                </div>
              </div>
            ) : (
              <div className="bg-black text-white w-12 h-12 flex items-center justify-center rounded mb-4 shrink-0">
                <FiAward size={24} />
              </div>
            )}
            <h3 className="font-bold text-lg leading-tight">{cert.title}</h3>
            <p className="text-gray-500 text-sm mt-1 mb-3 font-semibold">{cert.issuer} {cert.issue_date && `• ${cert.issue_date}`}</p>
            <p className="text-gray-700 text-sm flex-grow whitespace-pre-wrap">{cert.description}</p>

            {cert.credential_url && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <a href={cert.credential_url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold bg-black text-white px-4 py-2 rounded inline-block hover:bg-gray-800 transition-colors">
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
          <div className="col-span-full flex justify-center mt-6">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-black text-white px-6 py-3 rounded-md font-bold hover:bg-gray-800 transition-colors"
            >
              {showAll ? "Show Less" : "Show More ..."}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
