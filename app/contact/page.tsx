import { Metadata } from "next";
import ContactForm from "@/app/_components/contact/contact-form";
import SectionHeading from "@/app/_components/home/section-heading";

export const metadata: Metadata = {
  title: "Contacto - Estelar Resto",
  description:
    "Ponte en contacto con Estelar Resto. Te responderemos pronto con la información que necesites sobre reservas, eventos o consultas.",
};

export default function Contact() {
  return (
    <main className="flex min-h-screen flex-col bg-zinc-950 text-slate-100">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(146,96,226,0.25),_transparent_35%),linear-gradient(180deg,_#0b1121_0%,_#111827_60%)]">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1577854212617-5dd579f3c4fa?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
        <div className="relative mx-auto flex max-w-4xl flex-col gap-10 px-6 py-24 lg:px-8 lg:py-32">
          <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-2xl shadow-black/30 backdrop-blur-sm">
            <SectionHeading
              eyebrow="Ponte en contacto"
              title="Contáctanos"
              description="¿Tienes preguntas sobre nuestros platos, deseas hacer una reserva o tienes alguna consulta especial? Estamos aquí para ayudarte."
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-6 py-20 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-2xl shadow-black/20 backdrop-blur-sm">
          <ContactForm />
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-950/80 py-20">
        <div className="mx-auto grid max-w-4xl gap-8 px-6 md:grid-cols-3 lg:px-8">
          <article className="flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-violet-500/20 p-4">
              <svg
                className="h-6 w-6 text-violet-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white">Email</h3>
            <p className="mt-2 text-sm text-slate-300">contacto@estelar.com</p>
          </article>

          <article className="flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-violet-500/20 p-4">
              <svg
                className="h-6 w-6 text-violet-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white">Teléfono</h3>
            <p className="mt-2 text-sm text-slate-300">+54 (11) 5555-1234</p>
          </article>

          <article className="flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-violet-500/20 p-4">
              <svg
                className="h-6 w-6 text-violet-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white">Ubicación</h3>
            <p className="mt-2 text-sm text-slate-300">
              Av. Gourmet 123, Buenos Aires
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
