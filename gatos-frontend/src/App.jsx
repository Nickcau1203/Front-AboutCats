import React, { useState } from "react";
import GatoList from "./components/GatoList";
import GatoDetails from "./components/GatoDetails";
import GatoForm from "./components/GatoForm";

export default function App() {
  const [gatoSelecionado, setGatoSelecionado] = useState(null);
  const [racasExtras, setRacasExtras] = useState([]);

  function handleSelect(gato) {
    setGatoSelecionado(gato);
  }

  function handleAdd(gato) {
    setRacasExtras([...racasExtras, gato]);
  }

  return (
    <div>
      <h1>Sobre Gatos</h1>
      <GatoForm onAdd={handleAdd} />
      <GatoList
        onSelect={handleSelect}
        racasExtras={racasExtras}
      />
      <GatoDetails gato={gatoSelecionado} />
    </div>
  );
}