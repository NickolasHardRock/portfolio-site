/*
 * ============================================
 * COMPONENTE: Footer (Rodapé)
 * ============================================
 * Rodapé simples com copyright e links sociais.
 * ============================================
 */

import React from "react";
import { personalInfo } from "../data/portifolioData";
import "./Footer.css";

function Footer() {
  // Pega o ano atual dinamicamente
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {anoAtual} {personalInfo.nome}. Todos os direitos reservados.
      </p>
      <div className="footer-links">
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

export default Footer;
