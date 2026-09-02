import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
  EyeOff,
  LayoutDashboard,
  Radar,
  Palette,
  Rocket,
  ArrowRight,
  Building2,
  MousePointerClick,
  Inbox,
  ClipboardList,
  Compass,
  Quote,
  Lock,
  Zap,
  FolderKanban,
  ChevronDown,
  PlayCircle,
} from "lucide-react";
import { Reveal } from "@/hooks/use-reveal";
import { CTAProvider, useCTA } from "@/components/cta-dialogs";
import logoWhite from "@/assets/logo-white.svg.asset.json";
import dashboardHome from "@/assets/dashboard-home.png.asset.json";
import dashboardDenuncias from "@/assets/dashboard-denuncias.png.asset.json";
import dashboardEmpresa from "@/assets/dashboard-empresa.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anonify — Canal de Denúncias Anônimas para sua Empresa" },
      {
        name: "description",
        content:
          "Tenha um canal de denúncias anônimas na sua empresa conforme a Lei 14.457/22 pede. Ativação em poucos minutos, denúncias anônimas e gestão centralizada.",
      },
      {
        property: "og:title",
        content: "Anonify — Canal de Denúncias Anônimas para sua Empresa",
      },
      {
        property: "og:description",
        content:
          "Tenha um canal de denúncias anônimas na sua empresa conforme a Lei 14.457/22 pede. Ativação em poucos minutos, denúncias anônimas e gestão centralizada.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

function CTAButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { openForm } = useCTA();
  return (
    <button
      type="button"
      onClick={openForm}
      className={`btn-glow group inline-flex items-center justify-center gap-2.5 rounded-xl bg-primary px-8 py-4 text-sm font-semibold tracking-wide text-primary-foreground uppercase ${className}`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
    </button>
  );
}

function DemoButton({ className = "" }: { className?: string }) {
  const { openDemo } = useCTA();
  return (
    <button
      type="button"
      onClick={openDemo}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-xl border border-primary/40 bg-primary/10 px-8 py-4 text-sm font-semibold tracking-wide text-foreground uppercase transition-colors duration-300 hover:border-primary/70 hover:bg-primary/20 ${className}`}
    >
      <PlayCircle className="size-5 text-brand-glow transition-transform duration-300 group-hover:scale-110" />
      ver demonstração
    </button>
  );
}

function Navbar() {
  const { openForm, openDemo } = useCTA();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#" aria-label="Anonify">
          <img src={logoWhite.url} alt="Anonify" className="h-7 w-auto" />
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#problema" className="transition-colors hover:text-foreground">
            O problema
          </a>
          <a href="#plataforma" className="transition-colors hover:text-foreground">
            A plataforma
          </a>
          <a href="#beneficios" className="transition-colors hover:text-foreground">
            Benefícios
          </a>
          <a href="#depoimentos" className="transition-colors hover:text-foreground">
            Depoimentos
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openDemo}
            className="hidden items-center gap-2 rounded-lg border border-primary/40 px-4 py-2.5 text-xs font-semibold tracking-wide text-foreground uppercase transition-colors hover:bg-primary/15 sm:inline-flex"
          >
            <PlayCircle className="size-4 text-brand-glow" />
            Ver demo
          </button>
          <button
            type="button"
            onClick={openForm}
            className="btn-glow rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold tracking-wide text-primary-foreground uppercase"
          >
            Criar meu canal
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24">
      <div className="hero-grid-bg absolute inset-0" />
      <div className="glow-orb left-1/2 top-[-200px] size-[560px] -translate-x-1/2 bg-primary/25" />
      <div className="glow-orb right-[-120px] top-[320px] size-[380px] bg-brand-glow/15" />

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-brand-glow">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-brand-glow" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-glow" />
            </span>
            Conforme a Lei 14.457/22
          </span>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl leading-[1.15] font-bold tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Gestor de RH: Tenha um{" "}
            <span className="text-gradient">canal de denúncias anônimas</span> na sua empresa
            conforme a Lei 14.457/22 pede!
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Dê aos seus colaboradores um canal seguro para denunciar assédio, fraude,
            irregularidades e desvios de conduta.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-10 flex flex-col items-center gap-5">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <CTAButton className="animate-glow-pulse">criar meu canal de denúncias</CTAButton>
              <DemoButton />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Zap className="size-4 text-brand-glow" /> Ativação em poucos minutos
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 sm:block" />
              <span className="inline-flex items-center gap-2">
                <EyeOff className="size-4 text-brand-glow" /> Denúncias anônimas
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-muted-foreground/50 sm:block" />
              <span className="inline-flex items-center gap-2">
                <FolderKanban className="size-4 text-brand-glow" /> Gestão centralizada
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={480} className="relative mt-16">
          <div className="animate-float">
            <div className="screenshot-frame mx-auto max-w-4xl overflow-hidden rounded-2xl bg-surface">
              <img
                src={dashboardHome.url}
                alt="Dashboard da Anonify com resumo e lista de denúncias"
                className="w-full"
                loading="eager"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
        </Reveal>

        <div className="mt-10 flex justify-center text-muted-foreground">
          <ChevronDown className="size-5 animate-bounce-soft" />
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section id="problema" className="relative overflow-hidden py-24">
      <div className="glow-orb left-[-160px] top-1/3 size-[420px] bg-primary/12" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] text-brand-glow uppercase">
                O problema
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                Se ninguém se sente seguro para denunciar, sua empresa{" "}
                <span className="text-gradient">nunca descobre o problema.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Assédio, fraude, conflitos de interesse e outras irregularidades podem estar
                acontecendo dentro da empresa!
              </p>
            </Reveal>
            <Reveal delay={260}>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                A Anonify cria um canal oficial e exclusivo para que essas situações possam ser
                relatadas com segurança e anonimato na sua empresa.
              </p>
            </Reveal>
            <Reveal delay={380}>
              <div className="mt-8">
                <CTAButton>ADQUIRIR PARA MINHA EMPRESA</CTAButton>
              </div>
            </Reveal>
          </div>

          <div className="space-y-5">
            <Reveal delay={200}>
              <div className="glass-card card-hover group flex items-start gap-4 rounded-2xl p-6">
                <div className="icon-chip flex size-11 shrink-0 items-center justify-center rounded-xl bg-destructive/15 text-destructive">
                  <Quote className="size-5" />
                </div>
                <div>
                  <p className="text-lg font-semibold">“Para quem eu vou denunciar?”</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Sem um canal definido, o colaborador não sabe a quem recorrer.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={340}>
              <div className="glass-card card-hover group flex items-start gap-4 rounded-2xl p-6 lg:ml-10">
                <div className="icon-chip flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-brand-glow">
                  <Quote className="size-5" />
                </div>
                <div>
                  <p className="text-lg font-semibold">
                    “Será que alguém realmente vai analisar isso?”
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Sem processo claro, a denúncia vira ruído — e o problema continua.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={480}>
              <div className="glass-card card-hover group flex items-start gap-4 rounded-2xl border-primary/30 p-6 lg:ml-20">
                <div className="icon-chip flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="text-lg font-semibold">Com a Anonify, existe um canal.</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Oficial, exclusivo, seguro e anônimo — do relato à condução do caso.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    icon: Building2,
    title: "Sua empresa cria o canal",
    text: "Tenha uma página própria para receber relatos, personalizada com a identidade da sua empresa.",
  },
  {
    icon: MousePointerClick,
    title: "O colaborador acessa",
    text: "Ele pode utilizar o canal para relatar situações que precisam chegar à empresa, de forma anônima.",
  },
  {
    icon: Inbox,
    title: "A denúncia é registrada",
    text: "O relato é recebido e organizado dentro da plataforma, sem depender de e-mail ou WhatsApp. 100% anônimo!",
  },
  {
    icon: ClipboardList,
    title: "Sua equipe gerencia o caso",
    text: "RH, Compliance ou responsáveis autorizados conseguem acompanhar os relatos e conduzir o processo internamente.",
  },
  {
    icon: Compass,
    title: "A Anonify ajuda a direcionar os próximos passos",
    text: "A partir da denúncia recebida, a plataforma gera um plano de ação com orientações e pontos de atenção para apoiar o responsável a conduzir o caso!",
  },
];

function Platform() {
  return (
    <section id="plataforma" className="relative overflow-hidden py-24">
      <div className="glow-orb right-[-140px] top-24 size-[400px] bg-primary/12" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-brand-glow uppercase">
            O que é a Anonify?
          </span>
          <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            O que é a <span className="text-gradient">Anonify?</span>
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Uma plataforma que permite criar um canal corporativo próprio para receber, organizar,
            acompanhar e gerenciar denúncias corporativas em um único ambiente.
          </p>
        </Reveal>

        <Reveal variant="scale" delay={150} className="mt-14">
          <div className="animate-float-slow">
            <div className="screenshot-frame mx-auto max-w-3xl overflow-hidden rounded-2xl bg-surface">
              <img
                src={dashboardEmpresa.url}
                alt="Customizações da página de denúncia da empresa na Anonify"
                className="w-full"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-20">
          <Reveal>
            <h3 className="text-center text-xl font-semibold text-foreground">Funciona assim:</h3>
          </Reveal>

          <div className="relative mt-12">
            <div className="absolute top-6 right-8 left-8 hidden border-t border-dashed border-primary/25 lg:block" />
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((step, i) => (
                <Reveal as="li" key={step.title} delay={i * 120}>
                  <div className="glass-card card-hover group relative h-full rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div className="icon-chip flex size-12 items-center justify-center rounded-xl bg-primary/15 text-brand-glow">
                        <step.icon className="size-6" />
                      </div>
                      <span className="text-4xl font-bold text-primary/15 transition-colors duration-300 group-hover:text-primary/35">
                        {i + 1}
                      </span>
                    </div>
                    <h4 className="mt-5 text-sm leading-snug font-semibold">{step.title}</h4>
                    <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                      {step.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <Reveal variant="scale" delay={150} className="mt-20">
          <div className="screenshot-frame mx-auto max-w-3xl overflow-hidden rounded-2xl bg-surface">
            <img
              src={dashboardDenuncias.url}
              alt="Lista de denúncias na plataforma Anonify com status e categorias"
              className="w-full"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const benefits = [
  {
    icon: Lock,
    title: "CANAL EXCLUSIVO",
    text: "Crie um espaço específico para sua empresa receber denúncias e relatos.",
  },
  {
    icon: EyeOff,
    title: "ANONIMATO",
    text: "Ofereça uma alternativa para que colaboradores possam relatar situações sem precisar expor sua identidade.",
  },
  {
    icon: LayoutDashboard,
    title: "GESTÃO CENTRALIZADA",
    text: "Tenha os relatos organizados em um único ambiente para facilitar o acompanhamento.",
  },
  {
    icon: Radar,
    title: "ACOMPANHAMENTO DOS CASOS",
    text: "Evite que uma denúncia simplesmente desapareça depois de ser enviada.",
  },
  {
    icon: Palette,
    title: "PERSONALIZAÇÃO",
    text: "Estruture o canal de acordo com a realidade e as necessidades da sua empresa.",
  },
  {
    icon: Rocket,
    title: "IMPLEMENTAÇÃO SIMPLES",
    text: "Coloque seu canal no ar sem depender de um projeto complexo de tecnologia.",
  },
];

function Benefits() {
  return (
    <section id="beneficios" className="relative overflow-hidden py-24">
      <div className="glow-orb left-1/2 top-0 size-[500px] -translate-x-1/2 bg-primary/10" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-brand-glow uppercase">
            Por que usar a Anonify?
          </span>
          <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            Com a Anonify, sua empresa estrutura o recebimento e a gestão de denúncias em um{" "}
            <span className="text-gradient">ambiente próprio.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 130}>
              <div className="glass-card card-hover group h-full rounded-2xl p-7">
                <div className="icon-chip flex size-12 items-center justify-center rounded-xl bg-primary/15 text-brand-glow">
                  <b.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-sm font-bold tracking-wider">{b.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "A implementação foi muito mais simples do que esperávamos. Hoje temos um canal estruturado para receber denúncias e muito mais segurança para conduzir cada caso.",
    name: "Mariana O.",
    role: "Gerente de Recursos Humanos",
  },
  {
    quote:
      "Antes, não tínhamos um processo claro para receber e acompanhar denúncias. Com a Anonify, conseguimos centralizar essa operação e dar mais segurança para quem precisa falar.",
    name: "Ricardo M.",
    role: "Diretor de Recursos Humanos",
  },
  {
    quote:
      "O diferencial foi não ficar apenas no recebimento da denúncia. A plataforma também nos ajuda a entender os próximos passos para conduzir cada situação internamente da melhor forma.",
    name: "Camila F.",
    role: "Coordenadora de Compliance",
  },
];

function SocialProof() {
  return (
    <section id="depoimentos" className="relative overflow-hidden py-24">
      <div className="glow-orb right-[-120px] bottom-0 size-[380px] bg-brand-glow/10" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold tracking-[0.2em] text-brand-glow uppercase">
            Prova social
          </span>
          <h2 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            Empresas estão deixando de improvisar quando o assunto é{" "}
            <span className="text-gradient">denúncia.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 140} variant="scale">
              <figure className="glass-card card-hover group flex h-full flex-col rounded-2xl p-7">
                <Quote className="size-7 text-primary/40 transition-colors duration-300 group-hover:text-brand-glow" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta-final" className="relative overflow-hidden py-28">
      <div className="hero-grid-bg absolute inset-0 rotate-180" />
      <div className="glow-orb left-1/2 top-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 bg-primary/20" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/15 text-brand-glow">
            <ShieldCheck className="size-8" />
          </div>
        </Reveal>
        <Reveal delay={140}>
          <h2 className="mt-8 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[2.9rem]">
            Sua empresa já tem um canal para denúncias.{" "}
            <span className="text-gradient">
              Ou está esperando um problema aparecer para criar um?
            </span>
          </h2>
        </Reveal>
        <Reveal delay={280}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Canal de denúncias. Anonimato. Gestão. Tudo em um só lugar.
          </p>
        </Reveal>
        <Reveal delay={420}>
          <div className="mt-10">
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTAButton className="animate-glow-pulse px-10 py-5 text-base">
                CRIAR MEU CANAL DE DENÚNCIAS
              </CTAButton>
              <DemoButton className="px-10 py-5 text-base" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <img src={logoWhite.url} alt="Anonify" className="h-6 w-auto" />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Anonify. Canal de denúncias anônimas para empresas.
        </p>
      </div>
    </footer>
  );
}

function LandingPage() {
  return (
    <CTAProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Hero />
          <Problem />
          <Platform />
          <Benefits />
          <SocialProof />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </CTAProvider>
  );
}
