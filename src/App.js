/*
 * ============================================
 * COMPONENTE PRINCIPAL: App
 * ============================================
 * Este é o componente raiz da aplicação.
 * Ele define as rotas do site:
 *   - "/" → Página Home (com todas as seções)
 *   - "/projeto/:id" → Página individual do projeto
 * ============================================
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProjetoDetalhe from "./pages/ProjetoDetalhe";
import "./App.css";

function App() {
  return (
    /* Router envolve toda a app para habilitar navegação */
    <Router>
      {/* Routes define quais componentes renderizar em cada URL */}
      <Routes>
        {/* Rota principal - mostra a Home */}
        <Route path="/" element={<Home />} />

        {/* Rota dinâmica - /projeto/projeto-1, /projeto/projeto-2, etc. */}
        {/* O ":id" captura o ID da URL e passa para o componente */}
        <Route path="/projeto/:id" element={<ProjetoDetalhe />} />
      </Routes>
    </Router>
  );
}

export default App;
