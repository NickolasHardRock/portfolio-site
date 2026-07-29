/*
 * ============================================
 * PONTO DE ENTRADA DA APLICAÇÃO
 * ============================================
 * Este arquivo é o primeiro a ser executado.
 * Ele renderiza o componente App dentro do
 * elemento root do HTML.
 * ============================================
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css"

// Encontra o elemento com id="root" no HTML
const root = ReactDOM.createRoot(document.getElementById("root"));

// Renderiza o App dentro desse elemento
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
