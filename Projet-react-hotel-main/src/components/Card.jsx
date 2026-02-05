import { Link } from "react-router-dom";
//import hotel_2 from "../assets/hotel_2.jpg";
 
export default function Card({ logement }) {
  return (
    <Link to={`/listings/${logement.id}`}>
      <div
        className="
          bg-white rounded-2xl overflow-hidden
          shadow-md hover:shadow-2xl
          transition-all duration-300
          hover:-translate-y-1 hover:scale-[1.02]
          group
        "
      >
        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={logement.image}
            alt={logement.title}
            className="
              h-56 w-full object-cover
              transition-transform duration-500
              group-hover:scale-110
            "
          />
          <span className="absolute top-3 right-3 bg-accent text-primary text-sm px-3 py-1 rounded-full font-medium">
            {logement.price} MAD / night
          </span>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-primary">
            {logement.title}
          </h3>

          <p className="text-gray-500 text-sm mt-1">
            {logement.city}
          </p>

          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-600">
              {logement.guests} guests
            </span>

            <span className="text-accent font-semibold text-sm group-hover:underline">
              View details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
