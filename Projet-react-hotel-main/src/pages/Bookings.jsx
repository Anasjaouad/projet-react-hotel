import { useEffect, useState } from "react";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // 🔹 داتا تجريبية
    setBookings([
      {
        id: 1,
        title: "Luxury Apartment",
        city: "Casablanca",
        date: "12 Feb 2026",
        nights: 3,
        price: 1200,
        status: "Confirmed",
        image:
          "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1",
      },
      {
        id: 2,
        title: "Sea View Studio",
        city: "Agadir",
        date: "20 Mar 2026",
        nights: 5,
        price: 2200,
        status: "Pending",
        image:
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Title */}
      <h1 className="text-4xl font-extrabold text-center mb-12">
        <span className="inline-block animate-wave bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
          My Bookings
        </span>
      </h1>

      {/* Cards */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="
              group bg-white rounded-3xl overflow-hidden
              shadow-lg hover:shadow-2xl
              transform transition-all duration-500
              hover:-translate-y-2 hover:rotate-1
            "
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={booking.image}
                alt={booking.title}
                className="
                  h-52 w-full object-cover
                  transition-transform duration-700
                  group-hover:scale-110 group-hover:rotate-2
                "
              />
              <span
                className={`
                  absolute top-4 right-4 px-4 py-1 text-sm rounded-full text-white
                  ${
                    booking.status === "Confirmed"
                      ? "bg-green-500"
                      : "bg-yellow-500"
                  }
                `}
              >
                {booking.status}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              <h2 className="text-xl font-bold text-gray-800">
                {booking.title}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                📍 {booking.city}
              </p>

              <div className="flex justify-between items-center mt-4 text-sm">
                <span>{booking.date}</span>
                <span>{booking.nights} nights</span>
              </div>

              <div className="flex justify-between items-center mt-6">
                <span className="text-lg font-bold text-indigo-600">
                  {booking.price} MAD
                </span>

                <button
                  className="
                    px-5 py-2 rounded-full
                    bg-indigo-500 text-white text-sm font-semibold
                    transition-all duration-300
                    hover:bg-indigo-600 hover:scale-105
                    active:scale-95
                  "
                >
                  Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {bookings.length === 0 && (
        <p className="text-center text-gray-400 mt-20 animate-pulse">
          No bookings yet ✨
        </p>
      )}
    </div>
  );
}
