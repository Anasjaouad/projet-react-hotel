import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    // fake register (demo)
    setTimeout(() => {
      setLoading(false);
      navigate("/login");
    }, 1300);
  };

  return (
    <div
      className="
        min-h-screen flex items-center justify-center
        bg-gradient-to-br from-sky-100 via-white to-indigo-100
        px-4
      "
    >
      {/* Card */}
      <div
        className="
          w-full max-w-md bg-white
          rounded-2xl shadow-2xl p-8
          animate-scale-in
        "
      >
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-primary">
          Create Account
        </h2>
        <p className="text-center text-gray-500 mt-2">
          Join us and start booking today
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="input"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="input"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full mt-2 py-2 rounded-lg
              font-semibold text-white
              bg-gradient-to-r from-sky-500 to-indigo-500
              hover:from-indigo-500 hover:to-sky-500
              transition-all duration-500
              flex items-center justify-center
            "
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              "Register"
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-sky-500 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>

      {/* Animations & styles */}
      <style>{`
        .input {
          width: 100%;
          margin-top: 0.25rem;
          padding: 0.55rem 0.9rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.6rem;
          outline: none;
          transition: all 0.3s;
        }
        .input:focus {
          border-color: #38bdf8;
          box-shadow: 0 0 0 2px rgba(56,189,248,.3);
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-scale-in {
          animation: scaleIn 0.7s ease forwards;
        }
      `}</style>
    </div>
  );
}
