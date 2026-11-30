import { ArrowRight, Check } from 'lucide-react'

const secondaryProducts = [
  {
    number: '#02',
    status: 'NÃO COMERCIALIZADO',
    title: 'Agenda Vitta',
    href: '/agenda-vitta',
    subtitle: 'Agendamento para clínicas e profissionais.',
    description: 'Aplicação criada para complementar sites odontológicos desenvolvidos por Robson Svicero (Agência de Sites). Não é comercializada como produto independente.',
    highlights: ['Agenda de atendimentos', 'Painel para clínicas'],
  },
  {
    number: '#03',
    status: 'EM TESTES',
    title: 'ANKOR Gestão',
    href: '/ankor-gestao',
    subtitle: 'Gestão prática para MEIs.',
    description: 'Organize clientes, contas a pagar e receber, propostas comerciais e contratos em um só lugar.',
    highlights: ['Clientes e financeiro', 'Propostas e contratos em PDF'],
  },
  {
    number: '#04',
    status: 'EM TESTES',
    title: 'CheckLead',
    href: '/checklead',
    subtitle: 'Gestão e recuperação de leads.',
    description: 'Ajuda autônomos e MEIs a acompanhar oportunidades, identificar contatos sem retorno e organizar os próximos passos.',
    highlights: ['Acompanhamento de leads', 'Alertas de follow-up'],
  },
  {
    number: '#05',
    status: 'EM DESENVOLVIMENTO',
    title: 'Zelo',
    href: '/zelo',
    subtitle: 'Cuidados de saúde organizados em família.',
    description: 'Ajuda filhos e cuidadores a administrar consultas e exames de pessoas idosas. O app está recebendo novas funcionalidades.',
    highlights: ['Organização de consultas', 'Acompanhamento de exames'],
  },
]

function ProductStatus({ children, active = false }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[8px] font-semibold tracking-[0.08em] ${active ? 'border-[#116b5b] bg-[#0a2b2c] text-[#27d8a3]' : 'border-[#3c275e] bg-[#1d123b] text-[#c0a8ff]'}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-[#27d8a3]' : 'bg-[#a13cff]'}`} />
      {children}
    </span>
  )
}

function DashboardMockup() {
  return (
    <div className="rounded-lg border border-[#1c2742] bg-[#080d1b] p-3 shadow-[0_14px_35px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2 text-[7px] text-[#7c89a3]">
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#e34d63]" /><span className="h-1.5 w-1.5 rounded-full bg-[#d4a12c]" /><span className="h-1.5 w-1.5 rounded-full bg-[#27d8a3]" /> MAEZTRO Gestão</span>
        <span className="rounded bg-[#063c36] px-1.5 py-0.5 text-[#27d8a3]">Produto disponível</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {['Alunos', 'Aulas', 'Agenda', 'Interessados'].map((area) => (
          <div key={area} className="rounded bg-[#11182c] p-2 text-[8px] font-medium text-[#dce3f6]">{area}</div>
        ))}
      </div>
    </div>
  )
}

function ProductHighlights({ items }) {
  return (
    <ul className="mt-5 space-y-2 rounded-lg bg-[#080d1b] p-3 text-[10px] text-[#c0cbe0]">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#27d8a3]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Section3({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2'

  return (
    <section id="section3" className="relative overflow-hidden bg-[#070a14] px-8 pb-24 pt-16" aria-labelledby="section3-title">
      <div className="pointer-events-none absolute right-[-180px] top-[170px] h-[420px] w-[380px] rounded-full bg-[#285cff]/20 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-[-170px] left-[-100px] h-[330px] w-[400px] rounded-full bg-[#742dff]/25 blur-[100px]" />

      <div className="relative mx-auto max-w-[1216px]">
        <div className="max-w-[560px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#283556] bg-[#0d1426] px-3 py-1.5 text-[9px] font-semibold tracking-[0.1em] text-[#a5b3d9]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3d7dff] shadow-[0_0_7px_#3d7dff]" />
            PORTFÓLIO DE MICRO-SAAS
          </div>
          <Heading id="section3-title" className="mt-5 max-w-[430px] text-[2.4rem] font-bold leading-[1.06] tracking-[-0.04em] text-[#eef1ff] sm:text-[2.8rem]">
            Produtos que resolvem
            <br />
            <span className="text-gradient-kinetic">problemas reais.</span>
          </Heading>
          <p className="mt-5 max-w-[570px] text-[0.95rem] leading-[1.55] text-[#9aa8c1]">
            Cada produto nasce para atender uma necessidade específica, com tecnologia, experiência de uso e modelo de negócio pensados desde o início.
          </p>
        </div>

        <article className="mt-11 grid overflow-hidden rounded-xl border border-[#242d4b] bg-[#101426] lg:grid-cols-[1fr_1fr]">
          <div className="flex min-h-[275px] flex-col p-6 sm:p-8">
            <div className="flex items-center gap-3"><ProductStatus active>DISPONÍVEL</ProductStatus><span className="font-mono text-[8px] text-[#8793ad]">PRODUTO #01 • FLAGSHIP</span></div>
            <h3 className="mt-5 text-2xl font-bold text-[#edf0ff]">MAEZTRO Gestão</h3>
            <p className="mt-1 text-xs font-medium text-[#b7c4e8]">Gestão para professores e escolas de música.</p>
            <p className="mt-3 max-w-[420px] text-xs leading-[1.6] text-[#95a2bc]">Organize alunos, aulas, horários e contatos interessados em um só lugar, com ferramentas pensadas para a rotina de quem ensina música.</p>
            <div className="mt-auto flex items-center gap-3 pt-5"><a href="/maeztro" className="inline-flex h-9 items-center gap-2 rounded-lg bg-gradient-to-r from-[#329dff] to-[#6734f5] px-4 text-[10px] font-semibold text-white shadow-[0_4px_14px_rgba(47,107,255,0.35)]"><span>Conhecer MAEZTRO</span><ArrowRight className="h-3 w-3" /></a><span className="text-[8px] font-mono text-[#8490a8]"><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-[#27d8a3]" />Disponível</span></div>
          </div>
          <div className="flex items-center p-6 sm:p-8"><DashboardMockup /></div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {secondaryProducts.map((product) => (
            <article key={product.number} className="flex min-h-[245px] flex-col rounded-xl border border-[#242d4b] bg-[#101426] p-5">
              <div className="flex items-center justify-between"><ProductStatus>{product.status}</ProductStatus><span className="font-mono text-[8px] text-[#8490a8]">{product.number}</span></div>
              <h3 className="mt-5 text-base font-semibold text-[#edf0ff]">{product.title}</h3>
              <p className="mt-1 text-xs font-medium text-[#b7c4e8]">{product.subtitle}</p>
              <p className="mt-2 text-xs leading-[1.6] text-[#95a2bc]">{product.description}</p>
              <div className="mt-auto"><ProductHighlights items={product.highlights} /></div>
              <a href={product.href} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#b6c9ff] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d7dff]">
                Conhecer {product.title}<ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
