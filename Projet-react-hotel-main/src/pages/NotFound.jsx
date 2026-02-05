import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
      
      <div className="text-center overflow-hidden">
        
        {/* 404 */}
        <h1
          className="
            text-[120px] md:text-[160px]
            font-extrabold text-blue-500
            animate-slide-in
          "
        >
          404
        </h1>

        {/* Text */}
        <p
          className="
            mt-4 text-xl md:text-2xl
            text-gray-600
            animate-slide-in delay-200
          "
        >
          Oops! Page not found
        </p>

        {/* Button */}
        <Link
          to="/"
          className="
            inline-block mt-8
            px-8 py-3
            rounded-full
            bg-blue-500 text-white font-semibold
            shadow-lg
            hover:bg-blue-600
            transition-all
            animate-slide-in delay-400
          "
        >
          Go back home
        </Link>
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(-80px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }

          .animate-slide-in {
            animation: slideIn 0.8s ease-out forwards;
          }

          .delay-200 {
            animation-delay: 0.2s;
          }

          .delay-400 {
            animation-delay: 0.4s;
          }
        `}
      </style>
    </div>
  );
}
