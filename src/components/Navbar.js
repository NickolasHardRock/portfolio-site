import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

// isto e arrow function 
const ScrollToSection = (id) => { 
    const element = document.getElementById(id);
    if(element){
        element.scrollIntoView({behavior:"smooth"})
    }
};

function Navbar(){
    return(
        <nav className="navbar">
            {/* Logo ou Nome */}
            <Link to="/" className="navbar-logo">
            Nickolas Lamin
            </Link>

            {/* Links para navegação */}
            <div className="navbar-links">
                <button onClick={() => ScrollToSection("sobre")}>
                    Sobre
                </button>
                <button onClick={() => ScrollToSection("video")}>
                    Vídeo
                </button>
                <button onClick={() => ScrollToSection("tecnologias")}>
                    Tecnologias
                </button>
                <button onClick={() => ScrollToSection("projetos")}>
                    Projetos
                </button>
                <button onClick={() => ScrollToSection("experiencia")}>
                    Experiência
                </button>
                <button onClick={() => ScrollToSection("formacao")}>
                    Formação
                </button>
                <button onClick={() => ScrollToSection("certificacoes")}>
                    Certificações
                </button>
                <button onClick={() => ScrollToSection("contato")}>
                    Contato
                </button>
            </div>
        </nav>
    );
}

export default Navbar;