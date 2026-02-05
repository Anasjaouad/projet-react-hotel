import { useState } from "react";
import contactImg from "../assets/allrooms_3.jpg"; // 🔴 بدلها بالصورة اللي بغيتها

export default function About() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!"); // هنا ممكن تربطها بالـ API
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="space-y-16">
      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden">
        <img
          src={contactImg}
          alt="About Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white animate-fade-in">
            About Us
          </h1>
          <p className="text-gray-200 mt-2 max-w-2xl">
            Learn more about our platform and get in touch with us.
          </p>
        </div>
      </section>

      {/* ================= MAIN SECTION ================= */}
      <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Info */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-gray-800 animate-fade-in">
            Contact Information
          </h2>
          <p className="text-gray-600">
            Have questions? Reach out to us via phone, email or visit our office.
          </p>

          <div className="space-y-4">
            {/* Phone */}
            <div className="flex items-center gap-4 group hover:text-sky-500 transition duration-500">
              <div className="w-12 h-12 flex items-center justify-center bg-indigo-100 rounded-full transition-transform duration-500 group-hover:rotate-12">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-6 h-6 text-indigo-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.684l1.2 3.6a1 1 0 01-.21 1.09l-2.2 2.2a16 16 0 006.36 6.36l2.2-2.2a1 1 0 011.09-.21l3.6 1.2a1 1 0 01.684.95V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"
                  />
                </svg>
              </div>
              <span className="text-lg font-medium">+212 600 123 456</span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 group hover:text-pink-500 transition duration-500">
              <div className="w-12 h-12 flex items-center justify-center bg-pink-100 rounded-full transition-transform duration-500 group-hover:-rotate-12">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-6 h-6 text-pink-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 8h18a2 2 0 002-2V8a2 2 0 00-2-2H3a2 2 0 00-2 2v6a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span className="text-lg font-medium">contact@hotelhunt.com</span>
            </div>

            {/* Address */}
            <div className="flex items-center gap-4 group hover:text-green-500 transition duration-500">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full transition-transform duration-500 group-hover:rotate-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-6 h-6 text-green-600"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 11c0 2.5-3 6-3 6s-3-3.5-3-6a6 6 0 1112 0c0 2.5-3 6-3 6s-3-3.5-3-6z"
                  />
                </svg>
              </div>
              <span className="text-lg font-medium">
                123 Main Street, Casablanca, Morocco
              </span>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-white rounded-3xl p-8 shadow-xl animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Send Us a Message
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              rows={5}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-sky-500 text-white py-3 rounded-xl font-semibold hover:bg-sky-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ================= ANIMATION STYLE ================= */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 1s ease forwards;
          }
        `}
      </style>
    </div>
  );
}
