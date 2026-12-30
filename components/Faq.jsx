export default function Faq() {
  return (
    <section className="section" id="preguntas">
      <div className="wrap faq">
        <div className="heading">
          <div className="eyebrow">Preguntas frecuentes</div>
          <h2>Antes de tu inspección.</h2>
        </div>
        <details>
          <summary>¿Cuándo debo solicitar una inspección?</summary>
          <p>
            Idealmente cuando tengas programada la recepción, antes de firmar el
            acta. Si el departamento es usado, antes de concretar la compra.
          </p>
        </details>
        <details>
          <summary>¿Qué ocurre si se detectan observaciones?</summary>
          <p>
            El informe permite documentarlas y gestionar su revisión con la
            inmobiliaria o el propietario. Las reparaciones cubiertas por
            garantía deben gestionarse primero con el responsable
            correspondiente.
          </p>
        </details>
        <details>
          <summary>¿Revisan instalaciones ocultas o la estructura?</summary>
          <p>
            La inspección general es visual y no destructiva. Las evaluaciones
            especializadas requieren coordinación con el profesional competente
            y un alcance específico.
          </p>
        </details>
        <details>
          <summary>¿Puedo contratar solamente mantenimiento?</summary>
          <p>
            Sí. Se puede preparar una solicitud de diagnóstico o trabajo puntual
            sin contratar una inspección de recepción.
          </p>
        </details>
      </div>
    </section>
  );
}
