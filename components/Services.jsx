import { Choice } from "./Quote";
export default function Services() {
  return (
    <section className="section" id="servicios">
      <div className="wrap">
        <div className="heading">
          <div className="eyebrow">Nuestros servicios</div>
          <h2>Te acompañamos más allá de la entrega.</h2>
          <p>
            Soluciones para cada etapa de tu propiedad, desde la primera
            inspección hasta su mantenimiento.
          </p>
        </div>
        <div className="cards">
          <article className="service">
            <span className="symbolbox">⌂</span>
            <h3>Recepción de departamento</h3>
            <p>
              Revisión de acabados, puertas, ventanas, instalaciones y
              condiciones visibles antes de recibir tu inmueble.
            </p>
            <Choice service="Departamento nuevo">Cotizar recepción</Choice>
          </article>
          <article className="service">
            <span className="symbolbox">⌕</span>
            <h3>Inspección de segunda mano</h3>
            <p>
              Conoce el estado de la propiedad antes de comprar. Identifica
              observaciones y necesidades de mantenimiento.
            </p>
            <Choice service="Departamento usado">Cotizar evaluación</Choice>
          </article>
          <article className="service">
            <span className="symbolbox">⚒</span>
            <h3>Mantenimiento y reparaciones</h3>
            <p>
              Coordina trabajos de gasfitería, electricidad, pintura,
              carpintería y otras especialidades con evaluación previa.
            </p>
            <Choice service="Mantenimiento">Solicitar diagnóstico</Choice>
          </article>
        </div>
      </div>
    </section>
  );
}
