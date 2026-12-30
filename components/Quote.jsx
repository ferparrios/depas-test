"use client";
import { createContext, useContext, useState, useRef } from "react";
const QuoteContext = createContext(null);
const newHome = "Departamento nuevo";
const prices = { Esencial: [349, 70], Integral: [549, 80], Premium: [749, 80] };
export function QuoteProvider({ children }) {
  const [service, setService] = useState(newHome);
  const [plan, setPlan] = useState("Integral");
  const [summary, setSummary] = useState("");
  function choose(service, plan) {
    setService(service);
    if (plan) setPlan(plan);
    setSummary("");
  }
  return (
    <QuoteContext.Provider
      value={{
        service,
        setService,
        plan,
        setPlan,
        summary,
        setSummary,
        choose,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}
export function Choice({ service = newHome, plan, className, children }) {
  const { choose } = useContext(QuoteContext);
  if (!plan)
    return (
      <a href="#cotizar" onClick={() => choose(service)}>
        {children}
      </a>
    );
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        choose(service, plan);
        document
          .getElementById("cotizar")
          .scrollIntoView({ behavior: "smooth" });
      }}
    >
      {children}
    </button>
  );
}
export default function Quote() {
  const { service, setService, plan, setPlan, summary, setSummary } =
    useContext(QuoteContext);
  const [area, setArea] = useState("");
  const [caption, setCaption] = useState("Copiar solicitud");
  const text = useRef(null);
  const isNew = service === newHome;
  const [price, limit] = prices[plan];
  const estimate = isNew
    ? Number(area) > limit
      ? "A confirmar"
      : "Desde S/ " + price
    : service === "Departamento usado"
    ? "Desde S/ 449"
    : "A cotizar";
  function submit(event) {
    event.preventDefault();
    const { district, date } = event.currentTarget.elements;
    setSummary(
      [
        "Solicitud de cotización",
        "Servicio: " + service,
        "Distrito: " + district.value,
        "Área: " + area + " m²",
        isNew && "Plan: " + plan,
        date.value && "Fecha tentativa: " + date.value,
        "Precio: " + estimate,
        "Sujeto a confirmación.",
      ]
        .filter(Boolean)
        .join("\n")
    );
    setCaption("Copiar solicitud");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCaption("Solicitud copiada");
    } catch {
      window.getSelection()?.selectAllChildren(text.current);
      setCaption("Seleccionado: copia el texto");
    }
  }
  return (
    <section className="cta" id="cotizar">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Hablemos de tu propiedad</div>
          <h2>El primer paso para recibir tu hogar con confianza.</h2>
          <p>Prepara tu solicitud de cotización en menos de dos minutos.</p>
          <p>
            Para departamentos nuevos, la prioridad es ayudarte a documentar las
            observaciones que correspondan gestionar con la inmobiliaria.
          </p>
        </div>
        <form
          onSubmit={submit}
          onChange={() => setSummary("")}
          className="quote"
          id="form"
        >
          <div className="field">
            <label htmlFor="service">¿Qué necesitas?</label>
            <select
              id="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            >
              <option>Departamento nuevo</option>
              <option>Departamento usado</option>
              <option>Mantenimiento</option>
              <option>Cotización grupal</option>
            </select>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="district">Distrito</label>
              <select id="district" required>
                <option value="">Seleccionar</option>
                <option>Jesús María</option>
                <option>Magdalena</option>
                <option>Lince</option>
                <option>Pueblo Libre</option>
                <option>San Miguel</option>
                <option>Miraflores</option>
                <option>San Isidro</option>
                <option>Surco</option>
                <option>San Borja</option>
                <option>Surquillo</option>
                <option>Barranco</option>
                <option>Otro distrito</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="area">Área aproximada (m²)</label>
              <input
                id="area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                type="number"
                min="1"
                max="1500"
                placeholder="Ej. 75"
                required
              />
            </div>
          </div>
          <div className="field" id="planfield" hidden={!isNew}>
            <label htmlFor="plan">Plan de inspección</label>
            <select
              id="plan"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
            >
              <option>Esencial</option>
              <option>Integral</option>
              <option>Premium</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="date">Fecha tentativa (opcional)</label>
            <input type="date" id="date" />
          </div>
          <div className="estimate">
            <span>Precio referencial</span>
            <strong id="estimate" aria-live="polite">
              {estimate}
            </strong>
          </div>
          <button className="btn" type="submit">
            Preparar mi cotización
          </button>
          <p className="fine">
            Versión de demostración: prepara y copia tu solicitud. No se envían
            ni almacenan datos; el canal de contacto se habilitará al definir la
            empresa.
          </p>
          <div
            className="result"
            id="result"
            hidden={!summary}
            aria-live="polite"
          >
            <span id="summary" ref={text}>
              {summary}
            </span>
            <button
              type="button"
              className="btn outline"
              id="copy"
              onClick={copy}
            >
              {caption}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
