import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Game } from '../contexts/GameContext';

export default function Home() {

  //Contextos de la partida
  const {changeErrors, countries, changeCountries, country, changeCountry, start, changeStart} = useContext(Game);
  const navigate = useNavigate(); 

  //Acceder a todos los cca3 de los países
  useEffect(() => {
    fetch(new URL('/api/countries', window.location)).then((req) => {
      if (req.ok) {
        req.json().then(changeCountries);
      }
    });
  }, []);

  //Elegir un primer país para comenzar el juego
  async function getGameCountry() {
    let randomIndex = Math.floor(Math.random() * countries.length);
    let countryCode = countries[randomIndex];
    changeCountry(countryCode);
  }

  //Comenzar el juego estableciendo los errores según la dificultad
  const startGame = (difficulty) => {
    changeStart();
    if (difficulty === 'medium') changeErrors(5);
    if (difficulty === 'hard') changeErrors(3);

    //Obtener el país
    getGameCountry(); 
  };

  //Navegar a la página del país cuando el juego haya empezado y el país haya sido seleccionado
  useEffect(() => {
    if (start && country) {
      navigateToCountry(country);
    }
  }, [start, country]);

  //Navegar al país
  const navigateToCountry = (country) => {
      navigate(`/${country}`);
  };

  return (
    <div className='card'>
      <h1 className='title'>Flag Trivia</h1>
      {start === false && (
        <div className="difficulties">
          <p className='info'>Elige la dificultad del juego:</p>
          <div className='textBtnDiv home'>
            <button className='textBtn' onClick={() => startGame("easy")}>Fácil</button>
            <button className='textBtn' onClick={() => startGame("medium")}>Medio</button>
            <button className='textBtn' onClick={() => startGame("hard")}>Difícil</button>
          </div>
        </div>
      )}
    </div>
  )

}

