import { useState } from 'react';
import { AnimeContext } from './AnimeContext.js';
import { initialAnime } from '../data/animes.js';

function AnimeProvider({ children }) {
  const [animes, setAnime] = useState(initialAnime);

  function addAnime(newAnime) {
    setAnime([...animes, newAnime]);
  }

  // Atualiza um anime existente
  function updateAnime(id, changes) {
    setAnime(
      animes.map((anime) =>
        anime.id === id ? { ...anime, ...changes } : anime
      )
    );
  }

  // Exclui um anime existente
  function deleteAnime(id) {
    setAnime(animes.filter((anime) => anime.id !== id));
  }

  const value = { animes, addAnime, updateAnime, deleteAnime };

  return <AnimeContext value={value}>{children}</AnimeContext>;
}

export default AnimeProvider;