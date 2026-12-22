"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { brand, whatsappLink } from "@/lib/brand";
import { isInterest, type Interest } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import { fill } from "@/lib/i18n/format";
import { INTEREST_EVENT } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
import { CheckIcon } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";

type Status = "idle" | "sending" | "ok" | "error";
type Field = "nombre" | "whatsapp" | "ciudad";
type Errors = Partial<Record<Field, string>>;

const FIELD_ORDER: Field[] = ["nombre", "whatsapp", "ciudad"];

/**
 * Formulario de contacto (#contacto). Sin endpoint configurado abre WhatsApp
 * con el mensaje armado; con Formspree (lib/brand.ts) lo envía por POST.
 */
export default function ContactCTA({
  t,
  privacyHref,
  options,
}: {
  t: Dictionary["contact"];
  privacyHref: string;
  /** Opciones de "Me interesa" de esta página (lib/content: mainInterests / partnerInterests). */
  options: readonly Interest[];
}) {
  const allowed = (value: string | null): value is Interest => isInterest(value) && options.includes(value);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [interes, setInteres] = useState<Interest>(options[0]);
  /** Link de WhatsApp para reintentar si el envío por endpoint falla. */
  const [fallbackUrl, setFallbackUrl] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  // Preselección desde otros CTA: al cargar (?interes=fleet#contacto) o al
  // hacer click sin recargar (evento de lib/contact.ts).
  useEffect(() => {
    const pick = (value: string | null) => {
      if (isInterest(value) && options.includes(value)) setInteres(value);
    };
    pick(new URLSearchParams(window.location.search).get("interes"));

    const onSelect = (e: Event) => pick((e as CustomEvent<string>).detail);
    window.addEventListener(INTEREST_EVENT, onSelect);
    return () => window.removeEventListener(INTEREST_EVENT, onSelect);
  }, [options]);

  // Al enviar, el foco pasa al mensaje de éxito (lectores de pantalla).
  useEffect(() => {
    if (status === "ok") successRef.current?.focus();
  }, [status]);

  function validate(data: Record<string, string>): Errors {
    const e: Errors = {};
    if (!data.nombre?.trim()) e.nombre = t.errors.name;
    const digits = (data.whatsapp ?? "").replace(/\D/g, "");
    if (!digits) e.whatsapp = t.errors.phone;
    else if (digits.length < 8) e.whatsapp = t.errors.phoneInvalid;
    if (!data.ciudad?.trim()) e.ciudad = t.errors.city;
    return e;
  }

  async function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(Array.from(fd.entries()).map(([k, v]) => [k, String(v)]));

    const validation = validate(data);
    setErrors(validation);
    const firstInvalid = FIELD_ORDER.find((f) => validation[f]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    trackEvent("lead", { interes: data.interes, ciudad: data.ciudad });
    trackEvent("form_submit", { interes: data.interes });

    const interesLabel = isInterest(data.interes) ? t.interests[data.interes] : data.interes;
    const msg = fill(t.whatsappMessage, {
      brand: brand.name,
      name: data.nombre.trim(),
      city: data.ciudad.trim(),
      interest: interesLabel,
      message: data.mensaje?.trim() ? fill(t.whatsappMessageExtra, { message: data.mensaje.trim() }) : "",
      phone: data.whatsapp.trim(),
    });

    const endpoint = brand.integrations.formspreeEndpoint;
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: fd,
        });
        if (!res.ok) throw new Error("Network error");
      } else {
        // Sin endpoint: abrimos WhatsApp con el mensaje prearmado.
        window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
      }
      setStatus("ok");
      form.reset();
    } catch {
      // Después de un await el navegador bloquea window.open: mostramos un
      // link a WhatsApp para no perder el lead.
      setFallbackUrl(whatsappLink(msg));
      setStatus("error");
    }
  }

  /** Props de accesibilidad y estilo de un campo con posible error. */
  function fieldProps(name: Field) {
    const error = errors[name];
    return {
      id: name,
      name,
      "aria-invalid": !!error,
      "aria-describedby": error ? `${name}-error` : undefined,
      "aria-required": true,
      onChange: () => error && setErrors((prev) => ({ ...prev, [name]: undefined })),
      className: `${fieldClass} ${error ? "border-red-500 focus:border-red-600" : "border-ink/15 focus:border-primary"}`,
    };
  }

  const label = (htmlFor: string, text: string, required = false) => (
    <label htmlFor={htmlFor} className="font-mono text-xs uppercase tracking-wider text-muted">
      {text}
      {required ? (
        <>
          <span aria-hidden className="ml-0.5 text-primary">
            *
          </span>
          <span className="sr-only"> ({t.required})</span>
        </>
      ) : null}
    </label>
  );

  const errorText = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600">
        {errors[name]}
      </p>
    ) : null;

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="py-20 sm:py-28">
      <div className="container-evotuc">
        <div className="overflow-hidden rounded-3xl bg-ink text-paper shadow-lift">
          <div className="grid lg:grid-cols-2">
            {/* Copy */}
            <div className="relative flex flex-col justify-center p-8 sm:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-primary/40 blur-3xl"
              />
              <Reveal className="relative">
                <p className="eyebrow text-volt">{t.eyebrow}</p>
                <h2
                  id="contacto-title"
                  className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
                >
                  {t.title}
                </h2>
                <p className="mt-5 max-w-md text-lg text-paper/80">{t.subtitle}</p>
                <ul className="mt-8 space-y-3">
                  {t.perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-3 text-paper/90">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-volt/15">
                        <CheckIcon className="h-3.5 w-3.5 text-volt" />
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Formulario */}
            <div className="bg-white p-8 text-ink sm:p-12">
              {status === "ok" ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  className="flex h-full flex-col items-start justify-center gap-4 outline-none"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-volt">
                    <CheckIcon className="h-7 w-7 text-ink" />
                  </span>
                  <h3 className="font-display text-2xl font-bold">{t.success.title}</h3>
                  <p className="text-muted">{t.success.body}</p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="btn-ghost mt-2"
                  >
                    {t.success.again}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    {label("nombre", t.fields.name.label, true)}
                    <input
                      {...fieldProps("nombre")}
                      type="text"
                      autoComplete="name"
                      placeholder={t.fields.name.placeholder}
                    />
                    {errorText("nombre")}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      {label("whatsapp", t.fields.phone.label, true)}
                      <input
                        {...fieldProps("whatsapp")}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder={t.fields.phone.placeholder}
                      />
                      {errors.whatsapp ? (
                        errorText("whatsapp")
                      ) : (
                        <p className="mt-1.5 text-xs text-muted">{t.fields.phone.hint}</p>
                      )}
                    </div>
                    <div>
                      {label("ciudad", t.fields.city.label, true)}
                      <input
                        {...fieldProps("ciudad")}
                        type="text"
                        autoComplete="address-level2"
                        placeholder={t.fields.city.placeholder}
                      />
                      {errorText("ciudad")}
                    </div>
                  </div>

                  <div>
                    {label("interes", t.fields.interest.label)}
                    <select
                      id="interes"
                      name="interes"
                      className={`${fieldClass} border-ink/15 focus:border-primary`}
                      value={interes}
                      onChange={(e) => allowed(e.target.value) && setInteres(e.target.value)}
                    >
                      {options.map((value) => (
                        <option key={value} value={value}>
                          {t.interests[value]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    {label("mensaje", t.fields.message.label)}
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={3}
                      className={`${fieldClass} border-ink/15 focus:border-primary`}
                      placeholder={t.fields.message.placeholder}
                    />
                  </div>

                  {Object.values(errors).some(Boolean) ? (
                    <p role="alert" className="text-sm font-medium text-red-600">
                      {t.errors.summary}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-volt w-full disabled:cursor-wait disabled:opacity-60"
                  >
                    {status === "sending" ? t.sending : t.submit}
                  </button>

                  <p className="text-center text-xs text-muted">
                    {t.privacyNote}{" "}
                    <a href={privacyHref} className="underline underline-offset-2 hover:text-primary">
                      {t.privacyLink}
                    </a>
                    .
                  </p>

                  {status === "error" && (
                    <p className="text-sm text-muted" role="status">
                      {t.error.before}{" "}
                      <a
                        href={fallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary underline"
                      >
                        {t.error.link}
                      </a>{" "}
                      {t.error.after}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const fieldClass =
  "mt-1.5 w-full rounded-xl border bg-paper px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:outline-none focus:ring-4 focus:ring-primary/10";
