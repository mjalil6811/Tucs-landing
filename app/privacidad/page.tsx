import type { Metadata } from "next";
import { brand } from "@/lib/brand";

/*
 * Política de privacidad (Ley 25.326). El formulario de #contacto junta datos
 * personales, así que el sitio necesita esta página.
 * Los servicios se listan según lo configurado en lib/brand.ts → integrations:
 * si se activa Formspree, GA4 o Meta Pixel, aparecen acá solos.
 * Antes de publicar cambios grandes, hacela revisar por un asesor legal.
 */
const UPDATED = "22 de diciembre de 2026";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo ${brand.name} trata los datos personales que se cargan en este sitio.`,
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  const { formspreeEndpoint, ga4Id, metaPixelId } = brand.integrations;
  const domain = brand.url.replace(/^https?:\/\//, "");

  return (
    <article className="container-evotuc max-w-3xl pb-20 pt-28 sm:pt-32">
      <p className="eyebrow">LEGAL</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        Política de privacidad
      </h1>
      <p className="mt-3 font-mono text-xs text-muted">Última actualización: {UPDATED}</p>

      <div className="mt-10 space-y-8 text-ink/85 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <section>
          <h2>Quiénes somos</h2>
          <p>
            {brand.name} es una marca de <b>{brand.legalName}</b>, CUIT {brand.cuit}, con domicilio
            en {brand.address}.
            Somos responsables de los datos personales que se cargan en este sitio ({domain}).
          </p>
        </section>

        <section>
          <h2>Qué datos juntamos</h2>
          <p>
            <b>Cuando completás el formulario de contacto:</b> tu nombre, tu número de WhatsApp,
            tu ciudad, qué te interesa y, si lo escribís, tu mensaje.
          </p>
          <p>
            <b>Cuando nos escribís por WhatsApp o por email:</b> lo que nos mandes y tu número o
            dirección de email.
          </p>
          {ga4Id || metaPixelId ? (
            <p>
              <b>Cuando visitás este sitio:</b> usamos{" "}
              {[ga4Id && "Google Analytics", metaPixelId && "el píxel de Meta (Facebook e Instagram)"]
                .filter(Boolean)
                .join(" y ")}{" "}
              para medir las visitas y las consultas que llegan desde nuestros anuncios. Estos
              servicios pueden guardar cookies en tu navegador; podés bloquearlas desde su
              configuración.
            </p>
          ) : null}
        </section>

        <section>
          <h2>Para qué los usamos</h2>
          <ul>
            <li>Responder tu consulta y armarte una cotización.</li>
            <li>Coordinar reuniones si te interesa alguno de nuestros modelos de inversión.</li>
            <li>Saber cómo llegan nuestros clientes, para mejorar lo que hacemos.</li>
          </ul>
          <p>
            No vendemos ni alquilamos tus datos, y no los usamos para nada distinto de lo que dice
            esta política.
          </p>
        </section>

        <section>
          <h2>Con quién los compartimos</h2>
          <p>Solo con los servicios que necesitamos para que el sitio y el contacto funcionen:</p>
          <ul>
            <li>
              <b>WhatsApp (Meta)</b>: al enviar el formulario se abre WhatsApp con tu mensaje para
              que nos lo mandes.
            </li>
            {formspreeEndpoint ? (
              <li>
                <b>Formspree</b>: recibe el formulario y nos lo reenvía (servidores en Estados Unidos).
              </li>
            ) : null}
            <li>
              <b>Vercel</b>: publicación del sitio (servidores en Estados Unidos y otros países).
            </li>
            {ga4Id ? <li><b>Google</b>: medición de visitas (Google Analytics).</li> : null}
            {metaPixelId ? <li><b>Meta</b>: medición de anuncios (píxel de Meta).</li> : null}
          </ul>
          <p>
            Algunos de estos servidores están fuera de la Argentina. También podemos entregar datos
            si una autoridad competente nos lo exige por ley.
          </p>
        </section>

        <section>
          <h2>Cuánto tiempo los guardamos</h2>
          <p>
            Mientras sigamos en contacto por tu consulta. Si nos pedís que los borremos, lo hacemos
            dentro de los 30 días, salvo los que una ley nos obligue a conservar.
          </p>
        </section>

        <section>
          <h2>Tus derechos</h2>
          <p>
            Podés pedir ver, corregir, actualizar o borrar tus datos escribiendo a{" "}
            <a href={`mailto:${brand.email}`} className="font-semibold text-primary underline">
              {brand.email}
            </a>
            . El acceso es gratis y se puede pedir cada seis meses, salvo que tengas un interés
            legítimo para hacerlo antes (Ley 25.326, artículo 14, inciso 3). Te respondemos dentro
            de los plazos de la ley: 10 días corridos para el acceso y 5 días hábiles para corregir
            o borrar.
          </p>
          <p className="rounded-xl bg-ink/5 p-4 text-sm text-muted">
            La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de
            la Ley N.º 25.326, tiene la atribución de atender las denuncias y reclamos que
            interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas
            vigentes en materia de protección de datos personales.
          </p>
        </section>

        <section>
          <h2>Cambios en esta política</h2>
          <p>Si la cambiamos, actualizamos la fecha de arriba.</p>
        </section>
      </div>
    </article>
  );
}
