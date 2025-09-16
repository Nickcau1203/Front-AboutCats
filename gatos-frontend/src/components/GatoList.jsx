import React from "react";

const racas = [
  { nome: "Siamês", descricao: "Olhos azuis marcantes, corpo elegante e personalidade comunicativa." },
  { nome: "Persa", descricao: "Pelagem longa, rosto achatado e temperamento calmo." },
  { nome: "Maine Coon", descricao: "Grande porte, pelagem densa e comportamento dócil." },
  { nome: "Angorá", descricao: "Pelagem sedosa, olhos expressivos e muito ativo." },
  { nome: "SRD (Vira-lata)", descricao: "Sem raça definida, muito comum, resistente e carinhoso." },
  { nome: "Sphynx", descricao: "Sem pelos, pele enrugada e extremamente afetuoso." },
  { nome: "Bengal", descricao: "Pelagem exótica, lembra um leopardo, ativo e brincalhão." },
  { nome: "Ragdoll", descricao: "Grande, dócil, adora colo e é muito tranquilo." },
  { nome: "British Shorthair", descricao: "Corpo robusto, pelagem densa e personalidade calma." },
  { nome: "Himalaio", descricao: "Mistura de Persa com Siamês, olhos azuis e pelagem longa." }
];

export default function GatoList({ onSelect }) {
  return (
    <div>
      <h2>10 Raças de Gatos Mais Populares no Brasil</h2>
      <ul>
        {racas.map((gato, idx) => (
          <li key={idx} onClick={() => onSelect(gato)}>
            <strong>{gato.nome}</strong>: {gato.descricao}
          </li>
        ))}
      </ul>
    </div>
  );
}