import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { GameProvider } from '../contexts/GameContext';
import Home from './Home';
import Country from './Country';
import End from './End';
import "./App.css";

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:cca3" element={<Country />} />
          <Route path="/end" element={<End />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
    
  );
}
