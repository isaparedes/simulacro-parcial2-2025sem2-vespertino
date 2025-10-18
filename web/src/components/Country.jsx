import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Game } from "../contexts/GameContext";
import "./Country.css"

export default function Country() {
    const navigate = useNavigate();

    //Contextos de la partida
    const {errors, changeErrors, countries, visited, changeVisited} = useContext(Game);
    const [country, setCountry] = useState(null); //Define el objeto país del país de la página
    const [options, setOptions] = useState([]); //Define los países que se mostrarán como opciones
    const [borderingCountries, setBorderingCountries] = useState([]); //Países fronterizos
    const [answered, setAnswered] = useState(false); //Para que no se pueda clickear más de una vez el mismo botón
    
    //Cuando cambia el país (y las opciones) se vuelven a habilitar los botones de las nuevas opciones
    useEffect(() => {
        setAnswered(false);
    }, [country, options]);

    //Se fija si la respuesta es correcta: país fronterizo no visitado, apretó botón ninguno y no había ninguno
    const checkAnswer = async (option) => {
        if (answered) return; 
        setAnswered(true);

        let randI = Math.floor(Math.random() * options.length);

        if (option === 'none' && borderingCountries.length === 0) {
            navigate(`/${options[randI].cca3}`);
        }

        if (borderingCountries.some(c => c.cca3 === option.cca3) &&
            !visited.some(c => c.cca3 === option.cca3)) {
            changeVisited(option);
            navigate(`/${option.cca3}`);
        }
        else {
            changeErrors('error');
            if (errors == 0) {
                navigate(`/end`)
            }
            else if (option === 'none' || visited.some(c => c.cca3 === option.cca3)) {
                navigate(`/${options[randI].cca3}`);
            }
            else {
                changeVisited(option);
                navigate(`/${option.cca3}`);
            }
        }
    };

    //El :cca3 del url de la página, es decir, el código del país
    const params = useParams();
    const cca3 = params.cca3;

    //Cuando el cca3 cambia se vuelven a cargar las opciones según el nuevo país
    useEffect(() => {
        if (!countries) return;
        getGameCountries();
    }, [cca3]);
    
    //Obtener los datos del país, de sus países fronterizos (si tiene) y otras opciones para completar 9 botones
    async function getGameCountries() {
        let gameCountry;
        let borderingCountries = [];
        let random = [];
        let all = [];

        gameCountry = await getCountryDataByCode(cca3);
        let countryBorders = gameCountry.borders;

        if (!visited.some(c => c.cca3 === gameCountry.cca3)) {
            changeVisited(gameCountry);
        }

        for (let i = 0; i < 9; i++) {
            let actual = await getCountryDataByCode(countryBorders[i]);
            if (!actual) continue; 
            borderingCountries.push(actual);
            random.push(actual);
            all.push(actual.cca3)
        }

        for (let i = 0; i < (9-borderingCountries.length); i++) {
            let rand = Math.floor(Math.random() * countries.length);
            let c = await getCountryDataByIndex(rand);
            while (all.includes(c.cca3)) {
                rand = Math.floor(Math.random() * countries.length);
                c = await getCountryDataByIndex(rand);
            } 
            random.push(c);
            all.push(c.cca3);
        }

        shuffle(random);
        setCountry(gameCountry);
        setBorderingCountries(borderingCountries);
        setOptions(random);
    }

    //Función que mezcla elementos en un arreglo (la vi en internet)
    function shuffle(array) {
        let currentIndex = array.length;

        // While there remain elements to shuffle...
        while (currentIndex != 0) {

            // Pick a remaining element...
            let randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;

            // And swap it with the current element.
            [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
        }
    }

    //Obtiene los datos de un país a partir de su cca3 (esto se hace con el país y con los fronterizos)
    async function getCountryDataByCode(cca3) {
        try {
            const res = await fetch(`/api/countries/${cca3}`);
            if (!res.ok) throw new Error("");
            const data = await res.json();
            return data;
        } catch (e) {
            console.log("Error obteniendo datos del país", e);
        }
    }

    //Obtiene los datos de un país a partir de su índice en el array de countries (esto se hace con otras opciones random)
    async function getCountryDataByIndex(index) {
        try {
            const res = await fetch(`/api/countries/${countries[index]}`);
            if (!res.ok) throw new Error("");
            const data = await res.json();
            return data;
        } catch (e) {
            console.log("Error obteniendo datos del país", e);
        }
    } 
    

    return (
        <div className="card">
            <h1 className="title">Flag Trivia</h1>
            <div id="map">
                {country && (
                <div>
                {country.flag?.svg ? (
                    <img
                    src={new URL(country.flag.svg, window.location)}
                    alt={country.flag.alt ?? `Flag of ${country.name?.common}`}
                    style={{ width: 100, height: 60 }}
                    />
                ) : null}
                </div>
                )}
            </div>
            <p className="info">¿Cuál de los siguientes países es fronterizo?</p>
            <div className="flagBtnDiv">
                {options.map((opt) => (
                <button className="option"
                    key={opt.cca3}
                    onClick={() => checkAnswer(opt)}
                    disabled={answered}
                >
                    {opt?.flag?.svg && (
                    <img
                        src={new URL(opt.flag.svg, window.location)}
                        alt={opt.flag.alt ?? `Flag of ${opt.name.common}`}
                        height={30}
                        width={50}
                    />
                    )}
                </button>
                ))}
            </div>
            <div className="textBtnDiv">
                    <button 
                        className='textBtn'
                        onClick={() => checkAnswer('none')}
                        disabled={answered}>
                            Ninguno
                    </button>
            </div>
            <p className="info">Usted puede errarle {errors} veces.</p>
        </div>
    )
};