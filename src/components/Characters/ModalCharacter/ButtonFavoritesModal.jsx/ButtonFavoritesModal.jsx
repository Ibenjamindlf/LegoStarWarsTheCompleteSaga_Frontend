import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const ButtonFavoritesModal = ({ isFavorite, onClick }) => {
  const { t } = useTranslation();

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`flex w-full items-center justify-center gap-3 rounded-lg border px-6 py-3 font-semibold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-contrast focus:ring-offset-2 focus:ring-offset-secondary ${
        isFavorite
          ? 'border-contrast bg-contrast/10 text-contrast shadow-[0_0_15px_var(--color-contrast)]'
          : 'border-gray-600 bg-secondary/50 text-gray-300 hover:border-contrast hover:text-contrast'
      }`}
    >
      <motion.div
        animate={{ 
          rotate: isFavorite ? [0, -15, 15, 0] : 0,
          scale: isFavorite ? [1, 1.2, 1] : 1
        }}
        transition={{ duration: 0.4 }}
      >
        <Star
          className={`h-5 w-5 transition-colors duration-300 ${
            isFavorite ? 'fill-contrast' : 'fill-transparent'
          }`}
        />
      </motion.div>
      
      <span>
        {isFavorite
          ? t('modal.removeFavorite', 'Quitar de Favoritos')
          : t('modal.addFavorite', 'Agregar a Favoritos')}
      </span>
    </motion.button>
  );
};