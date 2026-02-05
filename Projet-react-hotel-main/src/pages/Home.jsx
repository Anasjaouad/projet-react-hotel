import { Link } from "react-router-dom";
import videoBg from "../assets/vd1.mp4"; // الفيديو ديالك
import CitiesSlider from "../components/citiesSlider";
import ClientsReviews from "../components/ClientsReviews";
import WhyChooseUs from "../components/WhyChooseUs";

export default function Home() {
  return (
    <div className="space-y-24">

      {/* ========================= Section 1: Hero Video ========================= */}
      <section className="relative h-screen w-full overflow-hidden">
        <video autoPlay loop muted className="absolute inset-0 w-full h-full object-cover m-0">
          <source src={videoBg} type="video/mp4" />
          {/* fallback text */}
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in">
            Find your perfect stay with <span className="text-accent">StayReact</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-2xl mb-6 max-w-2xl">
            Discover modern apartments and comfortable stays across Morocco.
          </p>
          <div className="flex gap-4">
            <Link
              to="/listings"
              className="bg-accent text-primary px-6 py-3 rounded-xl font-semibold hover:bg-sky-300 transition"
            >
              Explore Listings
            </Link>
            <Link
              to="/about"
              className="border border-gray-400 px-6 py-3 rounded-xl hover:bg-white hover:text-primary transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ========================= Section 2: VIDEO ========================= */}
      
        <CitiesSlider/>
        <ClientsReviews/>
        <WhyChooseUs/>
      {/* ========================= Section 2: Features ========================= */}
      

      {/* ========================= Section 3: Stats / Testimonials ========================= */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition">
            <h2 className="text-3xl font-bold text-accent">50+</h2>
            <p className="text-gray-600 mt-2">Cities Covered</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition">
            <h2 className="text-3xl font-bold text-accent">1200+</h2>
            <p className="text-gray-600 mt-2">Listings Available</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition">
            <h2 className="text-3xl font-bold text-accent">5000+</h2>
            <p className="text-gray-600 mt-2">Happy Guests</p>
          </div>
        </div>
      </section>

      {/* ========================= Section 4: Map of Morocco ========================= */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center">Map of Morocco</h2>
        <div className="h-96 w-full rounded-xl overflow-hidden shadow-lg">
          <iframe
            title="Morocco Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3203977.510378705!2d-14.809905214085857!3d28.6650873305351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdadf404ea20d61d%3A0x8016040eb28e1e7f!2sMorocco!5e0!3m2!1sen!2sma!4v1705700000000!5m2!1sen!2sma"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* ========================= Section 5: CTA ========================= */}
      <section className="mt-20 text-center">
        <h2 className="text-3xl font-bold text-primary">
          Ready to find your next stay?
        </h2>
        <p className="text-gray-500 mt-2">
          Browse our listings and book your favorite place today.
        </p>
        <Link
          to="/listings"
          className="inline-block mt-6 bg-primary text-white px-8 py-3 rounded-xl hover:bg-slate-800 transition"
        >
          Get Started
        </Link>
      </section>

    </div>
  );
}
