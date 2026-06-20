import Image from 'next/image'
import {
  Briefcase,
  Headphones,
  Mail,
  Megaphone,
  Code2,
  MessageCircle,
  ArrowUpRight,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { LinkCard } from '@/components/link-card'
import { InstagramIcon, LinkedinIcon } from '@/components/brand-icons'

const roles = [
  { label: 'Logística', icon: Briefcase },
  { label: 'Suporte', icon: Headphones },
  { label: 'Marketing', icon: Megaphone },
  { label: 'Dev', icon: Code2 },
]

const links = [
  {
    href: 'https://wa.me/5549999532613',
    label: 'WhatsApp',
    description: 'Fale comigo diretamente',
    icon: MessageCircle,
  },
  {
    href: 'https://www.linkedin.com/in/davi-hernanes-costa-da-silva-54b161260',
    label: 'LinkedIn',
    description: 'Minha trajetória profissional',
    icon: LinkedinIcon,
  },
  {
    href: 'https://www.instagram.com/davi_hernanes7/',
    label: 'Instagram',
    description: 'Acompanhe o dia a dia',
    icon: InstagramIcon,
  },
  {
    href: 'mailto:davihernanes1@gmail.com',
    label: 'Gmail',
    description: 'davihernanes1@gmail.com',
    icon: Mail,
  },
]

export default function Page() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center overflow-hidden px-4 py-10 sm:py-16">
      {/* Brilhos decorativos de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="w-full max-w-md">
        {/* Cartão de cabeçalho */}
        <header className="relative overflow-hidden rounded-3xl border border-border bg-card/70 p-6 backdrop-blur-sm sm:p-8">
          {/* Faixa superior */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-primary/25 to-transparent"
          />

          <div className="relative flex flex-col items-center text-center">
            <div className="relative">
              <div
                className="absolute -inset-1.5 rounded-full bg-primary/40 blur-md"
                aria-hidden="true"
              />
              <Image
                src="/profile.png"
                alt="Foto de Davi Hernanes Costa da Silva"
                width={160}
                height={160}
                priority
                className="relative size-32 rounded-full border-2 border-primary/70 object-cover shadow-xl sm:size-36"
              />
              <span className="absolute bottom-1 right-1 flex items-center gap-1 rounded-full border border-primary/40 bg-card px-2 py-0.5 text-[10px] font-medium text-primary shadow">
                <span className="size-1.5 rounded-full bg-primary" />
                Disponível
              </span>
            </div>

            <h1 className="mt-6 text-balance text-2xl font-semibold leading-tight sm:text-3xl">
              Davi Hernanes
              <br />
              Costa da Silva
            </h1>

            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="size-3.5 text-primary" aria-hidden="true" />
              Brasil
            </p>

            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
              Profissional multidisciplinar atuando em logística, suporte,
              marketing e desenvolvimento.
            </p>

            {/* Tags de função */}
            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {roles.map((role) => (
                <li
                  key={role.label}
                  className="flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium text-card-foreground"
                >
                  <role.icon
                    className="size-3.5 text-primary"
                    aria-hidden="true"
                  />
                  {role.label}
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Projeto em destaque */}
        <section className="mt-6" aria-labelledby="projeto-titulo">
          <h2
            id="projeto-titulo"
            className="mb-3 flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Projeto em destaque
          </h2>
          <a
            href="https://lydramarketing.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-2xl border border-primary/40 bg-primary/10 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/15"
          >
            <div
              aria-hidden="true"
              className="absolute -right-6 -top-6 size-24 rounded-full bg-primary/20 blur-2xl transition-opacity group-hover:opacity-80"
            />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-base font-semibold text-card-foreground">
                  Meu Portfólio de Projetos
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Veja meus trabalhos, cases e resultados
                </p>
              </div>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:rotate-12">
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </span>
            </div>
          </a>
        </section>

        {/* Contatos */}
        <section className="mt-7" aria-labelledby="contatos-titulo">
          <h2
            id="contatos-titulo"
            className="mb-3 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            Contato e redes
          </h2>
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <LinkCard key={link.label} {...link} />
            ))}
          </div>
        </section>

        <footer className="mt-12 text-center text-xs text-muted-foreground">
          {'\u00A9'} {new Date().getFullYear()} Davi Hernanes Costa da Silva.
          Todos os direitos reservados.
        </footer>
      </div>
    </main>
  )
}
