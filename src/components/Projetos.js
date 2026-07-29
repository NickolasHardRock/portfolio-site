/*
 * ============================================
 * COMPONENTE: Projetos (Lista de Projetos)
 * ============================================
 * Exibe os projetos como cards. Cada card tem
 * um link para a página individual do projeto.
 * ============================================
 */

import React from "react";
import { Link } from "react-router-dom";
import { projetos } from "../data/portifolioData";
import "./Projetos.css";

function Projetos() {
  return (
    <section id="projetos" className="section projetos">
      <h2 className="section-title">Projetos em Destaque</h2>

      <div className="projetos-grid">
        {/* Para cada projeto, cria um card com link */}
        {projetos.map((projeto) => (
          <Link
            to={`/projeto/${projeto.id}`}
            className="projeto-card"
            key={projeto.id}
          >
          

            {/* Conteúdo do card */}
            <div className="projeto-conteudo">
              <h3 className="projeto-titulo">{projeto.titulo}</h3>
              <p className="projeto-descricao">{projeto.descricao}</p>

              {/* Tags das tecnologias usadas */}
              <div className="projeto-tags">
                {projeto.tecnologias.map((tech, index) => (
                  <span className="tag" key={index}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Projetos;
