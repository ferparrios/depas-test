"use client";
import { useState } from "react";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <div className="wrap nav">
        <a className="brand" href="#inicio">
          <span className="mark">⌂</span>
          <span>
            habita<i>bien.</i>
          </span>
        </a>
        <button
          className="mobile-menu"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <nav
          className={open ? "links open" : "links"}
          onClick={() => setOpen(false)}
          aria-label="Menú principal"
        >
          <a href="#servicios">Servicios</a>
          <a href="#planes">Planes y precios</a>
          <a href="#proceso">Cómo funciona</a>
          <a href="#preguntas">Preguntas frecuentes</a>
        </nav>
        <a className="btn" href="#cotizar">
          Solicitar cotización
        </a>
      </div>
    </header>
  );
}
