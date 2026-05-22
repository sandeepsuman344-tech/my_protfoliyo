import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

function Projects() {
  const projects = [
    {
      title: "AI Portfolio",
      description:
        "A modern personal portfolio built using React, Tailwind CSS and Framer Motion. Features dark theme, animations, interactive UI and AI-powered concepts.",
      image: "/sandeep3.png",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      github: "https://my-protfoliyo-ten.vercel.app/",
      demo: "https://your-demo-link.com",
      featured: true,
    },

    {
      title: "Task Manager",
      description:
        "A task management application where users can create, update and delete tasks. Clean UI with responsive design and smooth user experience.",
      image: "/tasks.png",
      tech: ["React", "JavaScript", "CSS","FSTAPI","MYSQL"],
      github: "https://github.com/yourgithub",
      demo: "https://your-demo-link.com",
      featured: false,
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#050816] py-10 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-lime-400 mb-16">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="
              bg-black/40
              border border-lime-400
              rounded-2xl
              overflow-hidden
              hover:shadow-[0_0_30px_rgba(163,230,53,0.7)]
              transition
              "
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-80 objectfit-cover"
              />

              <div className="p-6">

                {project.featured && (
                  <span className="bg-lime-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                    ⭐ Featured Project
                  </span>
                )}

                <h3 className="text-3xl font-bold text-white mt-4">
                  {project.title}
                </h3>

                <p className="text-gray-300 mt-4 leading-7">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="
                      px-3 py-1
                      rounded-full
                      text-sm
                      bg-lime-400/10
                      text-lime-400
                      border border-lime-400
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-8">

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="
                    flex items-center gap-2
                    bg-lime-400
                    text-black
                    px-5 py-3
                    rounded-lg
                    font-semibold
                    "
                  >
                    <FiExternalLink />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                    flex items-center gap-2
                    border border-lime-400
                    text-lime-400
                    px-5 py-3
                    rounded-lg
                    "
                  >
                    <FaGithub />
                    GitHub
                  </a>

                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;