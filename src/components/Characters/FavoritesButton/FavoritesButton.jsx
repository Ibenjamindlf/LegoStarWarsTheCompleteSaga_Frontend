import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export const FavoritesButton = ({ isFavorite, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/80 backdrop-blur-sm border border-transparent transition-all duration-300 hover:border-contrast hover:shadow-[0_0_10px_var(--color-contrast)] focus:outline-none focus:ring-2 focus:ring-contrast"
      aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
    >
      <motion.div
        initial={false}
        animate={{
          // Pequeña animación de "celebración" al marcar como favorito
          rotate: isFavorite ? [0, -20, 20, 0] : 0,
          scale: isFavorite ? [1, 1.2, 1] : 1
        }}
        transition={{ duration: 0.4 }}
      >
        <Star
          className={`h-5 w-5 transition-all duration-300 ${
            isFavorite
              ? 'fill-contrast text-contrast drop-shadow-[0_0_8px_var(--color-contrast)]'
              : 'fill-transparent text-gray-400 hover:text-contrast/70'
          }`}
        />
      </motion.div>
    </motion.button>
  );
};