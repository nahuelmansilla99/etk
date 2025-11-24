import React from "react";
import "./EtkLanding.css"; // Acordate de crear este archivo
import { Bold } from "lucide-react";

const EtkLanding = () => {
  return (
    <div className="etk-root">
      {/* Navbar */}
      <header className="etk-navbar">
        <div className="etk-container etk-navbar-inner">
          <div>
            <a className="etk-logo" href="#">ETK</a>
            </div>
          <nav className="etk-nav-links">
            <a href="#problema">Problema</a>
            <a href="#idea">Qué es</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#beneficios">Beneficios</a>
            <a href="#piloto">Piloto</a>
            <a href="#transparencia">Transparencia</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="etk-hero">
        <div className="etk-container etk-hero-inner">
          <div className="etk-hero-text">
            <h1>
              Una nueva forma de usar el ahorro energético<br />
              sin modificar tarifas
            </h1>
            <p>
              Propuesta técnica para transformar el ahorro del mercado mayorista
              en un sistema de incentivos que mejora la red, reduce pérdidas y
              cuida la tarifa de la Provincia de Buenos Aires.
            </p>
            <div className="etk-hero-actions">
              <a href="#como-funciona" className="etk-btn etk-btn-primary">
                Ver cómo funciona
              </a>
              <a href="#piloto" className="etk-btn etk-btn-outline">
                Ver propuesta de piloto
              </a>
            </div>
          </div>
          <div className="etk-hero-card">
            <h3>Resumen ejecutivo</h3>
            <p>
              ETK-M convierte el ahorro real que obtienen las distribuidoras
              cuando baja el costo mayorista en{" "}
              <strong>créditos energéticos</strong> que se usan para premiar
              eficiencia, reducir pérdidas y mejorar la red, sin tocar la
              tarifa ni pedir más presupuesto.
            </p>
            <ul>
              <li>No es dinero, no es cripto.</li>
              <li>Respaldo en ahorro estructural real.</li>
              <li>Modelo auditable y gradual.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Problema */}
      <section id="problema" className="etk-section">
        <div className="etk-container">
          <h2>El desafío energético de la Provincia</h2>
          <p className="etk-section-lead">
            El sistema eléctrico provincial enfrenta problemas estructurales que
            se repiten hace años y limitan la capacidad de ordenar tarifas y
            subsidios sin costo social.
          </p>
          <div className="etk-grid-2">
            <div className="etk-card">
              <h3>Situación actual</h3>
              <ul className="etk-list">
                <li>Pérdidas no técnicas elevadas.</li>
                <li>Picos de demanda que saturan la red.</li>
                <li>Alta dependencia de subsidios.</li>
                <li>Barrios con informalidad energética.</li>
                <li>Riesgo político al modificar tarifas.</li>
              </ul>
            </div>
            <div className="etk-card">
              <h3>Limitaciones de las herramientas actuales</h3>
              <p>
                Hoy las herramientas principales son el subsidio, el ajuste
                tarifario y la fiscalización. Todas tienen alto costo político,
                social o presupuestario. Falta una herramienta técnica que
                utilice mejor el ahorro que ya existe en el sistema.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Qué es ETK-M */}
      <section id="idea" className="etk-section etk-section-alt">
        <div className="etk-container">
          <h2>Qué es ETK-M en palabras simples</h2>
          <p className="etk-section-lead">
            ETK-M es un sistema que toma el ahorro real que obtienen las
            distribuidoras cuando baja el costo mayorista y lo convierte en{" "}
            <strong>créditos energéticos</strong> para ordenar incentivos en la
            red, sin tocar la tarifa.
          </p>
          <div className="etk-grid-3">
            <div className="etk-card">
              <h3>No es dinero</h3>
              <p>
                ETK-M no reemplaza al peso, no cotiza, no es una criptomoneda
                financiera. Es una unidad interna de valor energético basada en
                ahorro comprobable.
              </p>
            </div>
            <div className="etk-card">
              <h3>Respaldo real</h3>
              <p>
                Cada ETK-M se emite únicamente cuando hay ahorro real en la
                compra de energía mayorista. La emisión es limitada, trazable y
                auditable.
              </p>
            </div>
            <div className="etk-card">
              <h3>Uso energético interno</h3>
              <p>
                Se utiliza para bonificaciones en factura, incentivos a
                usuarios, reconocimiento técnico a distribuidoras y un fondo
                provincial para zonas críticas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="etk-section">
        <div className="etk-container">
          <h2>Cómo funciona el ecosistema ETK-M</h2>
          <div className="etk-steps">
            <div className="etk-step">
              <span className="etk-step-number">1</span>
              <h3>Ahorro mayorista real</h3>
              <p>
                Cuando baja el precio mayorista o cambian las reglas de compra,
                las distribuidoras pagan menos por la misma energía. Ese ahorro
                es medible y verificable.
              </p>
            </div>
            <div className="etk-step">
              <span className="etk-step-number">2</span>
              <h3>Ahorro → créditos ETK-M</h3>
              <p>
                Una parte del ahorro se convierte en créditos energéticos ETK-M
                según un factor de emisión acordado. No es un tipo de cambio,
                es una regla técnica de emisión.
              </p>
            </div>
            <div className="etk-step">
              <span className="etk-step-number">3</span>
              <h3>Distribución inteligente</h3>
              <p>
                Mensualmente se distribuyen ETK-M entre usuarios, prosumidores,
                distribuidoras y Provincia, siguiendo reglas públicas basadas en
                desempeño y eficiencia.
              </p>
            </div>
            <div className="etk-step">
              <span className="etk-step-number">4</span>
              <h3>Impacto sobre la red y la tarifa</h3>
              <p>
                Al premiar eficiencia y reducir pérdidas, mejora la recaudación,
                baja la presión sobre subsidios y se protege la estabilidad
                tarifaria sin cambios bruscos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section id="beneficios" className="etk-section etk-section-alt">
        <div className="etk-container">
          <h2>Qué gana cada actor con ETK-M</h2>
          <div className="etk-grid-3">
            <div className="etk-card">
              <h3>Provincia / Gobierno</h3>
              <ul className="etk-list">
                <li>Mayor estabilidad tarifaria sin costo político.</li>
                <li>Reducción gradual de subsidios sin shock social.</li>
                <li>Herramienta moderna, técnica y replicable.</li>
                <li>
                  Fondo específico para zonas críticas y emergencias energéticas.
                </li>
              </ul>
            </div>
            <div className="etk-card">
              <h3>Distribuidoras</h3>
              <ul className="etk-list">
                <li>Incentivos claros para reducir pérdidas.</li>
                <li>Reconocimiento técnico por desempeño medible.</li>
                <li>Más caja por mejor recaudación y menos fraude.</li>
                <li>Impulso a la modernización y digitalización.</li>
              </ul>
            </div>
            <div className="etk-card">
              <h3>Usuarios y prosumidores</h3>
              <ul className="etk-list">
                <li>
                  Bonificaciones parciales en factura por consumo eficiente y
                  pago responsable.
                </li>
                <li>Mejor calidad de servicio en su zona.</li>
                <li>
                  Premios por inyectar energía renovable de buena calidad.
                </li>
                <li>Participación activa en la mejora de la red.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Piloto */}
      <section id="piloto" className="etk-section">
        <div className="etk-container">
          <h2>Propuesta de piloto controlado</h2>
          <p className="etk-section-lead">
            ETK-M no se propone como un cambio masivo inmediato, sino como un
            piloto acotado, medible y seguro desde lo técnico y lo político.
          </p>
          <div className="etk-grid-2">
            <div className="etk-card">
              <h3>Alcance sugerido</h3>
              <ul className="etk-list">
                <li>Una ciudad o zona delimitada de la Provincia.</li>
                <li>
                  Una distribuidora participante y cooperativa en la prueba.
                </li>
                <li>
                  Usuarios residenciales y prosumidores voluntarios incluidos.
                </li>
                <li>Duración entre seis y doce meses.</li>
              </ul>
            </div>
            <div className="etk-card">
              <h3>Métricas de éxito</h3>
              <ul className="etk-list">
                <li>Reducción de pérdidas no técnicas.</li>
                <li>Mejora en recaudación y pago en término.</li>
                <li>Comportamiento de usuarios en horas pico.</li>
                <li>Impacto sobre reclamos y calidad de servicio.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transparencia */}
      <section id="transparencia" className="etk-section etk-section-alt">
        <div className="etk-container">
          <h2>Transparencia y auditoría</h2>
          <p className="etk-section-lead">
            Cada emisión mensual de ETK-M se basa en datos objetivos de energía
            comprada, precios mayoristas y ahorro real, con reglas públicas y
            auditables.
          </p>
          <div className="etk-card">
            <h3>Reporte mensual mínimo</h3>
            <ul className="etk-list">
              <li>Energía comprada por cada distribuidora.</li>
              <li>Precio mayorista anterior y actual.</li>
              <li>Ahorro calculado con fórmula pública.</li>
              <li>Cantidad de ETK-M emitidos.</li>
              <li>Distribución por segmento (usuarios, DSO, prosumidores, fondo).</li>
              <li>Uso del fondo provincial ETK-Gov.</li>
            </ul>
            <p className="etk-note">
              El sistema puede implementarse sobre plataformas de registro digital auditables, 
              sin depender de infraestructuras públicas externas, respetando la regulación vigente y la soberanía de los datos.
            </p>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section id="cta" className="etk-section etk-cta">
        <div className="etk-container etk-cta-inner">
          <div>
            <h2>Un paso concreto hacia una red más justa y eficiente</h2>
            <p>
              ETK-M <strong>no</strong> propone una nueva moneda <strong>ni</strong> un cambio tarifario. Propone
              usar mejor el ahorro que ya existe para ordenar incentivos,
              premiar la eficiencia y mejorar el servicio eléctrico de la
              Provincia.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="etk-footer">
        <div className="etk-container">
          <p>Propuesta técnica ETK-M · Ecosistema Energético Tokenizado</p>
        </div>
      </footer>
    </div>
  );
};

export default EtkLanding;
