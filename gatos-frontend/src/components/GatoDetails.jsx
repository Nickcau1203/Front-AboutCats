import React from "react";

export default function GatoDetails({ gato }) {
  if (!gato) return <div>Selecione uma raça para ver detalhes.</div>;
  return (
    <div>
      <h3>{gato.nome}</h3>
      <p>{gato.descricao}</p>
    </div>
  );
}