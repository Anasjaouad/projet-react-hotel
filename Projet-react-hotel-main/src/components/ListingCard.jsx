import { motion } from "framer-motion";
import ImageSlider from "./ImageSlider";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../features/favoritesSlice";

export default function ListingCard({ item }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites);
  const isFav = favorites.some(f => f.id === item.id);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative cursor-pointer border rounded-lg overflow-hidden shadow-sm"
    >
      {/* Favorite Heart */}
      <div
        className="absolute top-2 right-2 z-10 text-white bg-black bg-opacity-30 rounded-full p-2 cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          dispatch(toggleFavorite(item));
        }}
      >
        {isFav ? "❤️" : "🤍"}
      </div>

      {/* Image Slider */}
      <div onClick={() => navigate(`/listing/${item.id}`)}>
        <ImageSlider images={item.images} />
      </div>

      {/* Info */}
      <div className="p-2">
        <h3 className="font-semibold">{item.title}</h3>
        <p className="text-gray-500">{item.location}</p>
        <p className="font-bold">{item.price} MAD / night</p>
      </div>
    </motion.div>
  );
}
