import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Award,
  BadgeCheck,
  Car,
  CheckCircle2,
  Clock,
  FileCheck,
  Globe,
  HeartPulse,
  Home,
  Instagram,
  Landmark,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  ScrollText,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/hooks/use-reveal";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import {
  ADDRESS,
  EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  OAB,
  PHONE_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/contact";
import advogadaFoto from "@/assets/dra-lucivania.jpg";
import logoAsset from "@/assets/logo-lbf.png";
import balancaLoureiro from "@/assets/balanca-loureiro-v2.png";



const logoUrl = logoAsset;


const SITE_URL = "https://id-preview--7cad27c1-1573-420a-a5ac-8a732ef8b1ef.lovable.app";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LegalService", "Attorney"],
  "@id": `${SITE_URL}/#organization`,
  name: "LBF Advocacia & Consultoria Jurídica — Dra. Lucivânia Freitas",
  description:
    "Advogada em Pouso Alegre/MG. Direito Tributário, Imobiliário, Inventário, Regularização de Imóveis e Direito do Consumidor. Atendimento presencial e online.",
  url: SITE_URL,
  telephone: PHONE_DISPLAY,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua José Ribeiro Simões, nº 50, Pousada dos Campos",
    addressLocality: "Pouso Alegre",
    addressRegion: "MG",
    addressCountry: "BR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -22.23,
    longitude: -45.9364,
  },
  areaServed: [
    { "@type": "City", name: "Pouso Alegre" },
    { "@type": "State", name: "Minas Gerais" },
  ],
  founder: {
    "@type": "Person",
    name: "Dra. Lucivânia Freitas",
    jobTitle: "Advogada",
    identifier: OAB,
  },
  sameAs: [INSTAGRAM_URL, LINKEDIN_URL],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "18:00",
  },
  priceRange: "$$",
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Advogada em Pouso Alegre/MG | Dra. Lucivânia Freitas — Tributário e Imobiliário",
      },
      {
        name: "description",
        content:
          "Advogada em Pouso Alegre/MG: Direito Tributário, Imobiliário, Inventário, Regularização de Imóveis e Consumidor. Isenção de IPVA e IR. Atendimento presencial e online. Agende uma análise do seu caso.",
      },
      {
        name: "keywords",
        content:
          "advogado pouso alegre, advogada em pouso alegre, advogado tributário pouso alegre, advogado imobiliário pouso alegre, inventário pouso alegre, regularização de imóveis pouso alegre, isenção ipva advogado, advogada pouso alegre mg",
      },
      { name: "geo.region", content: "BR-MG" },
      { name: "geo.placename", content: "Pouso Alegre" },
      { name: "geo.position", content: "-22.23;-45.9364" },
      { name: "ICBM", content: "-22.23, -45.9364" },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content: "Advogada em Pouso Alegre/MG | LBF Advocacia & Consultoria Jurídica",
      },
      {
        property: "og:description",
        content:
          "Isenção de IPVA e Imposto de Renda, regularização de imóveis, inventário e defesa do consumidor em Pouso Alegre/MG. Fale com a Dra. Lucivânia Freitas.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessSchema),
      },
    ],
  }),
  component: LandingPage,
});

const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

const SERVICOS = [
  {
    icon: Landmark,
    title: "Direito Tributário",
    desc: "Planejamento tributário, revisão de tributos pagos indevidamente e defesa em autuações fiscais, com foco em reduzir a carga tributária dentro da legalidade.",
  },
  {
    icon: Home,
    title: "Direito Imobiliário",
    desc: "Assessoria em compra, venda e locação de imóveis, elaboração e revisão de contratos, e resolução de conflitos possessórios e contratuais.",
  },
  {
    icon: FileCheck,
    title: "Extrajudicial — Regularização de Imóveis",
    desc: "Regularização, usucapião extrajudicial e retificação de registro junto ao cartório, evitando a judicialização e agilizando a solução.",
  },
  {
    icon: ScrollText,
    title: "Inventário",
    desc: "Condução de inventários judiciais e extrajudiciais, partilha de bens e orientação sobre sucessão, com atenção a prazos e economia tributária.",
  },
  {
    icon: ShoppingBag,
    title: "Direito do Consumidor",
    desc: "Defesa em cobranças indevidas, negativação irregular e falhas na prestação de serviços, buscando reparação rápida e efetiva.",
  },
];

