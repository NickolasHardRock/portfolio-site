/*
 * ============================================
 * COMPONENTE: Contato
 * ============================================
 * Seção de contato com informações e botão
 * para download do currículo.
 * ============================================
 */

import React, { useState } from "react";
import { personalInfo } from "../data/portifolioData";
import "./Contato.css";

function Contato() {
  // Estado para o formulário de contato
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  });

  // Atualiza os campos do formulário
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Simula envio do formulário (você pode integrar com um serviço real)
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Mensagem enviada!\nNome: ${formData.nome}\nEmail: ${formData.email}\nMensagem: ${formData.mensagem}`);
    setFormData({ nome: "", email: "", mensagem: "" });
  };

  return (
    <section id="contato" className="section contato">
      <h2 className="section-title">Contato</h2>

      <div className="contato-container">
        {/* Coluna esquerda - Informações */}
        <div className="contato-info">
          <h3>Vamos conversar!</h3>
          <p>
            Estou disponível para novas oportunidades e projetos.
            Entre em contato pelos canais abaixo.
          </p>

          <div className="contato-detalhes">
            <div className="contato-item">
              <span className="contato-label">Email:</span>
              <span>{personalInfo.email}</span>
            </div>
            <div className="contato-item">
              <span className="contato-label">Telefone:</span>
              <span>{personalInfo.telefone}</span>
            </div>
            <div className="contato-item">
              <span className="contato-label">Localização:</span>
              <span>{personalInfo.cidade}</span>
            </div>
          </div>

          {/* Links para redes sociais */}
          <div className="contato-social">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              LinkedIn
            </a>
          </div>

          {/* Botão de download do currículo */}
          {/* Coloque seu currículo PDF na pasta public/ e altere o nome do arquivo */}
          <a href="/curriculo.pdf" download="curriculo.pdf" className="btn-download">
            📄 Baixar Currículo
          </a>
        </div>

        {/* Coluna direita - Formulário */}
        <form className="contato-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="nome"
            placeholder="Seu nome"
            value={formData.nome}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Seu email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="mensagem"
            placeholder="Sua mensagem"
            value={formData.mensagem}
            onChange={handleChange}
            required
            rows="5"
          ></textarea>
          <button type="submit" className="btn-enviar">
            Enviar Mensagem
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contato;
