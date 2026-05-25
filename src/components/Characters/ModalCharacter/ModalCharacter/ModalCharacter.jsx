import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ButtonFavoritesModal } from '../ButtonFavoritesModal.jsx/ButtonFavoritesModal';

export const ModalCharacter = ({ 
  character, 
  isOpen, 
  onClose, 
  isFavorite, 
  onToggleFavorite 
}) => {
  // Clean Code: Si el modal no está abierto o no hay personaje, no renderizamos el DOM interno
  if (!character) return null;

  return (
    // AnimatePresence es clave para que las animaciones de salida (exit) funcionen
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          
          {/* Backdrop (Fondo oscuro con blur) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/80 backdrop-blur-md"
          />

          {/* Contenedor del Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            // Evitamos que al hacer clic dentro del modal se cierre (propagación hacia el backdrop)
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-accent/30 bg-secondary shadow-[0_0_40px_rgba(46,181,255,0.15)] md:flex-row"
          >
            
            {/* Botón de Cerrar (Equina superior derecha) */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-primary/50 text-gray-400 backdrop-blur-sm transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-[0_0_10px_var(--color-accent)] focus:outline-none"
              aria-label="Cerrar detalles"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Sección Izquierda: Imagen */}
            <div className="relative h-64 w-full bg-primary/40 md:h-auto md:w-1/2">
              <img
                src={character.image}
                alt={`Holocrón de ${character.name}`}
                className="h-full w-full object-cover object-center"
              />
              {/* Gradiente para suavizar la transición entre la imagen y el fondo en móviles */}
              <div className="absolute inset-0 bg-gradient-to-t from-secondary to-transparent md:bg-gradient-to-r" />
            </div>

            {/* Sección Derecha: Información y Acciones */}
            <div className="flex flex-col justify-between p-6 md:w-1/2 md:p-8">
              <div className="mt-4 md:mt-0">
                <h2 className="mb-2 text-3xl font-extrabold text-white tracking-wide drop-shadow-[0_0_8px_var(--color-accent)]">
                  {character.name}
                </h2>
                
                {/* ID del personaje en MockAPI para darle un toque técnico/sci-fi */}
                <p className="mb-6 font-mono text-xs text-accent/70">
                  ID de Registro: #{character.id.padStart(4, '0')}
                </p>

                {/* Placeholder elegante para cuando sumes más datos a tu esquema (Studs, Categoría, etc.) */}
                <div className="mb-8 rounded-lg border border-primary/50 bg-primary/30 p-4">
                  <p className="text-sm italic text-gray-400">
                    Buscando más registros en los archivos Jedi...
                    {character.category}
                  </p>
                </div>
              </div>

              {/* Integración del Componente de Favoritos */}
              <div className="mt-auto">
                <ButtonFavoritesModal
                  isFavorite={isFavorite}
                  onClick={() => onToggleFavorite(character)}
                />
              </div>
            </div>
            
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};