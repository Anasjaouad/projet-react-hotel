import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Listings", path: "/listings" },
    { name: "About", path: "/about" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (location.pathname === "/") {
        setIsScrolled(window.scrollY > 10);
      } else {
        setIsScrolled(true);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
        ${
          isScrolled
            ? "bg-white/80 backdrop-blur-lg shadow-md text-gray-700 py-3"
            : "py-5"
        }
      `}
    >
      <div className="px-4 md:px-16 lg:px-24 xl:px-32 flex justify-between items-center">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="logo"
            className={`h-16 w-16 ${isScrolled && "invert opacity-80"}`}
          />
        </NavLink>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <NavLink
              key={i}
              to={link.path}
              className={({ isActive }) =>
                `group flex flex-col gap-0.5 transition-all
                ${
                  isScrolled ? "text-gray-700" : "text-white"
                } ${isActive && "font-semibold"}`
              }
            >
              {link.name}
              <span
                className={`h-0.5 w-0 group-hover:w-full transition-all duration-300
                ${isScrolled ? "bg-gray-700" : "bg-white"}`}
              />
            </NavLink>
          ))}

          {/* Login */}
          <button
            onClick={() => navigate("/login")}
            className={`px-8 py-2.5 rounded-full transition-all duration-500
              ${
                isScrolled
                  ? "bg-black text-white"
                  : "bg-white text-black"
              }
            `}
          >
            Login
          </button>
        </div>

        {/* Mobile button */}
        <div className="md:hidden">
          <svg
            onClick={() => setIsMenuOpen(true)}
            className={`h-6 w-6 cursor-pointer ${
              isScrolled ? "invert" : "text-white"
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white flex flex-col items-center justify-center gap-6 text-gray-800
        transition-transform duration-500 md:hidden
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <button
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-4 right-4"
        >
          ✕
        </button>

        {navLinks.map((link, i) => (
          <NavLink
            key={i}
            to={link.path}
            onClick={() => setIsMenuOpen(false)}
            className="text-lg font-medium"
          >
            {link.name}
          </NavLink>
        ))}

        <button
          onClick={() => navigate("/login")}
          className="bg-black text-white px-8 py-2.5 rounded-full"
        >
          Login
        </button>
      </div>
    </nav>
  );
}