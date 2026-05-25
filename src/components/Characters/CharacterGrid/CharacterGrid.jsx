import { motion } from 'framer-motion';
import { Card } from '../Card/Card';

// Definimos las animaciones para el contenedor (la grilla)
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      // staggerChildren hace que cada Card hija aparezca con 0.1s de retraso respecto a la anterior
      staggerChildren: 0.1
    }
  }
};

// Definimos la animación individual para cada elemento (la Card)
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 100, damping: 15 } 
  }
};

export const CharacterGrid = ({ 
  characters, 
  favorites, 
  onToggleFavorite, 
  onOpenDetails 
}) => {
  
  // Clean Code: Renderizado condicional preventivo (Empty State)
  if (!characters || characters.length === 0) {
    return (
      <div className="flex h-64 w-full items-center justify-center rounded-xl border border-secondary/50 bg-secondary/20 backdrop-blur-sm">
        <p className="text-lg font-medium text-gray-400">
          No se encontraron registros en los archivos Jedi.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      /* Grilla responsiva de Tailwind: 
         - 1 columna en móvil
         - 2 en tablets pequeñas (sm)
         - 3 en tablets grandes/laptops (md)
         - 4 en pantallas de escritorio (lg) 
      */
      className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:gap-8"
    >
      {characters.map((character) => {
        // Verificamos si el personaje actual existe dentro del arreglo de favoritos
        // Asumiendo que 'favorites' es un arreglo de objetos character
        const isFavorite = favorites.some((fav) => fav.id === character.id);

        return (
           // Cada elemento iterado necesita su key única y un motion.div para recibir el stagger
          <motion.div key={character.id} variants={itemVariants}>
            <Card
              character={character}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
              onOpenDetails={onOpenDetails}
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
};