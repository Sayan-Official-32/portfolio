import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';

export default function Certifications() {
  return (
    <div className="bg-white px-5 lg:px-28 py-12 lg:py-20 border-t" id="certifications">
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
        {/* Placeholder Certificate - user can replace later */}
        <motion.div 
            className="p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <div className="bg-black text-white w-12 h-12 flex items-center justify-center rounded mb-4">
                <FiAward size={24}/>
            </div>
            <h3 className="font-bold text-lg">Machine Learning Specialization</h3>
            <p className="text-gray-500 text-sm mt-1 mb-3 font-semibold">Coursera / DeepLearning.AI</p>
            <p className="text-gray-700 text-sm">A foundational deep dive into modern supervised and unsupervised learning techniques.</p>
        </motion.div>
      </div>
    </div>
  );
}
