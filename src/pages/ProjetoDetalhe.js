/*
 * ============================================
 * PÁGINA: ProjetoDetalhe (Página Individual)
 * ============================================
 * Cada projeto tem sua própria página com
 * detalhes completos. A rota é /projeto/:id
 * e o ID é passado pela URL.
 * ============================================
 */

import React from "react";
import { useParams, Link } from "react-router-dom";
import { projetos } from "../data/portifolioData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./ProjetoDetalhe.css";

function ProjetoDetalhe() {
  // Pega o ID do projeto da URL (ex: /projeto/projeto-1)
  const { id } = useParams();

  // Encontra o projeto correspondente ao ID
  const projeto = projetos.find((p) => p.id === id);

  // Se o projeto não for encontrado, mostra mensagem
  if (!projeto) {
    return (
      <div className="projeto-detalhe">
        <Navbar />
        <div className="projeto-detalhe-conteudo">
          <h2>Projeto não encontrado</h2>
          <Link to="/" className="btn-voltar">
            Voltar ao início
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="projeto-detalhe">
      <Navbar />

      <div className="projeto-detalhe-conteudo">
        {/* Botão voltar */}
        <Link to="/" className="btn-voltar">
          ← Voltar
        </Link>

        

        {/* Título e descrição */}
        <h1 className="projeto-detalhe-titulo">{projeto.titulo}</h1>
        <p className="projeto-detalhe-descricao">{projeto.descricao}</p>

        {/* Detalhes completos */}
        <div className="projeto-detalhe-info">
          <h3>Detalhes do Projeto</h3>
          <p>{projeto.detalhes}</p>
        </div>

        {/* Tecnologias utilizadas */}
        <div className="projeto-detalhe-tech">
          <h3>Tecnologias Utilizadas</h3>
          <div className="projeto-detalhe-tags">
            {projeto.tecnologias.map((tech, index) => (
              <span className="tag" key={index}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links para demo e repositório */}
        <div className="projeto-detalhe-links">
          <a
            href={projeto.linkGithub}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-github"
          >
            Ver no GitHub
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default ProjetoDetalhe;
