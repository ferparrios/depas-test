import { Choice } from "./Quote";
export default function Plans() {
  return (
    <section className="section soft" id="planes">
      <div className="wrap">
        <div className="heading">
          <div className="eyebrow">Planes de recepción</div>
          <h2>Elige cómo cuidar tu inversión.</h2>
          <p>
            Precios referenciales según el alcance y el área de tu departamento
            nuevo.
          </p>
        </div>
        <div className="plans">
          <article className="plan">
            <div className="recommended">Recomendado</div>
            <h3>Esencial</h3>
            <div className="price">
              <small>S/</small> 349
            </div>
            <div className="unit">Desde · hasta 70 m²</div>
            <ul>
              <li>Revisión de acabados</li>
              <li>Pruebas básicas de instalaciones</li>
              <li>Humedad visible</li>
              <li>Informe fotográfico y observaciones</li>
            </ul>
            <Choice className="btn outline choose" plan="Esencial">
              Elegir Esencial
            </Choice>
          </article>
          <article className="plan featured">
            <div className="recommended">Inspección más completa</div>
            <h3>Integral</h3>
            <div className="price">
              <small>S/</small> 549
            </div>
            <div className="unit">Desde · hasta 80 m²</div>
            <ul>
              <li>Todo lo incluido en Esencial</li>
              <li>Medición de áreas</li>
              <li>Termografía según condiciones</li>
              <li>Comparación con planos disponibles</li>
              <li>Informe técnico</li>
            </ul>
            <Choice className="btn choose" plan="Integral">
              Elegir Integral
            </Choice>
          </article>
          <article className="plan">
            <div className="recommended">Recomendado</div>
            <h3>Premium</h3>
            <div className="price">
              <small>S/</small> 749
            </div>
            <div className="unit">Desde · hasta 80 m²</div>
            <ul>
              <li>Todo lo incluido en Integral</li>
              <li>Segunda visita de verificación</li>
              <li>Seguimiento de observaciones por 60 días</li>
              <li>Plan de mantenimiento</li>
            </ul>
            <Choice className="btn outline choose" plan="Premium">
              Elegir Premium
            </Choice>
          </article>
        </div>
        <p className="fine">
          Tarifas de modelo comercial sujetas a confirmación según metraje,
          ubicación, disponibilidad y alcance. Inspección no destructiva; no
          equivale a una certificación estructural. Los trabajos de reparación
          se cotizan por separado.
        </p>
      </div>
    </section>
  );
}
