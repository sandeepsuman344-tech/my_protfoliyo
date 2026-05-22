function Navbar({ setOpenChat }) {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-lime-500 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-lime-400">
          <a href="#home">#Coder*</a>
        </h1>

        <ul className="hidden md:flex gap-8 text-white">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button
          onClick={() => setOpenChat(true)}
          className="
          bg-lime-400
          text-black
          px-5
          py-2
          rounded-full
          font-semibold
          hover:scale-105
          transition
          "
        >
          AI Assistant
        </button>

      </div>
    </nav>
  );
}

export default Navbar;