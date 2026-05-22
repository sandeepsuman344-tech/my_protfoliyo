import { useState } from "react";
import Navbar from "./compnent/Navbar";
import Hero from "./compnent/Hero";
import Skills from "./compnent/Skills";
import Projects from "./compnent/Projects";
import About from "./compnent/About";
import Footer from "./compnent/Footer";
import AiAssistant from "./compnent/AiAssistant";
import Contact from "./compnent/Contact";

function App() {
  const [openChat, setOpenChat] = useState(false);

  return (
    <>
      <Navbar setOpenChat={setOpenChat} />

      <Hero />
      <Skills />
      <Projects />
      <About />
      <Contact/>
      <Footer />

      <AiAssistant
        openChat={openChat}
        setOpenChat={setOpenChat}
      />
    </>
  );
}

export default App;