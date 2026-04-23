import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="px-5 lg:px-28 py-12 lg:py-20 flex justify-between flex-col lg:flex-row" id="about">
      <motion.div
        className="lg:w-1/2 flex items-center justify-center p-4"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10 }}
        viewport={{ once: true }}
      >
        <img className="w-full max-w-[300px] lg:max-w-[450px] object-contain drop-shadow-md" src="\assets\large-pic\about-me.png" alt="About Me Illustration" />
      </motion.div>

      <motion.div
        className="lg:w-1/2"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 80, damping: 10, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="lg:text-4xl text-2xl mt-4 lg:mt-0">
          About <span className="font-extrabold">Me</span>
        </h2>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-10">
          I am a passionate Machine Learning enthusiast working towards becoming a Machine Learning Engineer. I have hands-on experience with Python, data preprocessing, exploratory data analysis, and building machine learning models.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          I enjoy understanding data, cleaning it, and transforming it into meaningful insights that can drive intelligent decision-making. I am particularly interested in applying machine learning techniques to real-world problems and improving model performance through experimentation.
        </p>

        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          My goal is to continuously learn, build practical ML projects, and grow as a problem-solver in the field of Artificial Intelligence and Data Science.
        </p>
        <p className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          Beyond coding, I enjoy sharing insights on **Linkedin**, and following the journey of **early-stage startups**. Feel free to follow me on **Linkedin** or check out my projects on **GitHub**.
        </p>
      </motion.div>
    </div>
  );
}
