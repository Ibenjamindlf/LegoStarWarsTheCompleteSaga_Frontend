import { motion } from 'framer-motion';
import { DetailsButton } from '../../DetailsButton/DetailsButton';
import { FavoritesButton } from '../FavoritesButton/FavoritesButton';

export const Card = ({ character, isFavorite, onToggleFavorite, onOpenDetails }) => {
  // Desestructuramos las propiedades, incluyendo el nuevo auraColor
  // Le damos '#FFE81F' (tu color contrast) o '#FFFFFF' como fallback por si viene vacío
  const { name, image, auraColor = '#FFFFFF' } = character;

  return (
    // 1. Contenedor Principal
    <motion.div
      initial="initial"
      whileHover="hover"
      className="relative w-full overflow-hidden rounded-xl p-[2px] group"
    >
      {/* 2. El efecto "Star Border" dinámico */}
      <motion.div
        variants={{
          initial: { opacity: 0 },
          hover: { opacity: 1, rotate: 360 }
        }}
        transition={{
          rotate: { duration: 3, repeat: Infinity, ease: "linear" },
          opacity: { duration: 0.3 }
        }}
        // Quitamos el bg-[conic-gradient...] de las clases
        className="absolute inset-[-100%] z-0"
        // Y lo inyectamos directamente con el color de la API
        style={{
          backgroundImage: `conic-gradient(from 0deg, transparent 0 280deg, ${auraColor} 360deg)`
        }}
      />

      {/* 3. Tarjeta Interior */}
      <div className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-[10px] bg-secondary p-4 shadow-lg">
        
        {/* Componente Integrado 1: Botón de Favoritos */}
        <FavoritesButton 
          isFavorite={isFavorite} 
          onClick={() => onToggleFavorite(character)} 
        />

        {/* Contenedor de la Imagen */}
        <div 
          className="relative mb-4 aspect-square w-full overflow-hidden rounded-lg border bg-primary/30 transition-colors duration-300"
          // Opcional: También podemos darle un levísimo brillo al borde interior con el mismo color
          style={{ borderColor: `${auraColor}20` }} // 40 es la opacidad en hex (aprox 25%)
        >
          <img
            src={image}
            alt={`Imagen de ${name}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {/* Información y Botón de Detalles */}
        <div className="flex flex-grow flex-col justify-between gap-4">
          <h3 className="text-center text-lg font-bold text-gray-200 tracking-wide transition-colors duration-300 group-hover:text-white">
            {name}
          </h3>

          <DetailsButton onClick={() => onOpenDetails(character)} />
        </div>
      </div>
    </motion.div>
  );
};