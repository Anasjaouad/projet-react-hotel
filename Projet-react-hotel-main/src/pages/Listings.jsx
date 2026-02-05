import { useSelector } from "react-redux";
import { useState, useRef, useEffect } from "react";
import Card from "../components/Card";

import bannerImg from "../assets/allrooms_5.jpg"; // 🔴 بدل الصورة

export default function Listings() {
  const logements = useSelector((state) => state.logements.list);

  /* ================= FILTER STATES ================= */
  const [city, setCity] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("all");
  const [type, setType] = useState("all");

  /* ================= LAZY LOAD ================= */
  const [visible, setVisible] = useState(3);
  const loader = useRef(null);
  const [loading, setLoading] = useState(false);

  const cities = ["all", ...new Set(logements.map((l) => l.city))];
  const types = ["all", ...new Set(logements.map((l) => l.type))];

  /* ================= FILTER LOGIC ================= */
  const filteredLogements = logements.filter((l) => {
    if (city !== "all" && l.city !== city) return false;
    if (type !== "all" && l.type !== type) return false;
    if (rating !== "all" && l.rating < rating) return false;
    if (minPrice && l.price < minPrice) return false;
    if (maxPrice && l.price > maxPrice) return false;
    return true;
  });

  /* ================= OBSERVER ================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visible < filteredLogements.length) {
          setLoading(true);
          setTimeout(() => {
            setVisible((prev) =>
              Math.min(prev + 3, filteredLogements.length)
            );
            setLoading(false);
          }, 800);
        }
      },
      { threshold: 1 }
    );

    if (loader.current) observer.observe(loader.current);
    return () => loader.current && observer.unobserve(loader.current);
  }, [filteredLogements.length, visible]);

  useEffect(() => {
    setVisible(3);
  }, [city, minPrice, maxPrice, rating, type]);

  return (
    <div className="space-y-16">

      {/* ================= BANNER SECTION ================= */}
      <section className="relative h-[320px] md:h-[420px] rounded-3xl overflow-hidden">
        <img
          src={bannerImg}
          alt="Listings banner"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/45"></div>

        {/* Text */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Explore Our Listings
          </h1>
          <p className="text-gray-200 max-w-2xl">
            Discover apartments, studios and luxury stays across Morocco.
          </p>
        </div>
      </section>

      {/* ================= FILTER BAR ================= */}
      <div
        className="
          bg-white rounded-2xl shadow-lg p-6
          grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4
        "
      >
        <select value={city} onChange={(e) => setCity(e.target.value)} className="filter-input">
          {cities.map((c) => (
            <option key={c} value={c}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>

        <select value={type} onChange={(e) => setType(e.target.value)} className="filter-input">
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Min price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="filter-input"
        />

        <input
          type="number"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="filter-input"
        />

        <select value={rating} onChange={(e) => setRating(e.target.value)} className="filter-input">
          <option value="all">All ratings</option>
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐+</option>
          <option value="3">⭐⭐⭐+</option>
        </select>
      </div>

      {/* ================= GRID ================= */}
      {filteredLogements.length === 0 ? (
        <p className="text-gray-500 text-center">No listings found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLogements.slice(0, visible).map((logement) => (
            <Card key={logement.id} logement={logement} />
          ))}
        </div>
      )}

      {/* ================= SPINNER ================= */}
      {loading && (
        <div className="flex justify-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      <div ref={loader} className="h-10"></div>

      {/* ================= INPUT STYLE ================= */}
      <style>
        {`
          .filter-input {
            border: 1px solid #e5e7eb;
            padding: 0.6rem 0.9rem;
            border-radius: 0.75rem;
            outline: none;
            transition: all .3s;
          }
          .filter-input:focus {
            border-color: #38bdf8;
            box-shadow: 0 0 0 2px rgba(56,189,248,.3);
          }
        `}
      </style>
    </div>
  );
}
