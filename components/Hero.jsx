export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">
            Inspección inmobiliaria · Lima Metropolitana
          </div>
          <h1>
            Tu nuevo hogar,
            <br />
            <em>en buenas manos.</em>
          </h1>
          <p className="lead">
            Recibe tu departamento con tranquilidad. Detectamos observaciones
            antes de la entrega y te acompañamos en el cuidado de tu propiedad.
          </p>
          <div className="actions">
            <a className="btn" href="#cotizar">
              Cotizar mi inspección
            </a>
            <a className="btn outline" href="#planes">
              Ver planes
            </a>
          </div>
          <div className="proof">
            <span>Respaldo arquitectónico</span>
            <span>Informe fotográfico</span>
            <span>Seguimiento técnico</span>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="/hero.png"
            alt="Profesional inspeccionando un departamento nuevo"
            fetchPriority="high"
          />
          <div className="image-note">
            <span className="check">✓</span>
            <div>
              <strong>Antes de firmar, revisa.</strong>
              <small>Conoce las observaciones de tu inmueble.</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
