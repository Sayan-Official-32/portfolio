import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-white px-5 lg:px-28 py-12 lg:py-20 flex justify-between flex-col lg:flex-row" id="about">
      <motion.div
        className="lg:w-1/2 flex items-center justify-center p-4"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10 }}
        viewport={{ once: true }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 blur-3xl animate-pulse rounded-full pointer-events-none" />
          <img className="w-full max-w-[300px] lg:max-w-[450px] object-contain drop-shadow-2xl relative z-10" src="\assets\large-pic\about-me.png" alt="About Me Illustration" />
        </div>
      </motion.div>

      <motion.div
        className="lg:w-1/2 bg-black/5 border border-black/10 backdrop-blur-md rounded-3xl p-6 lg:p-10 shadow-lg relative overflow-hidden text-black"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[50px] rounded-full pointer-events-none" />
        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0 font-medium tracking-tight">
          About <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Me</span>
        </h2>

        <p className="text-gray-600 text-sm/6 lg:text-base mt-5 lg:mt-10">
          I am a passionate Machine Learning enthusiast working towards becoming a Machine Learning Engineer. I have hands-on experience with Python, data preprocessing, exploratory data analysis, and building machine learning models.
        </p>

        <p className="text-gray-600 text-sm/6 lg:text-base mt-3 lg:mt-5">
          I enjoy understanding data, cleaning it, and transforming it into meaningful insights that can drive intelligent decision-making. I am particularly interested in applying machine learning techniques to real-world problems and improving model performance through experimentation.
        </p>

        <p className="text-gray-600 text-sm/6 lg:text-base mt-3 lg:mt-5">
          My goal is to continuously learn, build practical ML projects, and grow as a problem-solver in the field of Artificial Intelligence and Data Science.
        </p>
        <p className="text-gray-600 text-sm/6 lg:text-base mt-3 lg:mt-5">
          Beyond coding, I enjoy sharing insights on <span className="text-cyan-600 font-semibold">Linkedin</span>, and following the journey of <span className="text-purple-600 font-semibold">early-stage startups</span>. Feel free to follow me on <span className="text-cyan-600 font-semibold">Linkedin</span> or check out my projects on <span className="text-black font-semibold flex-inline items-center justify-center">GitHub</span>.
        </p>
      </motion.div>
    </div>
  );
}
