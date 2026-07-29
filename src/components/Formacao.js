/*
 * ============================================
 * COMPONENTE: Formação Acadêmica
 * ============================================
 * Mostra os cursos e formações do portfólio.
 * ============================================
 */

import React from "react";
import { formacoes } from "../data/portifolioData";
import "./Formacao.css";

function Formacao() {
  return (
    <section id="formacao" className="section formacao">
      <h2 className="section-title">Formação Acadêmica</h2>

      <div className="formacao-grid">
        {/* Para cada formação, cria um card */}
        {formacoes.map((form, index) => (
          <div className="formacao-card" key={index}>
            {/* Ícone decorativo */}
            <div className="formacao-icone">🎓</div>

            <h3 className="formacao-curso">{form.curso}</h3>
            <h4 className="formacao-instituicao">{form.instituicao}</h4>
            <span className="formacao-periodo">{form.periodo}</span>
            <p className="formacao-descricao">{form.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Formacao;
