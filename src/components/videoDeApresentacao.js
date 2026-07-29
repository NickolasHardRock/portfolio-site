/*
 * ============================================
 * COMPONENTE: Vídeo de Apresentação
 * ============================================
 * Exibe um vídeo de apresentação pessoal.
 * Suporta vídeo local (MP4) ou embed do YouTube.
 * ============================================
 */

import React from "react";
import "./videoDeApresentacao.css";

function VideoApresentacao() {
    return (
        <section id="video" className="section video-apresentacao">
            <h2 className="section-title">Vídeo de Apresentação</h2>

            <div className="video-container">
                {/* ============================================
            OPÇÃO 1: Vídeo local (arquivo MP4)
            Coloque o arquivo na pasta public/
            ============================================ */}

                <video className="video-local" controls>
                    <source src="/videoDeApresentacao.mp4" type="video/mp4" />
                    Seu navegador não suporta o elemento de vídeo.
                </video>





            </div>
        </section>
    );
}

export default VideoApresentacao;
