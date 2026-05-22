import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";
function Contact() {

const [form, setForm] = useState({
  name: "",
  email: "",
  message: "",
});

const handleChange = (e) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value,
  });
};

const sendWhatsApp = (e) => {
  e.preventDefault();

  const text = `
*New Portfolio Contact*

👤 Name: ${form.name}

📧 Email: ${form.email}

💬 Message:
${form.message}
`;

  window.open(
    `https://wa.me/918905908173?text=${encodeURIComponent(text)}`,
    "_blank"
  );
};

  return (
    <section
      id="contact"
      className="bg-[#050816] py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-5xl font-bold text-center text-lime-400 mb-16">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="bg-black/40 border border-lime-400 rounded-2xl p-8">

            <h3 className="text-3xl font-bold text-white mb-6">
              Let's Connect 🚀
            </h3>

            <div className="space-y-6 text-gray-300">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-lime-400 text-xl" />
                <span>sandeepsuman344@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-lime-400 text-xl" />
                <span>+91 8905908173</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-lime-400 text-xl" />
                <span>Nadiya nagar indore (MP) india</span>
              </div>

            </div>
          </div>

          {/* Right Side Form */}
          <form
  onSubmit={sendWhatsApp}
  className="max-w-xl mx-auto space-y-4"
>
  <input
    type="text"
    name="name"
    placeholder="Your Name"
    value={form.name}
    onChange={handleChange}
    className="w-full p-4 bg-gray-900 text-white rounded"
    required
  />

  <input
    type="email"
    name="email"
    placeholder="Your Email"
    value={form.email}
    onChange={handleChange}
    className="w-full p-4 bg-gray-900 text-white rounded"
    required
  />

  <textarea
    name="message"
    rows="5"
    placeholder="Your Message"
    value={form.message}
    onChange={handleChange}
    className="w-full p-4 bg-gray-900 text-white rounded"
    required
  />

  <button
    type="submit"
    className="
      bg-lime-400
      text-black
      px-6
      py-3
      rounded-lg
      font-bold
      hover:scale-105
      transition
    "
  >
    Send on WhatsApp
  </button>
</form>

        </div>

      </div>
    </section>
  );
}

export default Contact;