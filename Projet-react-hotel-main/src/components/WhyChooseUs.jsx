export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose Our Platform?
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            We provide a simple, secure and efficient way to find the perfect
            home that fits your needs.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 mb-6 group-hover:scale-110 transition">
              {/* Home SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9.75L12 4l9 5.75V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1V9.75z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Wide Choice
            </h3>
            <p className="text-gray-500">
              Browse hundreds of verified listings across different cities with
              detailed information.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-6 group-hover:scale-110 transition">
              {/* Shield SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              Secure & Trusted
            </h3>
            <p className="text-gray-500">
              All listings are reviewed to ensure security, transparency and
              reliability.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300">
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-pink-100 text-pink-600 mb-6 group-hover:scale-110 transition">
              {/* Headset SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 1.75a10 10 0 00-10 10v7a3 3 0 003 3h2a3 3 0 003-3v-4a3 3 0 00-3-3H7"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              24/7 Support
            </h3>
            <p className="text-gray-500">
              Our support team is always available to help you at every step.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h4 className="text-3xl font-bold text-indigo-600">500+</h4>
            <p className="text-gray-500">Listings</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-purple-600">120+</h4>
            <p className="text-gray-500">Cities</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-pink-600">2K+</h4>
            <p className="text-gray-500">Happy Clients</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-indigo-600">24/7</h4>
            <p className="text-gray-500">Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}
