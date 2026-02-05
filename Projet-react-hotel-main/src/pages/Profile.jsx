import { useState } from "react";

export default function Profile() {
  const [edit, setEdit] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 py-20 px-4">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* ================= TITLE ================= */}
        <h1 className="text-center text-4xl md:text-5xl font-bold wave-text">
          {"My Profile".split("").map((char, i) => (
            <span key={i} style={{ "--i": i }}>
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* ================= CARD ================= */}
        <div className="
          bg-white rounded-3xl shadow-2xl
          grid grid-cols-1 md:grid-cols-3
          overflow-hidden
        ">

          {/* ===== LEFT SIDE ===== */}
          <div className="
            bg-gradient-to-b from-primary to-sky-600
            text-white p-10 flex flex-col items-center
            relative
          ">
            {/* Avatar */}
            <div className="
              w-32 h-32 rounded-full bg-white text-primary
              flex items-center justify-center text-4xl font-bold
              shadow-xl mb-4
              animate-float
            ">
              A
            </div>

            <h2 className="text-2xl font-semibold">Ilyass mahboub</h2>
            <p className="text-white/80 text-sm mt-1">Client</p>

            {/* Stats */}
            <div className="mt-10 w-full space-y-4">
              <div className="flex justify-between text-sm">
                <span>Bookings</span>
                <span className="font-semibold">12</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Favorites</span>
                <span className="font-semibold">5</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Reviews</span>
                <span className="font-semibold">9</span>
              </div>
            </div>
          </div>

          {/* ===== RIGHT SIDE ===== */}
          <div className="md:col-span-2 p-10 space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-bold text-primary">
                Personal Information
              </h3>

              <button
                onClick={() => setEdit(!edit)}
                className="
                  relative overflow-hidden px-6 py-2 rounded-full
                  font-medium text-primary border border-primary
                  transition-all duration-300
                  hover:text-white
                  before:absolute before:inset-0 before:bg-primary
                  before:translate-x-[-100%] hover:before:translate-x-0
                  before:transition-transform before:duration-300
                "
              >
                <span className="relative z-10">
                  {edit ? "Cancel" : "Edit"}
                </span>
              </button>
            </div>

            {/* FORM */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Full Name" value="ilyas" disabled={!edit} />
              <Input label="Email" value="ilyas@email.com" disabled={!edit} />
              <Input label="Phone" value="+212 6 01 20 30 40" disabled={!edit} />
              <Input label="City" value="Casablanca" disabled={!edit} />
            </div>

            {edit && (
              <div className="pt-6">
                <button
                  className="
                    px-10 py-3 rounded-full font-semibold
                    text-white bg-gradient-to-r from-sky-500 to-primary
                    transition-all duration-500
                    hover:scale-105 hover:shadow-xl
                  "
                >
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= STYLES ================= */}
      <style>
        {`
          .wave-text span {
            display: inline-block;
            animation: wave 1.8s infinite;
            animation-delay: calc(0.08s * var(--i));
          }

          @keyframes wave {
            0%, 100% {
              transform: translateY(0);
              color: #0f172a;
            }
            50% {
              transform: translateY(-10px);
              color: #38bdf8;
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
        `}
      </style>
    </div>
  );
}

/* ================= INPUT COMPONENT ================= */
function Input({ label, value, disabled }) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-gray-500">{label}</label>
      <input
        defaultValue={value}
        disabled={disabled}
        className={`
          w-full px-4 py-2 rounded-lg border
          ${disabled ? "bg-gray-100" : "bg-white"}
          focus:outline-none focus:ring-2 focus:ring-accent
          transition
        `}
      />
    </div>
  );
}
