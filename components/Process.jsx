export default function Process() {
  return (
    <section className="section" id="proceso">
      <div className="wrap split">
        <div>
          <div className="heading">
            <div className="eyebrow">Cómo funciona</div>
            <h2>Un proceso claro, de principio a fin.</h2>
          </div>
          <ol className="steps">
            <li>
              <span className="num">1</span>
              <div>
                <h3>Cuéntanos sobre tu departamento</h3>
                <p>
                  Selecciona el servicio, distrito, metraje y fecha tentativa.
                </p>
              </div>
            </li>
            <li>
              <span className="num">2</span>
              <div>
                <h3>Coordinamos la visita</h3>
                <p>
                  Revisamos las condiciones accesibles del inmueble con un
                  protocolo técnico.
                </p>
              </div>
            </li>
            <li>
              <span className="num">3</span>
              <div>
                <h3>Recibe tu informe</h3>
                <p>
                  Con fotografías, observaciones y recomendaciones para
                  gestionar las correcciones.
                </p>
              </div>
            </li>
          </ol>
        </div>
        <div className="report">
          <div className="paper">
            <div className="paper-head">
              <div>
                <span className="eyebrow" style={{ fontSize: 10 }}>
                  habitabien.
                </span>
                <h3>Informe de inspección</h3>
                <small>Ejemplo ilustrativo · Departamento</small>
              </div>
              <span className="tag">Modelo</span>
            </div>
            <div className="obs">
              <div>
                <strong>Sellado de ventana</strong>
                <small>Sala · Revisar junta perimetral</small>
              </div>
              <span className="status">Observación</span>
            </div>
            <div className="obs">
              <div>
                <strong>Grifería de cocina</strong>
                <small>Prueba de funcionamiento</small>
              </div>
              <span className="status ok">Conforme</span>
            </div>
            <div className="obs">
              <div>
                <strong>Acabado de pintura</strong>
                <small>Dormitorio · retoque localizado</small>
              </div>
              <span className="status">Observación</span>
            </div>
            <div className="obs">
              <div>
                <strong>Apertura de puerta</strong>
                <small>Acceso principal</small>
              </div>
              <span className="status ok">Conforme</span>
            </div>
            <p className="fine">
              Ejemplo del registro de hallazgos. Cada informe se ajusta al
              inmueble y a su alcance de revisión.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
