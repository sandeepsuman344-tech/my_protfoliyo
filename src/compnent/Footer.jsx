import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black border-t border-lime-400 py-10">

      <div className="max-w-6xl mx-auto px-8">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Left */}
          <div>
            <h2 className="text-3xl font-bold text-lime-400">
              Sandeep
            </h2>

            <p className="text-gray-400 mt-3">
              React Developer • Python Developer • AI Enthusiast
            </p>
          </div>

          {/* Center */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#home" className="hover:text-lime-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-lime-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="hover:text-lime-400 transition">
                  Skills
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-lime-400 transition">
                  Projects
                </a>
              </li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Connect With Me
            </h3>

            <div className="flex gap-5 text-3xl">

              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-lime-400 hover:scale-110 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sandeep-suman-1395b2363?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-lime-400 hover:scale-110 transition"
              >
                <FaLinkedin />
              </a>
              

              <a
                href="mailto:youremail@gmail.com"
                className="text-gray-400 hover:text-lime-400 hover:scale-110 transition"
              >
                <FaEnvelope />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="border-t border-lime-400 mt-10 pt-6 text-center">

          <p className="text-gray-500">
            © {new Date().getFullYear()} Sandeep. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;