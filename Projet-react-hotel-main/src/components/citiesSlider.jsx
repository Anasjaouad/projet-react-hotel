import { useEffect, useRef } from "react";
import {Link, useNavigate } from "react-router-dom";

import allrooms_1 from "../assets/allrooms_1.jpg";
import allrooms_2 from "../assets/allrooms_1.jpg";
import allrooms_3 from "../assets/allrooms_3.jpg";
import allrooms_4 from "../assets/allrooms_4.jpg";
import allrooms_5 from "../assets/allrooms_5.jpg";
const cities = [
  { name: "Casablanca", image: allrooms_1 },
  { name: "Marrakech", image: allrooms_2 },
  { name: "Agadir", image: allrooms_3 },
  { name: "Tanger", image: allrooms_4 },
  { name: "Fes", image: allrooms_5 },
];
export default function CitiesSlider() {
  return (
    <section className="py-24 overflow-hidden bg-slate-50">

      {/* ===== Title ===== */}
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 wave">
        {"Explore Top Cities".split("").map((char, i) => (
          <span key={i} style={{ "--i": i }}>
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h2>

      {/* ===== Slider ===== */}
      <div className="relative w-full overflow-hidden">
        <div className="slider-track gap-8 px-8">

          {[...cities, ...cities].map((city, index) => (
            <Link
              to="/listings"
              key={index}
              className="
                group relative min-w-[300px] md:min-w-[360px] h-[420px]
                rounded-3xl overflow-hidden shadow-2xl
                transition-transform duration-500 hover:-translate-y-3
              "
            >
              {/* Image */}
              <img
                src={city.image}
                alt={city.name}
                className="
                  w-full h-full object-cover
                  transition-transform duration-700
                  group-hover:scale-110
                "
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition"></div>

              {/* Text */}
              <div className="absolute bottom-8 left-8">
                <h3
                  className="
                    text-3xl font-bold text-white
                    transition-all duration-500
                    group-hover:text-sky-400
                    group-hover:translate-x-2
                  "
                >
                  {city.name}
                </h3>
                <p className="text-gray-200 text-sm mt-1">
                  View listings →
                </p>
              </div>
            </Link>
          ))}

        </div>
      </div>

    </section>
  );
}
