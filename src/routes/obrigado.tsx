import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowLeft, Clock, Mail } from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import logoWhite from "@/assets/logo-white.svg.asset.json";

export const Route = createFileRoute("/obrigado")({
  head: () => ({
    meta: [
      { title: "Obrigado! — Anonify" },
      {
        name: "description",
        content:
          "Recebemos seus dados. Nossa equipe entrará em contato para agendar a demonstração do canal de denúncias Anonify.",
      },
      { property: "og:title", content: "Obrigado! — Anonify" },
      {
        property: "og:description",
        content:
          "Recebemos seus dados. Nossa equipe entrará em contato para agendar sua demonstração.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="hero-grid-bg absolute inset-0" />
      <div className="glow-orb left-1/2 top-[-160px] size-[560px] -translate-x-1/2 bg-primary/25" />

      <header className="relative mx-auto flex h-16 max-w-6xl items-center px-6">
        <Link to="/" aria-label="Anonify">
          <img src={logoWhite.url} alt="Anonify" className="h-7 w-auto" />
        </Link>
      </header>

      <main className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        <Reveal variant="scale">
          <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-primary/15 text-brand-glow">
            <CheckCircle2 className="size-10" />
          </div>
        </Reveal>

        <Reveal delay={140}>
          <h1 className="mt-8 text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
            Obrigado! <span className="text-gradient">Recebemos seus dados.</span>
          </h1>
        </Reveal>

        <Reveal delay={260}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Nossa equipe entrará em contato em breve para agendar a demonstração
            do seu canal de denúncias anônimas.
          </p>
        </Reveal>

        <Reveal delay={380} className="mt-12 w-full">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="glass-card card-hover group rounded-2xl p-6 text-left">
              <div className="icon-chip flex size-11 items-center justify-center rounded-xl bg-primary/15 text-brand-glow">
                <Clock className="size-5" />
              </div>
              <h2 className="mt-4 text-sm font-semibold">Retorno rápido</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Entramos em contato em até 1 dia útil pelo telefone informado.
              </p>
            </div>
            <div className="glass-card card-hover group rounded-2xl p-6 text-left">
              <div className="icon-chip flex size-11 items-center justify-center rounded-xl bg-primary/15 text-brand-glow">
                <Mail className="size-5" />
              </div>
              <h2 className="mt-4 text-sm font-semibold">Fique de olho no e-mail</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Enviaremos os próximos passos para o seu e-mail corporativo.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <Link
            to="/"
            className="btn-glow group mt-12 inline-flex items-center justify-center gap-2.5 rounded-xl bg-primary px-8 py-4 text-sm font-semibold tracking-wide text-primary-foreground uppercase"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
            voltar para a página inicial
          </Link>
        </Reveal>
      </main>
    </div>
  );
}
