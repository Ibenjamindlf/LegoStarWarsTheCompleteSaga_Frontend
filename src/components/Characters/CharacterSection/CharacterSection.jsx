import { CharacterGrid } from '../CharacterGrid/CharacterGrid';

export const CharacterSection = ({ 
  characters, 
  favorites, 
  onToggleFavorite, 
  onOpenDetails 
}) => {
  return (
    <section className="flex w-full flex-col gap-8">
      {/* TODO: Aquí irá el FilterBar en el futuro. 
        Por ahora dejamos un contenedor estético (Placeholder) 
      */}
      <div className="flex w-full items-center justify-between rounded-xl border border-secondary/50 bg-secondary/30 p-4 backdrop-blur-sm">
         <p className="text-sm font-medium italic text-gray-400">
           Los filtros de la Fuerza se implementarán aquí pronto...
         </p>
      </div>

      {/* Integración directa del Grid orquestador */}
      <CharacterGrid
        characters={characters}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
        onOpenDetails={onOpenDetails}
      />
    </section>
  );
};