import { useEffect, useRef } from "react";

const reviews = [
  {
    name: "Ahmed R.",
    city: "Casablanca",
    comment:
      "Service ممتاز، لقيت الشقة فنهار واحد وبسهولة. تجربة زوينة بزاف!",
    rating: 5,
  },
  {
    name: "Sara M.",
    city: "Marrakech",
    comment:
      "المنصة سهلة فالاستعمال والدعم كيرد بسرعة. أنصح بها بقوة.",
    rating: 4,
  },
  {
    name: "Youssef L.",
    city: "Agadir",
    comment:
      "تصميم زوين وتجربة مستخدم مريحة، خصوصًا فالموبايل.",
    rating: 5,
  },
];

export default function ClientsReviews() {
  const sectionRef = useRef(null);

  // Animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-show");
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 bg-gradient-to-br from-sky-50 via-white to-sky-100 opacity-0"
    >
      {/* ===== Title ===== */}
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-800">
        What Our Clients Say
      </h2>

      {/* ===== Cards ===== */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="
              group bg-white rounded-3xl p-8 shadow-xl
              transition-all duration-500
              hover:-translate-y-4 hover:shadow-2xl
              relative overflow-hidden
            "
          >
            {/* Gradient circle */}
            <div className="
              absolute -top-16 -right-16 w-40 h-40
              bg-sky-400/20 rounded-full
              transition-transform duration-700
              group-hover:scale-125
            "></div>

            {/* Stars */}
            <div className="flex gap-1 mb-4 relative z-10">
              {Array.from({ length: review.rating }).map((_, i) => (
                <span key={i} className="text-yellow-400 text-lg">★</span>
              ))}
            </div>

            {/* Comment */}
            <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
              “{review.comment}”
            </p>

            {/* Client */}
            <div className="relative z-10">
              <h4 className="
                font-bold text-lg text-slate-800
                group-hover:text-sky-500 transition
              ">
                {review.name}
              </h4>
              <p className="text-sm text-gray-400">
                {review.city}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Animations ===== */}
      <style>
        {`
          .animate-show {
            animation: fadeUp 1s ease forwards;
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(60px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
}
