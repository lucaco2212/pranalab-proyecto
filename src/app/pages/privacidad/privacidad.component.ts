import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-privacidad',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="seccion seccion-legal">
      <div class="contenedor">
        <nav class="legal-migas" aria-label="Ruta de navegación">
          <a routerLink="/" class="legal-migas__enlace">Inicio</a>
          <span class="legal-migas__sep">/</span>
          <span class="legal-migas__actual">Política de Privacidad</span>
        </nav>

        <article class="tarjeta legal-documento">
          <header class="legal-documento__cabecera">
            <span class="etiqueta legal-documento__badge">Protección de Datos</span>
            <h1 class="legal-documento__titulo">Política de Privacidad — www.pranalab.cl</h1>
            <p class="legal-documento__intro">
              En <strong>www.pranalab.cl</strong> (en adelante, &ldquo;el Sitio&rdquo;), operado por
              <strong>Biodac SpA</strong>, resguardamos la privacidad, confidencialidad y seguridad de los datos
              personales de nuestros visitantes y clientes, en estricto cumplimiento de la Ley N° 19.628 sobre
              Protección de la Vida Privada y sus modificaciones introducidas por la Ley N° 21.719 sobre Protección de
              Datos Personales de la República de Chile.
            </p>
          </header>

          <div class="legal-documento__secciones">
            <section class="legal-bloque">
              <h2>1. Responsable del Tratamiento de Datos</h2>
              <p>
                El responsable del tratamiento de los datos personales recopilados a través del Sitio y de sus canales
                oficiales de contacto es:
              </p>
              <ul class="legal-lista">
                <li><strong>Razón social:</strong> Biodac SpA</li>
                <li><strong>RUT:</strong> 77.186.663-8</li>
                <li><strong>Representante legal:</strong> Diego Alfonso Eliseo Cerda Muñoz</li>
                <li>
                  <strong>Correo electrónico:</strong>
                  <a href="mailto:acerda@biodac.cl">acerda&#64;biodac.cl</a>
                </li>
                <li>
                  <strong>Teléfono / WhatsApp:</strong>
                  <a href="tel:+56936264950">+56 9 3626 4950</a>
                </li>
              </ul>
            </section>

            <section class="legal-bloque">
              <h2>2. Datos Personales que Recopilamos</h2>
              <p>
                El Sitio opera exclusivamente como un catálogo informativo estático, por lo que
                <strong>no cuenta con registro de usuarios, formularios de compra en línea ni procesamiento de pagos en la web</strong>.
                En consecuencia, solo se tratan datos en dos escenarios:
              </p>
              <ul class="legal-lista">
                <li>
                  <strong>Datos de navegación y analítica web:</strong> Información estadística sobre el uso del Sitio
                  (como páginas visitadas, tiempo de permanencia, tipo de dispositivo o navegador) recopilada mediante
                  Google Analytics <strong>únicamente si el usuario otorga su consentimiento previo</strong> a través
                  del aviso de cookies.
                </li>
                <li>
                  <strong>Datos entregados voluntariamente por contacto directo:</strong> Datos de identificación y
                  contacto (como nombre, correo electrónico, número de teléfono y, en caso de concretar una compra,
                  dirección de despacho o datos de facturación) que el usuario proporcione voluntariamente al
                  comunicarse con Biodac SpA mediante WhatsApp o correo electrónico.
                </li>
              </ul>
            </section>

            <section class="legal-bloque">
              <h2>3. Finalidad y Base Legal del Tratamiento</h2>
              <p>
                Biodac SpA trata los datos personales únicamente para las siguientes finalidades y bajo las bases de
                licitud establecidas en la legislación chilena:
              </p>
              <ul class="legal-lista">
                <li>
                  <strong>Atención de consultas, cotizaciones y compras externas:</strong> Responder solicitudes de
                  información, confirmar disponibilidad y precios, gestionar ventas concretadas por WhatsApp o correo
                  electrónico y coordinar despachos o garantías legales.
                  <em>(Base legal: ejecución de medidas precontractuales a solicitud del titular, ejecución de un contrato y cumplimiento de obligaciones legales).</em>
                </li>
                <li>
                  <strong>Análisis estadístico del Sitio:</strong> Comprender cómo los visitantes navegan por el
                  catálogo para mejorar la experiencia y el contenido ofrecido.
                  <em>(Base legal: consentimiento libre, previo, informado y específico del titular).</em>
                </li>
                <li>
                  <strong>Comunicaciones informativas o comerciales:</strong> Únicamente en caso de que el titular
                  autorice expresamente recibir información sobre productos o novedades, pudiendo solicitar su baja en
                  cualquier momento.
                  <em>(Base legal: consentimiento del titular).</em>
                </li>
              </ul>
            </section>

            <section class="legal-bloque">
              <h2>4. Cookies, Almacenamiento Local y Google Analytics</h2>
              <p>
                El Sitio utiliza almacenamiento local del navegador (<code>localStorage</code>) y/o cookies técnicas
                estrictamente necesarias para recordar la preferencia del usuario respecto al aviso de cookies y asegurar
                el correcto funcionamiento visual del catálogo.
              </p>
              <p>
                Adicionalmente, el Sitio emplea <strong>Google Analytics</strong> (servicio provisto por Google LLC)
                para generar estadísticas de tráfico y uso. Las cookies de analítica no se activan por defecto y solo se
                cargarán una vez que el usuario las acepte expresamente en el aviso de cookies del Sitio. El usuario
                puede revocar su consentimiento, modificar su elección o eliminar estos archivos en cualquier momento
                desde la configuración del aviso del Sitio o desde las opciones de privacidad de su navegador.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>5. Confidencialidad, Terceros y Transferencia Internacional de Datos</h2>
              <p>
                Biodac SpA no vende, arrienda ni comercializa datos personales bajo ninguna circunstancia. Los datos
                solo podrán ser comunicados o tratados por terceros estrictamente necesarios para la operación
                solicitada:
              </p>
              <ul class="legal-lista">
                <li>
                  <strong>Empresas de logística y despacho:</strong> Exclusivamente los datos necesarios para entregar
                  pedidos concretados por WhatsApp o correo electrónico.
                </li>
                <li>
                  <strong>Proveedores tecnológicos y plataformas externas:</strong> El uso de
                  <strong>Google Analytics</strong> (Google LLC) y la comunicación voluntaria del usuario a través de
                  <strong>WhatsApp</strong> (Meta Platforms) implican el procesamiento o transferencia internacional de
                  datos en servidores ubicados fuera de la República de Chile. Al salir del Sitio hacia WhatsApp u otras
                  plataformas de terceros, aplican además las políticas de privacidad propias de dichos servicios.
                </li>
                <li>
                  <strong>Autoridades competentes:</strong> Cuando exista una obligación legal o requerimiento judicial
                  vigente.
                </li>
              </ul>
            </section>

            <section class="legal-bloque">
              <h2>6. Plazo de Conservación de los Datos</h2>
              <p>
                Los datos personales se conservarán únicamente durante el tiempo estrictamente necesario para cumplir la
                finalidad para la cual fueron entregados:
              </p>
              <ul class="legal-lista">
                <li>
                  Los datos de consultas o cotizaciones que no deriven en una compra se mantendrán solo mientras dure la
                  atención requerida.
                </li>
                <li>
                  Los datos asociados a compras concretadas se conservarán durante el período necesario para gestionar
                  el despacho, cumplir con los plazos de garantía legal y atender obligaciones tributarias o contables
                  exigidas por la normativa chilena.
                </li>
                <li>
                  Una vez cumplidos dichos plazos, los datos serán eliminados o anonimizados de forma segura.
                </li>
              </ul>
            </section>

            <section class="legal-bloque">
              <h2>7. Medidas de Seguridad</h2>
              <p>
                Biodac SpA adopta medidas técnicas y organizativas razonables para proteger los datos personales contra
                pérdida, acceso no autorizado, alteración o divulgación indebida, asegurando su confidencialidad
                conforme a los estándares exigidos por la ley.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>8. Derechos de los Titulares de Datos</h2>
              <p>
                De acuerdo con la Ley N° 19.628 y sus modificaciones introducidas por la Ley N° 21.719, cualquier
                titular puede ejercer en todo momento y de forma gratuita los siguientes derechos respecto de sus datos
                personales:
              </p>
              <ul class="legal-lista">
                <li><strong>Acceso:</strong> Conocer si Biodac SpA trata sus datos personales y obtener copia de ellos.</li>
                <li><strong>Rectificación:</strong> Solicitar la corrección o actualización de datos inexactos o incompletos.</li>
                <li><strong>Supresión:</strong> Solicitar la eliminación de sus datos cuando ya no sean necesarios o cuando corresponda legalmente.</li>
                <li><strong>Oposición:</strong> Oponerse al tratamiento de sus datos en los casos previstos por la ley.</li>
                <li><strong>Portabilidad:</strong> Solicitar una copia de sus datos en un formato electrónico estructurado y de uso común, cuando resulte aplicable.</li>
                <li><strong>Bloqueo:</strong> Solicitar la suspensión temporal de cualquier operación de tratamiento en los casos contemplados por la ley.</li>
                <li><strong>Revocación del consentimiento:</strong> Retirar en cualquier momento la autorización otorgada previamente (incluyendo el consentimiento de cookies de analítica), sin efecto retroactivo.</li>
              </ul>
            </section>

            <section class="legal-bloque">
              <h2>9. Procedimiento para Ejercer Derechos y Reclamos</h2>
              <p>
                Para ejercer cualquiera de estos derechos o realizar consultas sobre esta Política de Privacidad, el
                titular debe enviar una solicitud identificándose a través de nuestros canales oficiales:
              </p>
              <ul class="legal-lista">
                <li>
                  <strong>Correo electrónico:</strong>
                  <a href="mailto:acerda@biodac.cl">acerda&#64;biodac.cl</a>
                </li>
                <li>
                  <strong>Teléfono / WhatsApp:</strong>
                  <a href="tel:+56936264950">+56 9 3626 4950</a>
                </li>
              </ul>
              <p>
                Biodac SpA dará respuesta a la solicitud en un plazo máximo de <strong>30 días corridos</strong> desde
                su recepción. En caso de que el titular estime que su solicitud no fue atendida conforme a la normativa
                vigente, le asiste el derecho a presentar un reclamo ante la
                <strong>Agencia de Protección de Datos Personales</strong>.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>10. Menores de Edad</h2>
              <p>
                El Sitio y los productos exhibidos no están dirigidos a la contratación directa por menores de edad.
                Biodac SpA no recopila deliberadamente datos personales de niños, niñas o adolescentes sin la debida
                autorización de sus padres o representantes legales. Si se detecta que un menor ha entregado datos
                personales sin dicha autorización, sus representantes pueden solicitar la supresión inmediata a través
                de nuestros canales de contacto.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>11. Modificaciones a esta Política</h2>
              <p>
                Biodac SpA podrá actualizar o modificar la presente Política de Privacidad en cualquier momento para
                reflejar cambios normativos o técnicos del Sitio. Toda modificación entrará en vigencia desde su
                publicación en esta misma sección.
              </p>
            </section>

            <p class="legal-fecha"><em>Última actualización: 30 de diciembre de 2026.</em></p>
          </div>

          <footer class="legal-documento__pie">
            <a routerLink="/terminos-y-condiciones" class="boton boton--secundario">Ver Términos y Condiciones</a>
            <a routerLink="/contacto" class="boton boton--primario">Ir a Contacto</a>
          </footer>
        </article>
      </div>
    </section>
  `,
  styles: [`    .seccion-legal {
      padding: 3rem 0 5rem 0;
    }

    .legal-migas {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
      color: var(--color-gris-texto);
      margin-bottom: 1.5rem;
    }

    .legal-migas__enlace {
      color: var(--color-verde-salvia);
      font-weight: 600;
    }

    .legal-migas__enlace:hover {
      color: var(--color-verde-profundo);
      text-decoration: underline;
    }

    .legal-migas__sep {
      color: #b0bec5;
    }

    .legal-migas__actual {
      color: var(--color-texto);
      font-weight: 500;
    }

    .legal-documento {
      max-width: 900px;
      margin: 0 auto;
      padding: 3rem 3.25rem;
      border-radius: 20px;
    }

    .legal-documento:hover {
      transform: none;
      box-shadow: 0 4px 12px var(--color-sombra-suave);
      border-color: var(--color-gris-borde);
    }

    .legal-documento__cabecera {
      border-bottom: 1px solid var(--color-gris-borde);
      padding-bottom: 1.75rem;
      margin-bottom: 2rem;
    }

    .legal-documento__badge {
      background-color: var(--color-verde-claro);
      color: var(--color-verde-profundo);
      border: 1px solid rgba(74, 124, 89, 0.3);
      margin-bottom: 0.85rem;
    }

    .legal-documento__titulo {
      font-size: clamp(1.65rem, 3.2vw, 2.35rem);
      margin-bottom: 0.85rem;
      line-height: 1.22;
    }

    .legal-documento__intro {
      font-size: 1.02rem;
      color: var(--color-gris-texto);
      line-height: 1.7;
      margin: 0;
    }

    .legal-documento__secciones {
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
    }

    .legal-documento__pie {
      margin-top: 2.5rem;
      padding-top: 1.75rem;
      border-top: 1px solid var(--color-gris-borde);
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      justify-content: flex-end;
    }

    .legal-bloque h2 {
      font-size: 1.18rem;
      margin-bottom: 0.55rem;
      color: var(--color-verde-profundo);
    }

    .legal-bloque p {
      font-size: 0.97rem;
      line-height: 1.72;
      color: #3f4e44;
      margin: 0 0 0.75rem 0;
    }

    .legal-bloque p:last-child {
      margin-bottom: 0;
    }

    .legal-bloque a {
      color: var(--color-verde-salvia);
      font-weight: 600;
      text-decoration: underline;
    }

    .legal-bloque code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.88em;
      background-color: var(--color-verde-claro);
      color: var(--color-verde-profundo);
      padding: 0.12rem 0.4rem;
      border-radius: 5px;
    }

    .legal-lista {
      margin: 0 0 0.85rem 0;
      padding-left: 1.35rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      font-size: 0.97rem;
      line-height: 1.72;
      color: #3f4e44;
    }

    .legal-lista:last-child {
      margin-bottom: 0;
    }

    .legal-fecha {
      margin: 0.5rem 0 0 0;
      font-size: 0.9rem;
      color: var(--color-gris-texto);
    }

    @media (max-width: 767px) {
      .legal-documento {
        padding: 1.65rem 1.25rem;
        border-radius: 14px;
      }
    }

    @media (max-width: 600px) {
      .legal-documento__pie {
        flex-direction: column;
      }

      .legal-documento__pie .boton {
        width: 100%;
      }
    }
  `]
})
export class PrivacidadComponent { }
