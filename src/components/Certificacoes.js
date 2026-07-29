/*
 * ============================================
 * COMPONENTE: Certificações
 * ============================================
 * Lista as certificações com links para verificação.
 * ============================================
 */

import React from "react";
import { certificacoes } from "../data/portifolioData";
import "./Certificacoes.css";

function Certificacoes() {
  return (
    <section id="certificacoes" className="section certificacoes">
      <h2 className="section-title">Certificações</h2>

      <div className="certificacoes-lista">
        {/* Para cada certificação, cria um item com link */}
        {certificacoes.map((cert, index) => (
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="certificacao-item"
            key={index}
          >
            {/* Ícone de certificado */}
            <div className="certificacao-icone">✓</div>

            <div className="certificacao-info">
              <h3 className="certificacao-nome">{cert.nome}</h3>
              <span className="certificacao-instituicao">
                {cert.instituicao} • {cert.ano}
              </span>
            </div>

            {/* Seta indicando que é clicável */}
            <span className="certificacao-arrow">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Certificacoes;
