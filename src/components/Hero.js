import React from "react";
import { personalInfo } from "../data/portifolioData"
import "./Hero.css"

function Hero(){
    return(
        <section id="sobre" className="hero">
            {/* Foto/Avatar */}
            <div className="hero-avatar">
                <img
                // adicionar aqui o caminho para a foto
                src="/fotoDeMIn.jpeg"
                alt={personalInfo.nome}
                className="avatar-img"
                />
            </div>

            {/* Informações */}

            <h1 className="hero-name">
                {personalInfo.nome}
            </h1>
            <h2 className="hero-title">
                {personalInfo.titulo}
            </h2>
            <p className="hero-description">
                {personalInfo.descricao}
            </p>

            {/* Informações de contato rápido */}
            <div className="hero-info">
                <span>
                    {personalInfo.cidade}
                </span>
                <span>
                    |
                </span>
                <span>
                    {personalInfo.email}
                </span>
            </div>

            {/* Links para as redes sociais */}
            <div className="hero-social">
                <a href={personalInfo.github}
                    target="_blank"
                    // O atributo rel="noopener noreferrer" em links (<a>) combina duas instruções de segurança para o navegador: 
                    // noopener evita que a página aberta acesse o objeto window.opener da página de origem; noreferrer impede que 
                    // o navegador envie o cabeçalho HTTP Referer para o destino.
                    rel="noopener noreferrer"
                    className="social-link">
                    GitHub
                </a>
                <a href={personalInfo.linkedin}
                    target="_blank"
                    // O atributo rel="noopener noreferrer" em links (<a>) combina duas instruções de segurança para o navegador: 
                    // noopener evita que a página aberta acesse o objeto window.opener da página de origem; noreferrer impede que 
                    // o navegador envie o cabeçalho HTTP Referer para o destino.
                    rel="noopener noreferrer"
                    className="social-link">
                    LinkedIn
                </a>
            </div>
        </section>
    );
}

export default Hero;