const TESES = [
  {
    icon: Car,
    title: "Isenção de IPVA — Autismo e PCD",
    desc: "Isenção de IPVA para pessoas com Transtorno do Espectro Autista (TEA) e demais deficiências, com pedido de restituição dos valores pagos indevidamente, retroativos à data do diagnóstico.",
  },
  {
    icon: HeartPulse,
    title: "Isenção de Imposto de Renda — Doença Grave",
    desc: "Isenção de Imposto de Renda para aposentados, pensionistas e militares reformados portadores de doença grave prevista em lei, com restituição dos valores retidos indevidamente.",
  },
];

const PILARES = [
  {
    icon: Scale,
    title: "Ética e Transparência",
    desc: "Clareza em cada etapa do processo, do primeiro contato à sentença.",
  },
  {
    icon: Zap,
    title: "Online e Especializado",
    desc: "Atendimento rápido e descomplicado onde você estiver.",
  },
  {
    icon: Award,
    title: "Experiência e Resultado",
    desc: "Soluções estratégicas com foco no sucesso da sua causa.",
  },
];

const DEPOIMENTOS = [
  {
    nome: "Mariana S.",
    texto:
      "Fui atendida com muita atenção do início ao fim. A Dra. Lucivania explicou cada detalhe e conseguimos todas as verbas que a empresa negava.",
  },
  {
    nome: "Carlos E.",
    texto:
      "Agilidade impressionante. Em poucos dias meu processo estava protocolado e sempre recebi retorno das minhas dúvidas pelo WhatsApp.",
  },
  {
    nome: "Juliana P.",
    texto:
      "Sofri assédio no trabalho e me senti acolhida. Um atendimento realmente humano, além de tecnicamente impecável. Ganhamos a causa.",
  },
  {
    nome: "Rodrigo M.",
    texto:
      "Reconhecimento de vínculo após anos de pejotização. Profissional séria, transparente nos honorários e no prazo de cada etapa.",
  },
];

