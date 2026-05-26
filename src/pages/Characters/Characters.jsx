import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useCharacters } from '../../hooks/useCharacters';
import { CharacterSection } from '../../components/Characters/CharacterSection/CharacterSection';
import { ModalCharacter } from '../../components/Characters/ModalCharacter/ModalCharacter/ModalCharacter';

export const Characters = () => {
  const { t } = useTranslation();
  const { characters, isLoading, error } = useCharacters();

  // Estados
  const [favorites, setFavorites] = useState([]);
  
  // 2. Nuevos estados para el Modal
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Lógica de favoritos
  const handleToggleFavorite = (character) => {
    setFavorites((prevFavorites) => {
      const isFav = prevFavorites.some((fav) => fav.id === character.id);
      if (isFav) {
        return prevFavorites.filter((fav) => fav.id !== character.id);
      } else {
        return [...prevFavorites, character];
      }
    });
  };

  // 3. Lógica para ABRIR el modal (Reemplazamos el console.log)
  const handleOpenDetails = (character) => {
    setSelectedCharacter(character);
    setIsModalOpen(true);
  };

  // 4. Lógica para CERRAR el modal
  const handleCloseDetails = () => {
    setIsModalOpen(false);
    // Opcional: limpiar el personaje después de la animación de cierre
    setTimeout(() => setSelectedCharacter(null), 300); 
  };

  // 1. Manejo del estado de Carga (Temática Galáctica)
  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        {/* Spinner estilo Sable de luz */}
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-accent border-t-transparent shadow-[0_0_15px_var(--color-accent)]" />
        <p className="animate-pulse text-xl font-bold tracking-widest text-accent">
          {t('characters.loading', 'Cargando registros Jedi...')}
        </p>
      </div>
    );
  }

  // 2. Manejo de Errores (Temática Lado Oscuro)
  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2 text-center">
        <p className="text-2xl font-bold text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">
          {t('characters.errorTitle', 'Perturbación en la Fuerza detectada.')}
        </p>
        <p className="text-gray-400">
          {error.message || error}
        </p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-12 relative"
    >
      {/* ... (Header se mantiene igual) */}
      
      {/* Sección principal */}
      <CharacterSection 
        characters={characters}
        favorites={favorites}
        onToggleFavorite={handleToggleFavorite}
        onOpenDetails={handleOpenDetails} // Pasamos la función que abre el modal
      />

      {/* 5. Inyectamos el Modal al final de la página */}
      <ModalCharacter 
        character={selectedCharacter}
        isOpen={isModalOpen}
        onClose={handleCloseDetails}
        // Le pasamos si el personaje seleccionado es favorito actualmente
        isFavorite={selectedCharacter ? favorites.some(fav => fav.id === selectedCharacter.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />
    </motion.div>
  );
};