import { TypeAnimation } from "react-type-animation";
function Hero() {
  return (
    <section className="min-h-screen bg-[#050816] flex items-center justify-center px-8">

       <div className="relative text-center">

        {/* Profile Circle */}
        <div className="w-40 h-40 rounded-full border-4 border-lime-400 mx-auto mb-8 flex items-center justify-center text-5xl font-bold text-lime-400 animate-pulse">
          <img
    src="/profile.jpeg"
    alt="Sandeep"
    className="w-full h-full rounded-full object-cover border-4 border-lime-400 shadow-[0_0_30px_rgba(163,230,53,0.8)]"
    />
        </div>

        <h2 className="text-2xl text-gray-300 mb-3">
          Hi, I'm
        </h2>

        <h1 className="text-7xl font-bold text-lime-400">
          Sandeep
        </h1>

        <TypeAnimation
  sequence={[
    "React Developer",
    1500,
    "Python Developer",
    1500,
    "AI Enthusiast",
    1500,
  ]}
  speed={40}
  repeat={Infinity}
  className="text-2xl text-lime-400 font-semibold mt-5 block"
/>

        <p className="max-w-2xl mx-auto mt-6 text-gray-400">
          Passionate about building modern web applications,
          solving problems and creating intelligent digital experiences.
        </p>

        <div className="mt-10 flex justify-center gap-5">

          <button className="bg-lime-400 text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition">
           <a
  href="/sandeep_suman_reasume.pdf"
  download
  className="
  bg-lime-400
  text-black
  px-1
  py-1
  rounded-full
  font-bold
  hover:scale-105
  transition
  "
>
  Download Resume
</a>
          </button>

          <button className="border border-lime-400 text-lime-400 px-6 py-3 rounded-full hover:bg-lime-400 hover:text-black transition">
           <a href="#contact">Contact Me</a> 
          </button>

          

        </div>

      </div>

    </section>
  )
}

export default Hero