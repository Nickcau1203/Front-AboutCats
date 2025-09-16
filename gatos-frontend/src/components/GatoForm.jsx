import React, { useState } from "react";

export default function GatoForm({ onAdd }) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (nome && descricao) {
      onAdd({ nome, descricao });
      setNome("");
      setDescricao("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nome da raça"
        value={nome}
        onChange={e => setNome(e.target.value)}
      />
      <input
        placeholder="Descrição"
        value={descricao}
        onChange={e => setDescricao(e.target.value)}
      />
      <button type="submit">Adicionar Raça</button>
    </form>
  );
}