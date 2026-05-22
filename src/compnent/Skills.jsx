import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaGitAlt,
} from "react-icons/fa";

import { SiMysql, SiTailwindcss } from "react-icons/si";

import { motion } from "framer-motion";

function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 size={55} /> },
    { name: "CSS", icon: <FaCss3Alt size={55} /> },
    { name: "JavaScript", icon: <FaJs size={55} /> },
    { name: "React", icon: <FaReact size={55} /> },
    { name: "Python", icon: <FaPython size={55} /> },
    { name: "SQL", icon: <SiMysql size={55} /> },
    { name: "Git", icon: <FaGitAlt size={55} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={55} /> },
  ];

  return (
    <section
      id="skills"
      className=" bg-[#050816] px-8 py-20"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-lime-400 mb-16">
          My Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.08,
                y: -10,
              }}
              className="
              bg-black/40
              border border-lime-400
              rounded-2xl
              p-8
              flex
              flex-col
              items-center
              gap-5
              cursor-pointer
              hover:shadow-[0_0_25px_rgba(163,230,53,0.8)]
              transition
              "
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="text-lime-400"
              >
                {skill.icon}
              </motion.div>

              <h3 className="text-white text-lg font-semibold">
                {skill.name}
              </h3>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;