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
          My journey into Machine Learning started with a simple curiosity — <span className="text-black font-semibold">why do patterns in data always tell a story?</span> That question led me deep into Python, statistics, and the elegant mathematics behind predictive models. Today I turn that curiosity into code every single day.
        </p>

        <p className="text-gray-600 text-sm/6 lg:text-base mt-3 lg:mt-5">
          I specialize in the full ML workflow: data wrangling, feature engineering, model building, and evaluation. I enjoy the unglamorous work of cleaning messy datasets just as much as the excitement of watching a model converge and beat a baseline.
        </p>

        <p className="text-gray-600 text-sm/6 lg:text-base mt-3 lg:mt-5">
          My target is to build ML systems that are not just accurate, but <span className="text-purple-600 font-semibold">explainable and production-ready</span> — because a model that nobody can deploy or trust is just a research artifact.
        </p>

        <p className="text-gray-600 text-sm/6 lg:text-base mt-3 lg:mt-5">
          Outside of work I follow <span className="text-cyan-600 font-semibold">early-stage AI startups</span>, write about what I'm learning on <span className="text-cyan-600 font-semibold">LinkedIn</span>, and occasionally contribute to open-source projects. Always open to collaborations and conversations — find my work on <span className="text-black font-semibold">GitHub</span>.
        </p>
      </motion.div>
    </div>
  );
}
