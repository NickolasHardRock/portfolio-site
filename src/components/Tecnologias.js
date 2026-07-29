
import React from "react";
import { tecnologic } from "../data/portifolioData";
import "./Tecnologias.css";

function Tecnologias() {
  return (
    <section id="tecnologias" className="section tecnologias">
      <h2 className="section-title">Tecnologias</h2>

      <div className="tecnologias-grid">
        {/* Para cada tecnologia, mostra o nome e a barra de progresso */}
        {tecnologic.map((tech, index) => (
          <div className="tech-item" key={index}>
            <div className="tech-header">
              <span className="tech-name">{tech.nome}</span>
              <span className="tech-level">{tech.nivel}%</span>
            </div>
            {/* Barra de progresso */}
            <div className="tech-bar">
              <div
                className="tech-bar-fill"
                style={{ width: `${tech.nivel}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Tecnologias;
