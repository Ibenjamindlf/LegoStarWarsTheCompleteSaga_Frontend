import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export const DetailsButton = ({ onClick }) => {
  const { t } = useTranslation();

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative w-full group overflow-hidden rounded-md bg-secondary px-4 py-2 text-sm font-medium text-gray-300 border border-accent/30 transition-all duration-300 hover:border-accent hover:text-white hover:shadow-[0_0_15px_var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-accent"
    >
      <span className="relative z-10">
        {/* Asegúrate de agregar esta clave a tus archivos translation.json luego */}
        {t('home.card.viewDetails', 'Ver detalles')}
      </span>
      
      {/* Efecto de brillo de fondo al hacer hover (sable de luz) */}
      <div className="absolute inset-0 -z-0 h-full w-full bg-accent/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.button>
  );
};