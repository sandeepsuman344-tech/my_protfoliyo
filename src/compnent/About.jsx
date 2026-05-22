import { motion } from "framer-motion";

function About() {
  const journey = [
    {
      year: "2023",
      title: "Started BCA",
      desc: "Started learning programming and computer fundamentals.",
    },
    {
      year: "2024",
      title: "Full-Stack Development",
      desc: "Learned HTML, CSS, JavaScript and React , pyton , Fast Api , MySql.",
    },
    {
      year: "2025",
      title: "Projects & AI",
      desc: "Built Task Manager and AI Portfolio while exploring AI tools.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-[#050816] px-8 py-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-5xl font-bold text-center text-lime-400 mb-16">
          About Me
        </h2>

        {/* About Card */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="
          bg-black/40
          border border-lime-400
          rounded-3xl
          p-8
          mb-16
          "
        >
          <h3 className="text-3xl font-bold text-white mb-5">
            Hi, I'm Sandeep 👋
          </h3>

          <p className="text-gray-300 leading-8 text-lg">
            I am a BCA student and passionate React Developer.
            I enjoy building modern web applications and learning
            new technologies. Currently I am improving my skills in
            React, Python, SQL and Artificial Intelligence.
          </p>
        </motion.div>

        {/* Education + Goal */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="
            bg-black/40
            border border-lime-400
            rounded-2xl
            p-8
            "
          >
            <h3 className="text-2xl text-lime-400 font-bold mb-4">
              Education
            </h3>

            <p className="text-gray-300">
              Bachelor of Computer Applications (BCA)
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="
            bg-black/40
            border border-lime-400
            rounded-2xl
            p-8
            "
          >
            <h3 className="text-2xl text-lime-400 font-bold mb-4">
              Career Goal
            </h3>

            <p className="text-gray-300">
              My goal is to become a Full Stack Developer
              and work on real Projects.
            </p>
          </motion.div>

        </div>

        {/* Timeline */}
        <h3 className="text-4xl text-center text-lime-400 font-bold mb-12">
          My Journey
        </h3>

        <div className="relative border-l-4 border-lime-400 ml-6">

          {journey.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="mb-12 ml-8"
            >
              <div className="absolute w-4 h-4 bg-lime-400 rounded-full -left-[10px]"></div>

              <h4 className="text-lime-400 text-xl font-bold">
                {item.year}
              </h4>

              <h5 className="text-white text-2xl font-semibold mt-2">
                {item.title}
              </h5>

              <p className="text-gray-300 mt-2">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;