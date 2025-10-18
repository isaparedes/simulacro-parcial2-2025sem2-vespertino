import { createContext, useState } from "react";

export const Game = createContext();

export function GameProvider({ children }) {
  const [errors, setErrors] = useState(8);
  const [countries, setCountries] = useState([]); //todos los países
  const [start, setStart] = useState(false); //juego comenzado/terminado
  const [country, setCountry] = useState(null); //país del inicio del juego
  const [visited, setVisited] = useState([]); //países visitados

  const changeErrors = (errors) => {
    if (errors === 'error') {
      setErrors(prev => prev - 1);
    }
    else {
      setErrors(errors);
    }
    
  };

  const changeVisited = (c) => {
    if (c === 'empty') {
      setVisited([]);
    }
    setVisited(prev => prev.some(p => p.cca3 === c.cca3) ? prev : [...prev, c]);
  }

  const changeCountry = (cca3) => {
    setCountry(cca3);
  }

  const changeCountries = (countries) => {
    setCountries(countries);
  }

  const changeStart = () => {
    if (start === false) {
        setStart(true);
    }
    else {
        setStart(false);
    }
  }

  return (
    <Game.Provider 
      value={{ errors, changeErrors, countries, changeCountries, 
              country, changeCountry, start, changeStart, 
              visited, changeVisited }}>
      {children}
    </Game.Provider>  
  );
}