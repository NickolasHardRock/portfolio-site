/*
 * ============================================
 * COMPONENTE: Experiência Profissional
 * ============================================
 * Mostra a timeline de experiências profissionais.
 * ============================================
 */

import React from "react";
import { experiencias } from "../data/portifolioData";
import "./Experiencia.css";

function Experiencia() {
  return (
    <section id="experiencia" className="section experiencia">
      <h2 className="section-title">Experiência Profissional</h2>

      <div className="timeline">
        {/* Para cada experiência, cria um item na timeline */}
        {experiencias.map((exp, index) => (
          <div className="timeline-item" key={index}>
            {/* Bolinha na linha do tempo */}
            <div className="timeline-marker"></div>

            {/* Conteúdo */}
            <div className="timeline-content">
              <span className="timeline-periodo">{exp.periodo}</span>
              <h3 className="timeline-cargo">{exp.cargo}</h3>
              <h4 className="timeline-empresa">{exp.empresa}</h4>
              <p className="timeline-descricao">{exp.descricao}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experiencia;
