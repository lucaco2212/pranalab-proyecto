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
            <h1 class="legal-documento__titulo">Términos y Condiciones</h1>
          </header>

          <div class="legal-documento__secciones">
            <section class="legal-bloque">
              <h2>1. Generalidades</h2>
              <p>
                Las transacciones que se efectúen a través del sitio web www.pranalab.cl, desde ahora denominado
                &ldquo;el Sitio&rdquo;, se sujetan a los presentes Términos y Condiciones y a la legislación nacional
                vigente de la República de Chile.
              </p>
              <p>
                Es requisito esencial para comprar en el Sitio la aceptación previa de estos Términos y Condiciones. Al
                aceptarlos, los usuarios declaran haberse informado de manera clara, comprensible e inequívoca de los
                mismos, y que han tenido la posibilidad de almacenarlos e imprimirlos.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>2. Representante de pranalab.cl</h2>
              <p>
                Para todos los efectos legales y con el propósito de que los usuarios del Sitio puedan comunicarse con
                la empresa, el representante es <strong>Biodac SpA</strong>.
              </p>
              <ul class="legal-lista">
                <li>
                  <strong>Correo electrónico de contacto:</strong>
                  <a href="mailto:acerda@biodac.cl">acerda&#64;biodac.cl</a>
                </li>
                <li>
                  <strong>Teléfono / WhatsApp de contacto:</strong>
                  <a href="tel:+56936264950">+56 9 3626 4950</a>
                </li>
              </ul>
            </section>

            <section class="legal-bloque">
              <h2>3. Cookies en el Sitio</h2>
              <p>
                Una &ldquo;cookie&rdquo; es un pequeño archivo que se almacena en el navegador del usuario al acceder a
                determinados sitios web.
              </p>
              <p>
                Pranalab.cl utiliza cookies para mejorar el conocimiento sobre el uso del Sitio y ofrecer información a
                los clientes respecto a sus preferencias y pautas de navegación.
              </p>
              <ul class="legal-lista">
                <li>
                  <strong>Según su duración:</strong> Pueden ser de &ldquo;sesión&rdquo; (se eliminan una vez que el
                  usuario cierra el navegador web) o &ldquo;persistentes&rdquo; (permanecen en su dispositivo durante un
                  periodo definido por el responsable de la cookie).
                </li>
                <li>
                  <strong>Según su gestión:</strong> Pueden ser propias (gestionadas en el mismo Sitio) o de terceros
                  (enviadas al equipo del usuario desde un dominio externo).
                </li>
              </ul>
              <p>
                El Sitio almacena cookies propias y de terceros con el objetivo de adaptar los contenidos a los
                intereses del usuario y facilitar su navegación. Asimismo, pranalab.cl utiliza cookies de terceros para
                recabar información y someterla a tratamiento estadístico a través de servicios como Google Analytics.
                Una vez que el usuario se conecte nuevamente al Sitio, el servidor reconocerá el identificador
                almacenado en la cookie, suministrando información estadística anónima.
              </p>
              <p>
                El usuario podrá, en cualquier momento, revocar el consentimiento para el uso de cookies mediante su
                desactivación a través de las opciones de privacidad y seguridad de su navegador (Google Chrome, Mozilla
                Firefox, Apple Safari, Microsoft Edge, entre otros).
              </p>
            </section>

            <section class="legal-bloque">
              <h2>4. Registro del Usuario</h2>
              <p>
                El usuario que desee realizar compras a través del Sitio podrá registrarse señalando datos de carácter
                personal referidos a su nombre, correo electrónico, dirección y número telefónico. El usuario garantiza
                la autenticidad, exactitud y vigencia de los datos registrados.
              </p>
              <p>
                El registro y/o compra del usuario en el Sitio implica el conocimiento y aceptación de los presentes
                Términos y Condiciones.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>5. Uso de Datos Personales</h2>
              <p>
                La información entregada por el usuario será almacenada bajo altos estándares de seguridad, tratada en
                conformidad a la legislación chilena vigente sobre protección de datos personales (Ley N° 19.628 y sus
                modificaciones establecidas en la Ley N° 21.719) y con el exclusivo propósito de concretar las
                transacciones en el Sitio, gestionar los despachos y mejorar la labor de información y comercialización
                de los productos ofrecidos. En ningún caso los datos podrán comunicarse o cederse a terceros ajenos a la
                operación, salvo a empresas relacionadas o proveedores logísticos y de pago necesarios para cumplir con
                el servicio prestado por Biodac SpA.
              </p>
              <p>
                El usuario podrá ejercer en cualquier momento sus derechos de acceso, rectificación, cancelación,
                oposición y/o bloqueo de sus datos personales enviando una solicitud al correo
                <a href="mailto:acerda@biodac.cl">acerda&#64;biodac.cl</a>, al teléfono
                <a href="tel:+56936264950">+56 9 3626 4950</a>, o mediante las herramientas disponibles en su perfil
                dentro del Sitio.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>6. Clave Secreta</h2>
              <p>
                Una vez registrado, el usuario deberá crear una clave secreta que le permitirá realizar compras en el
                Sitio de forma segura. El uso correcto y la confidencialidad de la clave secreta son de exclusiva
                responsabilidad del usuario. El usuario tendrá la posibilidad de modificarla en cualquier momento
                siguiendo el procedimiento establecido en el Sitio.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>7. Comunicaciones Promocionales o Publicitarias</h2>
              <p>
                El usuario podrá autorizar el envío de comunicaciones promocionales o publicitarias a su correo
                electrónico. Sin perjuicio de ello, en cualquier momento podrá solicitar la suspensión de dichos envíos
                haciendo clic en el enlace de desuscripción dispuesto en los mismos correos o escribiendo a
                <a href="mailto:acerda@biodac.cl">acerda&#64;biodac.cl</a>. Biodac SpA procesará dicha solicitud en un
                plazo máximo de siete (7) días hábiles.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>8. Uso del Sitio</h2>
              <p>
                El Sitio entrega al usuario de forma clara y precisa los pasos e instrucciones para realizar compras en
                línea. El solo hecho de que el usuario efectúe una compra siguiendo dichas instrucciones demuestra que
                pranalab.cl (Biodac SpA) cumple con el deber de información previa establecido en este punto.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>9. Medios de Pago</h2>
              <p>Únicamente se podrán utilizar los medios de pago informados en el Sitio:</p>
              <ul class="legal-lista">
                <li>
                  <strong>9.1. Tarjetas de crédito bancarias:</strong> Visa, Mastercard, Magna, Diners Club
                  International o American Express, emitidas en Chile o en el extranjero.
                </li>
                <li>
                  <strong>9.2. Tarjetas de débito bancarias:</strong> Acogidas al sistema Redcompra, emitidas por
                  instituciones financieras nacionales.
                </li>
              </ul>
              <p>
                Las compras realizadas mediante alguna de las tarjetas aceptadas en el Sitio estarán sujetas a lo
                establecido en estos Términos y Condiciones y a las estipulaciones de los respectivos contratos de
                apertura suscritos por los usuarios con sus entidades financieras, los cuales predominan frente al
                presente instrumento respecto a las condiciones bancarias. De esta forma, se excluye cualquier
                responsabilidad que quisiera asignársele a Biodac SpA derivada de dichos contratos bancarios.
              </p>
              <p>
                El pago con tarjetas se procesa a través de WebPay (u otras pasarelas de pago autorizadas e informadas
                en el Sitio), sistemas de pago electrónico que gestionan el cobro de forma segura. La información
                personal de los usuarios se resguarda bajo estándares de seguridad y pranalab.cl (Biodac SpA) no
                almacena los datos de las tarjetas de crédito o débito ingresados por los usuarios al momento de
                realizar los pagos. Los usuarios podrán utilizar libremente cualquiera de los medios de pago habilitados
                en el Sitio.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>10. Formación del Consentimiento</h2>
              <p>
                La aceptación de ofertas o compras realizadas en el Sitio requerirá para su perfeccionamiento la
                confirmación y validación previa por parte de pranalab.cl (Biodac SpA), lo cual, junto con los
                requisitos generales establecidos en la ley, constituye un elemento esencial para la formación del
                consentimiento. Para confirmar la transacción, Biodac SpA verificará:
              </p>
              <ul class="legal-lista legal-lista--sin-vineta">
                <li><strong>(a)</strong> Que dispone, al tiempo de aceptación de la oferta, de los productos en stock.</li>
                <li><strong>(b)</strong> Que valida y acepta el medio de pago ofrecido por el usuario.</li>
                <li>
                  <strong>(c)</strong> Que los datos registrados por el usuario en el Sitio coinciden con los
                  proporcionados al efectuar la compra.
                </li>
              </ul>
              <p>
                Una vez validada la transacción, pranalab.cl enviará una confirmación escrita (comprobante o
                boleta/factura electrónica) a la dirección de correo electrónico registrada por el usuario. El
                consentimiento se entenderá formado una vez enviada dicha confirmación escrita. La sola visita al Sitio
                no impone al usuario obligación alguna, a menos que haya aceptado en forma inequívoca las condiciones
                ofrecidas.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>11. Condiciones de la Oferta</h2>
              <p>
                Los productos, precios y condiciones ofrecidas se encontrarán vigentes mientras estén publicados y
                disponibles para su revisión en el Sitio. Biodac SpA podrá modificar la información, stock y precios
                entregados en cualquier momento y sin aviso previo, respetando siempre las condiciones vigentes al
                momento de recibir y validar la compra de un usuario.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>12. Propiedades de los Productos</h2>
              <p>
                Las propiedades atribuidas a los productos naturales indicados en el Sitio se basan en el conocimiento
                popular, literatura de referencia y uso tradicional de sus ingredientes. No existe afirmación médica ni
                diagnóstico clínico detrás de estas descripciones, salvo que se indique explícitamente un respaldo
                científico específico. Los efectos de los productos naturales pueden variar de persona a persona; se
                recomienda consultar siempre con un médico o profesional de la salud antes de consumirlos, especialmente
                en casos de embarazo, lactancia o condiciones médicas preexistentes.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>13. Cupones y Descuentos Especiales</h2>
              <p>
                Se podrán utilizar cupones de descuento otorgados por pranalab.cl (Biodac SpA). En caso de que un usuario
                utilice un cupón, este podrá aplicarse una sola vez y por el monto o porcentaje correspondiente. Los
                descuentos proporcionados mediante cupones no son acumulables entre sí ni con otras promociones, salvo
                indicación expresa. Algunos cupones pueden estar sujetos a limitaciones como cantidad de usos, compra
                mínima o fecha de expiración. Para más información sobre las condiciones de un cupón, puedes
                contactarnos en <a href="mailto:acerda@biodac.cl">acerda&#64;biodac.cl</a> o al
                <a href="tel:+56936264950">+56 9 3626 4950</a>.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>14. Despacho de Productos</h2>
              <p>
                Los productos comprados serán enviados al usuario al domicilio que este haya señalado al momento de
                realizar la compra o registrarse en el Sitio, de acuerdo con los plazos, tarifas y condiciones
                establecidas en la sección Políticas de Envío.
              </p>
            </section>

            <section class="legal-bloque">
              <h2>15. Cambios, Devoluciones y Derecho a Retracto</h2>
              <p>
                Las instrucciones, plazos y especificaciones para el cambio y devolución de productos —así como el
                ejercicio de la garantía legal y el derecho a retracto conforme a la Ley N° 19.496 sobre Protección de
                los Derechos de los Consumidores— se encuentran detallados en la sección Política de Cambios y
                Devoluciones del Sitio.
              </p>
            </section>
          </div>

          <footer class="legal-documento__pie">
            <a routerLink="/politica-de-privacidad" class="boton boton--secundario">Ver Política de Privacidad</a>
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
      margin-bottom: 0;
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

    .legal-lista--sin-vineta {
      list-style: none;
      padding-left: 0.75rem;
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
export class TerminosComponent {}
