/*
 * ============================================
 * PÁGINA: Home (Página Principal)
 * ============================================
 * Esta página reúne todos os componentes
 * em uma única página com scroll.
 * ============================================
 */

import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Tecnologias from "../components/Tecnologias";
import Projetos from "../components/Projetos";
import Experiencia from "../components/Experiencia";
import Formacao from "../components/Formacao";
import Certificacoes from "../components/Certificacoes";
import Contato from "../components/Contato";
import Footer from "../components/Footer";
import VideoApresentacao from "../components/videoDeApresentacao";

function Home() {
  return (
    <div className="home">
      
      <Navbar />


      <Hero />

      <VideoApresentacao/>

      {/* Seção de tecnologias dominadas */}
      <Tecnologias />

      {/* Seção de projetos em destaque */}
      <Projetos />

      {/* Seção de experiência profissional */}
      <Experiencia />

      {/* Seção de formação acadêmica */}
      <Formacao />

      {/* Seção de certificações */}
      <Certificacoes />

      {/* Seção de contato */}
      <Contato />

      {/* Rodapé */}
      <Footer />
    </div>
  );
}

export default Home;
