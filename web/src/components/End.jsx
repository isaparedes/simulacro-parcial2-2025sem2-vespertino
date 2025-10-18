import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Game } from "../contexts/GameContext";
import "./End.css";

export default function End() {

    //Contextos del juego
    const {changeErrors,
            changeCountry, changeStart, 
            visited, changeVisited 
        } = useContext(Game); 
    const navigate = useNavigate();

    //Reinicia todos los estados de GameContext para poder jugar nuevamente y navega a Home
    const startOver = () => {
        changeErrors(8);
        changeCountry(null);
        changeVisited('empty');
        changeStart();
        navigate(`/`);
    };

    return (
        <div className="card">
            <h1 className="title">Fin del juego</h1>
            <p className="info">Usted visitó los siguientes países:</p>
            <div className="visitedDiv">
            {visited.map((c) => (
                <div key={c.cca3}>
                {c?.flag?.svg && (
                    <img
                    src={new URL(c.flag.svg, window.location)}
                    alt={c.flag.alt ?? `Flag of ${c.name.common}`}
                    height={30}
                    width={50}
                    />
                )}
                </div>
            ))}
            </div>
            <div className="textBtnDiv">
                <button className='textBtn' onClick={() => startOver()}>Continuar</button>
            </div>
        </div>
    )

};