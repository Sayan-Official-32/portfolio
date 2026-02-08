import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function SkillDetail() {
  const { skillName } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-10">
      
      <motion.h1
        className="text-4xl font-bold mb-6 capitalize"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {skillName.replace("-", " ")}
      </motion.h1>

      <p className="max-w-xl text-center text-lg mb-8">
        This page contains details, projects, and experience related to{" "}
        <span className="font-bold">
          {skillName.replace("-", " ")}
        </span>.
      </p>

      <button
        onClick={() => navigate(-1)}
        className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
      >
        Go Back
      </button>
    </div>
  );
}
