import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terminos',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="seccion seccion-legal">
      <div class="contenedor">
        <nav class="legal-migas" aria-label="Ruta de navegación">
          <a routerLink="/" class="legal-migas__enlace">Inicio</a>
          <span class="legal-migas__sep">/</span>
          <span class="legal-migas__actual">Términos y Condiciones</span>
        </nav>

        <article class="tarjeta legal-documento">
          <header class="legal-documento__cabecera">
            <span class="etiqueta legal-documento__badge">Información Legal</span>
            <h1 class="legal-documento__titulo">Términos y Condiciones de Uso — www.pranalab.cl</h1>
          </header>

          <div class="legal-documento__secciones">
            <section class="legal-bloque">
              <h2>1. Generalidades y Naturaleza del Sitio</h2>
              <p>
                El acceso y navegación en el sitio web <strong>www.pranalab.cl</strong> (en adelante, &ldquo;el
                Sitio&rdquo;) se rigen por los presentes Términos y Condiciones y por la legislación vigente de la
                República de Chile. El Sitio opera exclusivamente como un <strong>catálogo informativo</strong> de los
                productos de la marca Pranalab, por lo que
                <strong>no cuenta con registro de usuarios, carro de compras ni procesamiento de pagos en línea</strong>.
                Al navegar en el Sitio, el usuario acepta las condiciones aquí establecidas.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>2. Identificación y Contacto</h2>
              <p>
                El Sitio es administrado por <strong>Biodac SpA</strong>, RUT <strong>77.186.663-8</strong>, sociedad
                constituida en la República de Chile, representada legalmente por
                <strong>Diego Alfonso Eliseo Cerda Muñoz</strong>.
              </p>
              <p>
                Para consultas, cotizaciones, compras o solicitudes relacionadas con el Sitio y sus productos, los
                canales oficiales de contacto son:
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
            </section>

            <section class="legal-bloque">
              <h2>3. Información del Catálogo e Imágenes</h2>
              <p>
                La información, descripciones, formatos y fotografías publicadas en el Sitio tienen carácter
                estrictamente referencial y pueden variar por actualizaciones de etiquetado, presentaciones o
                disponibilidad de inventario. Biodac SpA podrá modificar, agregar o retirar productos e información del
                Sitio en cualquier momento y sin aviso previo.
              </p>
              <p>
                El Sitio no publica precios de venta; los valores vigentes, disponibilidad de stock y condiciones
                comerciales se informan y confirman directamente a través de los canales oficiales de WhatsApp o correo
                electrónico.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>4. Naturaleza de los Productos y Advertencia Sanitaria</h2>
              <p>
                Los productos exhibidos en el Sitio corresponden a suplementos alimentarios y productos nutricionales
                regulados por la normativa sanitaria chilena vigente (Reglamento Sanitario de los Alimentos, D.S. N°
                977/96). Las descripciones publicadas tienen fines únicamente informativos y
                <strong>no constituyen diagnóstico, prescripción médica ni atribuyen propiedades curativas, terapéuticas o preventivas</strong>.
              </p>
              <blockquote class="legal-advertencia">
                <strong>Advertencia sanitaria:</strong> Su uso no es recomendable para consumo por menores de 8 años,
                embarazadas y nodrizas, salvo indicación profesional competente y no reemplaza a una alimentación
                balanceada.
              </blockquote>
              <p>
                Ante condiciones médicas preexistentes o consumo simultáneo de medicamentos, se recomienda consultar
                previamente con un médico o profesional de la salud.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>5. Compras, Envíos y Garantía Legal</h2>
              <p>
                Dado que el Sitio no procesa ventas en línea, toda cotización, compra y coordinación de despacho se
                realiza de forma externa a través de los canales oficiales de <strong>WhatsApp</strong> o
                <strong>correo electrónico</strong> de Biodac SpA. Antes de concretar cualquier compra, se informarán al
                cliente los precios finales, medios de pago aceptados, plazos y tarifas de envío.
              </p>
              <p>
                Todas las ventas concretadas por dichos canales se rigen plenamente por la Ley N° 19.496 sobre
                Protección de los Derechos de los Consumidores, incluida la <strong>garantía legal de 6 meses</strong>
                ante productos fallados, dañados o vencidos, así como las condiciones de devolución aplicables a
                productos de consumo humano, los cuales requieren mantener su envase y sello de seguridad intactos.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>6. Cookies, Almacenamiento Local y Google Analytics</h2>
              <p>
                El Sitio utiliza almacenamiento local del navegador (<code>localStorage</code>) y/o cookies técnicas
                estrictamente necesarias para recordar preferencias básicas de navegación, como la configuración del
                aviso de cookies y el correcto funcionamiento visual del Sitio.
              </p>
              <p>
                Adicionalmente, el Sitio utiliza <strong>Google Analytics</strong> (servicio de analítica de terceros
                provisto por Google LLC) para recopilar información estadística sobre el uso y tráfico del Sitio. Las
                cookies de Google Analytics solo se activarán previo consentimiento libre, informado y específico del
                usuario mediante el aviso de cookies del Sitio, y pueden implicar el procesamiento de datos estadísticos
                en servidores ubicados fuera de Chile. El usuario puede revocar su consentimiento o eliminar estas
                cookies en cualquier momento desde la configuración del aviso del Sitio o desde las opciones de
                privacidad y seguridad de su navegador.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>7. Protección de Datos Personales</h2>
              <p>
                El Sitio no solicita ni almacena datos personales de forma automática para navegar por el catálogo. En
                caso de que el usuario proporcione voluntariamente datos personales (como nombre, correo electrónico,
                dirección o teléfono) al comunicarse por WhatsApp o correo electrónico, dicha información será tratada
                conforme a la Ley N° 19.628 y sus modificaciones establecidas en la Ley N° 21.719 sobre Protección de
                Datos Personales, con la exclusiva finalidad de responder consultas, emitir cotizaciones y coordinar
                compras o despachos.
              </p>
              <p>
                Los datos no serán cedidos ni comunicados a terceros ajenos a la gestión solicitada, salvo obligación
                legal o proveedores estrictamente necesarios para cumplir con el servicio (como empresas de despacho).
                El titular podrá ejercer en cualquier momento sus derechos de
                <strong>acceso, rectificación, supresión, oposición, portabilidad y bloqueo</strong> enviando una
                solicitud a <a href="mailto:acerda@biodac.cl">acerda&#64;biodac.cl</a> o al teléfono
                <a href="tel:+56936264950">+56 9 3626 4950</a>.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>8. Propiedad Intelectual</h2>
              <p>
                Todos los contenidos publicados en el Sitio —incluyendo, sin limitación, las marcas Pranalab y Biodac,
                logotipos, textos, fichas descriptivas, fotografías de productos, diseños y código fuente— son propiedad
                de Biodac SpA o se utilizan con autorización de sus respectivos titulares, encontrándose protegidos por
                las leyes chilenas de propiedad intelectual e industrial. Queda prohibida su reproducción, distribución,
                modificación o uso comercial total o parcial sin autorización previa y por escrito de Biodac SpA.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>9. Enlaces a Plataformas de Terceros</h2>
              <p>
                El Sitio puede contener enlaces o botones de acceso directo hacia servicios externos (como WhatsApp,
                redes sociales u otros sitios de terceros). Biodac SpA no administra ni controla dichas plataformas, por
                lo que no asume responsabilidad por su disponibilidad, contenidos ni por sus respectivas políticas de
                privacidad y términos de uso.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>10. Disponibilidad del Sitio y Limitación de Responsabilidad</h2>
              <p>
                Biodac SpA procura mantener el Sitio actualizado y operativo, pero no garantiza su disponibilidad
                ininterrumpida ni la ausencia absoluta de errores técnicos temporales. El uso del Sitio y de la
                información en él contenida es de exclusiva responsabilidad del visitante.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>11. Modificaciones y Legislación Aplicable</h2>
              <p>
                Biodac SpA se reserva el derecho de actualizar o modificar estos Términos y Condiciones en cualquier
                momento; las modificaciones entrarán en vigencia desde su publicación en el Sitio. Cualquier
                controversia relacionada con el uso del Sitio se regirá por las leyes de la República de Chile y será
                sometida a los tribunales ordinarios de justicia competentes en Chile, sin perjuicio de las normas
                imperativas de protección al consumidor que resulten aplicables.
              </p>
            </section>

            <p class="legal-fecha"><em>Última actualización: 30 de diciembre de 2026.</em></p>
          </div>

          <footer class="legal-documento__pie">
            <a routerLink="/politica-de-privacidad" class="boton boton--secundario">Ver Política de Privacidad</a>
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
      margin-bottom: 0;
      line-height: 1.22;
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

    .legal-advertencia {
      margin: 0.85rem 0;
      padding: 1rem 1.2rem;
      background-color: #f6faf7;
      border-left: 4px solid var(--color-verde-salvia);
      border-radius: 0 12px 12px 0;
      font-size: 0.95rem;
      line-height: 1.65;
      color: var(--color-verde-profundo);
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
export class TerminosComponent { }
