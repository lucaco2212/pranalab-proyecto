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
            <h1 class="legal-documento__titulo">Política de Privacidad</h1>
            <p class="legal-documento__intro">
              En <strong>www.pranalab.cl</strong>, operado por <strong>Biodac SpA</strong>, resguardamos la
              confidencialidad y seguridad de los datos personales de nuestros usuarios y clientes.
            </p>
          </header>

          <div class="legal-documento__secciones">
            <section class="legal-bloque">
              <h2>1. Finalidad del Uso de la Información</h2>
              <p>
                La información personal proporcionada por nuestros clientes se utilizará exclusivamente para concretar
                las transacciones en el Sitio, mantener contacto directo con ellos (en relación con el despacho de
                productos, estado de compras realizadas, respuestas a consultas de servicio al cliente o comunicaciones
                afines) y mejorar la labor de información y comercialización de los productos ofrecidos.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>2. Confidencialidad y Terceros</h2>
              <p>
                La información entregada por el usuario será almacenada bajo altos estándares de seguridad y tratada en
                estricta conformidad con la ley. En ningún caso los datos personales podrán comunicarse, venderse o
                cederse a terceros ajenos a la operación, salvo a personas, empresas relacionadas con pranalab.cl o
                Biodac SpA, o proveedores estrictamente necesarios para la prestación del servicio (tales como empresas
                de logística/despacho y pasarelas de pago), quienes están obligados a mantener la misma reserva y
                seguridad.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>3. Derechos del Usuario (Derechos ARCO)</h2>
              <p>
                El usuario registrado o cliente podrá ejercer en cualquier momento sus derechos de acceso
                (información), rectificación (modificación), cancelación (eliminación), oposición y/o bloqueo de sus
                datos personales cuando lo estime pertinente, de acuerdo con lo establecido en la Ley N° 19.628 sobre
                Protección de la Vida Privada y sus actualizaciones contempladas en la Ley N° 21.719.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>4. Canales de Contacto y Modificación de Datos</h2>
              <p>
                Para ejercer cualquiera de los derechos mencionados o realizar consultas sobre el tratamiento de sus
                datos personales, pranalab.cl (Biodac SpA) pone a disposición del usuario los siguientes canales de
                atención, además de las herramientas tecnológicas disponibles en su cuenta dentro del Sitio:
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
          </div>

          <footer class="legal-documento__pie">
            <a routerLink="/terminos-y-condiciones" class="boton boton--secundario">Ver Términos y Condiciones</a>
            <a routerLink="/contacto" class="boton boton--primario">Ir a Contacto</a>
          </footer>
        </article>
      </div>
    </section>
  `,
  styles: [`
    .seccion-legal {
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
      font-size: clamp(1.75rem, 3.5vw, 2.5rem);
      margin-bottom: 0.85rem;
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
export class PrivacidadComponent {}
