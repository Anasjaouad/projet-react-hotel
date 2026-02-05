import { motion } from "framer-motion";

export default function StatsBubble({ title, value }) {
  return (
    <motion.div
      whileHover={{
        x: [0, -10, 10, -5, 5, 0],
        transition: { duration: 0.6 },
      }}
      className="
        relative overflow-hidden
        bg-accent text-primary
        rounded-full w-44 h-44
        flex flex-col items-center justify-center
        shadow-xl cursor-pointer
      "
    >
      {/* Moving text */}
      <motion.p
        animate={{ x: ["-100%", "100%"] }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "linear",
        }}
        className="absolute top-6 whitespace-nowrap text-sm font-medium opacity-70"
      >
        {title} • {title} • {title}
      </motion.p>

      <h2 className="text-3xl font-bold z-10">{value}</h2>
    </motion.div>
  );
}