function Stars({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-0.5 ${className}`} aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
      ))}
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "border-b border-border bg-deep/95 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4">
        <a href="#inicio" className="flex min-w-0 items-center gap-3">
          <img
            src={logoUrl}
            alt="LBF Advocacia &amp; Consultoria Jurídica"
            className="h-14 w-auto max-w-[70vw] object-contain sm:h-16"
          />
        </a>


        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button variant="gold" size="sm" asChild>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> Atendimento Imediato
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-deep-gradient pb-20 pt-32 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-primary/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="text-center sm:text-left">

          <span className="inline-flex items-center gap-2 rounded-full border border-primary/45 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M12 3v18" /><path d="M8 21h8" /><path d="M12 6h7" /><path d="M12 6H5" /><path d="M5 6l-3 6a3.5 3.5 0 0 0 6 0L5 6z" /><path d="M19 6l-3 6a3.5 3.5 0 0 0 6 0l-3-6z" /></svg> ADVOCACIA ESPECIALIZADA
          </span>

          <h1 className="mt-6 font-serif text-[2.05rem] leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
            <span className="mb-2 inline-block text-gold-gradient">Seu direito merece atenção e
segurança !</span>
            <span className="block text-[1.35rem] text-foreground sm:text-3xl lg:text-[2.4rem]">Meu compromisso é orientar você com transparência em cada etapa. </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Advocacia em Pouso Alegre/MG e região, com atendimento jurídico estratégico e focado em
            garantir a resolução rápida e eficaz do seu problema — presencialmente ou online.
          </p>

          <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
            {[
              { icon: Sparkles, label: "Atendimento Humanizado" },
              { icon: Globe, label: "Atendimento Online e  Presencial" },
              { icon: Target, label: "Foco em Resultados" },
            ].map((pill) => (
              <li
                key={pill.label}
                className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-xs text-muted-foreground"
              >
                <pill.icon className="h-3.5 w-3.5 shrink-0 text-primary" />
                {pill.label}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button
              variant="gold"
              size="xl"
              className="h-auto min-h-14 w-full max-w-full whitespace-normal px-4 py-3 text-center leading-snug sm:w-auto sm:px-10"
              asChild
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                 <MessageCircle /> Fale Agora com a Dra. Lucivania
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative mx-auto max-w-sm">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-sm border border-primary/40"
              style={{ transform: "translate(14px, 14px)" }}
            />
            <img
              src={advogadaFoto}
              alt="Dra. Lucivania Freitas, advogada trabalhista, em seu escritório"
              width={912}
              height={1104}
              className="relative w-full rounded-sm border border-primary/50 object-cover shadow-[var(--shadow-deep)]"
            />
            <p className="mt-4 text-center font-serif text-sm tracking-wide text-gold-gradient sm:text-base">
              {OAB}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Servicos() {
  return (
    <section id="servicos" className="border-y border-border py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl">
            <span className="text-gold-gradient">Como Podemos Ajudar Você?</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Se você está enfrentando problemas jurídicos, faça uma análise com uma advogada
            especialista e garanta seus direitos.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICOS.map((s, i) => (
            <Reveal key={s.title} delay={i * 90} className="h-full">
              <article className="group h-full rounded-sm border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--shadow-gold)]">
                <s.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-serif text-xl text-foreground">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <CheckCircle2 className="mt-6 h-5 w-5 text-primary opacity-60 transition-opacity group-hover:opacity-100" />
              </article>
            </Reveal>
          ))}
          <Reveal delay={SERVICOS.length * 90} className="h-full">
            <div className="flex h-full min-h-[260px] items-center justify-center rounded-sm bg-background p-7">
              <img
                src={balancaLoureiro}
                alt="Balança da Justiça dourada com ramo de louro"
                className="h-auto max-h-[320px] w-auto max-w-full object-contain drop-shadow-[0_0_18px_rgba(212,175,55,0.35)]"
              />
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 max-w-2xl">
          <h3 className="font-serif text-2xl sm:text-3xl">
            <span className="text-gold-gradient">Teses Específicas em Direito Tributário</span>
          </h3>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {TESES.map((t, i) => (
            <Reveal key={t.title} delay={i * 90} className="h-full">
              <article className="h-full rounded-sm border border-primary/30 bg-card/80 p-7">
                <t.icon className="h-7 w-7 text-primary" />
                <h4 className="mt-5 font-serif text-lg text-foreground">{t.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Button
            variant="goldOutline"
            size="lg"
            className="h-auto min-h-11 w-full max-w-full whitespace-normal px-4 py-3 text-center leading-snug sm:w-auto sm:px-8"
            asChild
          >
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Quero Solicitar uma Análise do Meu Caso
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Sobre() {
  return (
    <section id="sobre" className="relative overflow-visible bg-deep-gradient py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-3xl">
          <h2 className="font-serif text-3xl sm:text-4xl">
            <span className="text-gold-gradient">Experiência Jurídica Dedicada a Você</span>
          </h2>
          <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              A Dra. Lucivania Freitas atua com a defesa prioritária dos direitos de cada cliente,
              unindo técnica jurídica apurada e um atendimento verdadeiramente humanizado. Cada caso
              recebe análise individual, estratégia própria e acompanhamento próximo.
            </p>
            <p>
              O escritório mantém constante atualização diante da legislação vigente e da
              jurisprudência dos tribunais, com ética e transparência em todas as etapas — inclusive
              na definição de honorários e prazos.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-14">
          <div className="relative z-10 grid gap-6 md:grid-cols-3">
            {PILARES.map((p, i) => (
              <Reveal key={p.title} delay={i * 110} className="h-full">
                <div className="h-full rounded-sm border border-primary/25 bg-card/80 p-7">
                  <p.icon className="h-6 w-6 text-primary" />
                  <h3 className="mt-4 font-serif text-lg text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Depoimentos() {
  return (
    <section id="depoimentos" className="border-y border-border py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <Stars className="scale-125" />
            <span className="text-sm font-medium tracking-wide text-primary"> 5,0</span>
          </div>
          <p className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            <BadgeCheck className="h-4 w-4 text-primary" /> Avaliações no Google Reviews
          </p>
          <h2 className="mt-6 font-serif text-3xl sm:text-4xl">
            <span className="text-gold-gradient">Quem Confiou, Recomenda</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {DEPOIMENTOS.map((d, i) => (
            <Reveal key={d.nome} delay={i * 90} className="h-full">
              <figure className="h-full rounded-sm border border-border bg-card p-7">
                <Stars />
                <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  “{d.texto}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary/50 font-serif text-sm text-primary">
                    {d.nome.charAt(0)}
                  </span>
                  <span className="text-sm text-foreground">{d.nome}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaFinal() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <div className="rounded-sm border border-primary/60 bg-deep p-10 text-center shadow-[var(--shadow-deep)] sm:p-14">
            <h2 className="font-serif text-2xl leading-snug sm:text-3xl">
              Não deixe para depois.{" "}
              <span className="text-gold-gradient">
                Proteja seus direitos com uma especialista agora mesmo.
              </span>
            </h2>
            <div className="mt-8">
              <Button
                variant="gold"
                size="xl"
                className="h-auto min-h-14 w-full max-w-full whitespace-normal px-4 py-3 text-center leading-snug sm:w-auto sm:px-10"
                asChild
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Falar pelo WhatsApp com a Dra. Lucivania
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contato" className="border-t border-border bg-deep py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        <div>
          <img
            src={logoUrl}
            alt="LBF Advocacia &amp; Consultoria Jurídica"
            className="h-14 w-auto object-contain"
          />
          <p className="mt-4 text-sm text-muted-foreground">
            Dra. Lucivânia Barbosa de Freitas — {OAB}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">@lucivaniafreitas.adv</p>

          <div className="mt-5 flex gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-sm border border-primary/40 text-primary transition-colors hover:bg-primary/10"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-sm border border-primary/40 text-primary transition-colors hover:bg-primary/10"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-9 w-9 place-items-center rounded-sm border border-primary/40 text-primary transition-colors hover:bg-primary/10"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-base text-foreground">Contato</h3>
          <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <a href={`mailto:${EMAIL}`} className="hover:text-primary">
                {EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {PHONE_DISPLAY}
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {ADDRESS}
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Atendimentos de segunda a sexta
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-base text-foreground">Avisos Legais</h3>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Este site tem caráter meramente informativo, em conformidade com o Código de Ética e
            Disciplina da OAB e com o Provimento nº 205/2021. O conteúdo não constitui captação de
            clientela, mercantilização da profissão ou promessa de resultado. As informações aqui
            publicadas não substituem a consulta jurídica individualizada.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Política de Privacidade: os dados enviados por contato são utilizados exclusivamente
            para atendimento jurídico, conforme a LGPD (Lei nº 13.709/2018).
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-5">
        <p className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} LBF Advocacia &amp; Consultoria Jurídica. Todos os
            direitos reservados. Desenvolvido Ítalo Gustavo.
        </p>
      </div>
    </footer>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Servicos />
        <Sobre />
        <Depoimentos />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
