"use client";

import { useChat } from "ai/react";
import { useState, useEffect } from "react";
import initCarousel from "./carousel"; // Importa la función del carrusel

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();
  const [btn, setBtn] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      initCarousel(); // Ejecuta la función del carrusel
    }
  }, []);

  const toggleChat = () => {
    setBtn(!btn);
    const mainContainer = document.querySelector('.main-container');
    if (mainContainer) {
      mainContainer.classList.toggle('blur-background', !btn);
    }
  };


  return (
    <div className="main-wrapper">
      <div className="main-container">
        <div className="Titulo">
          <img src="/imagenes/logo.jpg" alt="logo" className="logo" />
          <h1>COOKSMART</h1>
          <div className="botones">
            <a href="/" className="boton1">INICIO</a>
          </div>
        </div>
        <h2>¡Haz click sobre una imágen y obten su receta!</h2>
        <div className="carousel">
          <div className="carousel-inner">
            <div className="carousel-item" data-text="Solomillo relleno de foie">
              <img src="/imagenes/carne.jpg" alt="Solomillo relleno de foie" />
            </div>
            <div className="carousel-item" data-text="Desayuno saludable">
              <img src="/imagenes/desayuno.jpg" alt="Desayuno saludable" />
            </div>
            <div className="carousel-item" data-text="Ensalada griega">
              <img src="/imagenes/ensalada.jpg" alt="Ensalada griega" />
            </div>
            <div className="carousel-item" data-text="Espagueti con jitomates rostizados">
              <img src="/imagenes/pasta-pomodoro.jpg" alt="Espagueti con jitomates rostizados" />
            </div>
            <div className="carousel-item" data-text="Pechugas de pollo al limón con hierbas">
              <img src="/imagenes/pollo.jpg" alt="Pechugas de pollo al limón con hierbas" />
            </div>
            <div className="carousel-item" data-text="Merengue con berries">
              <img src="/imagenes/postre.jpg" alt="Merengue con berries" />
            </div>
            <div className="carousel-item" data-text="Quiche de pollo">
              <img src="/imagenes/tarta.jpg" alt="Quiche de pollo" />
            </div>
            <div className="carousel-item" data-text="Chocotorta">
              <img src="/imagenes/torta.jpg" alt="Chocotorta" />
            </div>
          </div>
        </div>
      </div>

      {btn && (
        <div className="chat-container visible">
          <form onSubmit={handleSubmit} className="max-w-xl w-full">
            <div className="message-list">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`message ${m.role === "assistant" ? "client" : "server"}`} 
                >
                  <span className={`text-xs ${m.role === "assistant" ? "text-right" : "text-left"}`}>
                    {m.role === "assistant" ? "Chef" : "Tú"} 
                  </span>
                  {renderContent(m.content)}
                </div>
              ))}
            </div>

            <label className="label">
              Ingresa los ingredientes...
            </label>
            <textarea
              rows={4}
              value={input}
              onChange={handleInputChange}
              className="input-textarea"
              placeholder="Escribe aquí..."
              autoFocus
            />
            <button
              className="submit-button"
              disabled={isLoading || !input}
            >
              Enviar
            </button>
          </form>
          <a href="/" className="close-button" onClick={toggleChat}>
            Volver a Inicio
          </a>
        </div>
      )}

      {!btn && (
        <div className="container">
          <button className="button" onClick={toggleChat}>
            <span className="text">Generar receta</span>
          </button>
        </div>
      )}
    </div>
  );
}

function renderContent(content: string) {
  const lines = content.split("\n");

  return lines.map((line, index) => (
    <div className="line" key={index}>
      {line}
    </div>
  ));
}
