import { useState } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  CreditCard,
  FileText,
  HeartPulse,
  MessageCircle,
  Monitor,
  Smartphone,
  Target,
  Users,
} from 'lucide-react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

const productPages = {
  maeztro: {
    path: '/maeztro',
    name: 'MAEZTRO Gestão',
    status: 'Disponível',
    statusTone: 'active',
    audience: 'professores de música e estúdios',
    headline: 'Mais clareza para cuidar das aulas e da gestão.',
    description:
      'Organize alunos, horários, mensalidades e informações da rotina profissional em um só lugar.',
    showcase: 'Uma visão da rotina de ensino',
    desktopImage: 'MAEZTRO Gestão-desktop.png',
    mobileImage: 'MAEZTRO Gestão-mobile.png',
    features: [
      {
        title: 'Agenda de aulas e horários',
        description:
          'Consulte a programação do dia e da semana e mantenha reposições sob controle.',
        Icon: CalendarDays,
      },
      {
        title: 'Informações dos alunos',
        description:
          'Guarde contatos, instrumentos, repertório e observações pedagógicas.',
        Icon: Users,
      },
      {
        title: 'Mensalidades e movimentações',
        description:
          'Acompanhe pagamentos, recebimentos e despesas da atividade profissional.',
        Icon: CreditCard,
      },
      {
        title: 'Recibos e comprovantes',
        description:
          'Gere documentos em PDF para apoiar a organização dos pagamentos.',
        Icon: FileText,
      },
    ],
    statusDescription:
      'O MAEZTRO está disponível com teste gratuito de 14 dias, sem necessidade de cartão de crédito.',
    trialUrl: 'https://app-maeztro.gestfors.com.br/teste-gratuito',
    plans: [
      {
        name: 'Plano mensal',
        price: 'R$ 29,90',
        period: '/mês',
        description: 'Flexibilidade para começar sem compromisso anual.',
        href: 'https://pay.kiwify.com.br/LNHszQc',
        label: 'Assinar plano mensal',
      },
      {
        name: 'Plano anual',
        price: 'R$ 274,90',
        period: '/ano',
        description: 'Equivale a R$ 22,91 por mês.',
        href: 'https://pay.kiwify.com.br/h4t2yde',
        label: 'Escolher plano anual',
      },
    ],
    faq: [
      [
        'Como funciona o período de teste?',
        'Você recebe acesso ao ambiente do MAEZTRO por 14 dias, sem necessidade de cartão de crédito.',
      ],
      [
        'Posso usar o aplicativo pelo celular?',
        'Sim. O MAEZTRO pode ser acessado pelo computador ou pelo celular.',
      ],
      [
        'O sistema emite notas fiscais?',
        'O MAEZTRO emite recibos e comprovantes de pagamento para sua organização. No momento, não emite notas fiscais.',
      ],
    ],
  },
  agendaVitta: {
    path: '/agenda-vitta',
    name: 'Agenda Vitta',
    status: 'Não comercializado',
    statusTone: 'neutral',
    audience: 'sites odontológicos e consultórios',
    headline: 'Agendamentos pensados para acompanhar sites de consultórios.',
    description:
      'Uma aplicação de agendamento criada para compor os sites odontológicos desenvolvidos por Robson Svicero (Agência de Sites).',
    showcase: 'Uma prévia ilustrativa da Agenda Vitta',
    mockup: true,
    features: [
      {
        title: 'Agendamento de atendimentos',
        description:
          'Uma experiência de agenda voltada a clínicas e profissionais de saúde.',
        Icon: CalendarDays,
      },
      {
        title: 'Complemento para sites odontológicos',
        description:
          'Criada para integrar os projetos de sites da Agência de Sites de Robson Svicero.',
        Icon: Monitor,
      },
    ],
    statusDescription:
      'A Agenda Vitta não é comercializada como produto independente. As telas desta página são mockups ilustrativos; screenshots reais serão adicionados depois.',
  },
  ankor: {
    path: '/ankor-gestao',
    name: 'ANKOR Gestão',
    status: 'Em testes',
    statusTone: 'testing',
    audience: 'microempreendedores individuais',
    headline: 'Clientes, contas e documentos comerciais em ordem.',
    description:
      'Uma ferramenta de gestão para MEIs organizarem clientes, movimentações financeiras, propostas e contratos.',
    showcase: 'Conheça as telas do ANKOR Gestão',
    desktopImage: 'AnkorGestão - desktop.png',
    mobileImage: 'AnkorGestão - mobile.png',
    features: [
      {
        title: 'Cadastro de clientes',
        description:
          'Mantenha dados de pessoas e empresas organizados para reutilizar na rotina.',
        Icon: Users,
      },
      {
        title: 'Contas a pagar e receber',
        description:
          'Acompanhe movimentações e o histórico financeiro do negócio.',
        Icon: CreditCard,
      },
      {
        title: 'Propostas e contratos',
        description:
          'Prepare documentos editáveis, acompanhe o status e exporte em PDF.',
        Icon: FileText,
      },
    ],
    statusDescription:
      'O ANKOR Gestão está em testes. Esta página apresenta o produto sem direcionar para um ambiente de acesso não informado.',
  },
  checklead: {
    path: '/checklead',
    name: 'CheckLead',
    status: 'Em testes',
    statusTone: 'testing',
    audience: 'autônomos e MEIs',
    headline: 'Enxergue quais oportunidades precisam de acompanhamento.',
    description:
      'Uma ferramenta de gestão e recuperação de leads que ajuda a organizar contatos, interações e próximos passos.',
    showcase: 'Conheça as telas do CheckLead',
    desktopImage: 'CheckLeads - Desktop.png',
    mobileImage: 'CheckLeads - mobile.png',
    features: [
      {
        title: 'Oportunidades em acompanhamento',
        description:
          'Organize informações como contato, serviço, origem e valor estimado do lead.',
        Icon: Target,
      },
      {
        title: 'Histórico de interações',
        description:
          'Registre contatos, orçamentos, anotações e mudanças no andamento da oportunidade.',
        Icon: MessageCircle,
      },
      {
        title: 'Próximas ações mais visíveis',
        description:
          'Identifique leads que precisam de retorno e mantenha os follow-ups organizados.',
        Icon: Activity,
      },
    ],
    statusDescription:
      'O CheckLead está em testes. A página apresenta o produto sem oferecer um link de acesso não informado.',
  },
  zelo: {
    path: '/zelo',
    name: 'Zelo',
    status: 'Em desenvolvimento',
    statusTone: 'development',
    audience: 'filhos e cuidadores',
    headline: 'Mais organização para acompanhar os cuidados de quem você ama.',
    description:
      'Ajuda filhos e cuidadores a administrar consultas e exames de pessoas idosas e acompanhar informações importantes da rotina de saúde.',
    showcase: 'Conheça as telas do Zelo',
    desktopImage: 'Zelo - desktop.png',
    mobileImage: 'Zelo - mobile.png',
    features: [
      {
        title: 'Pessoas e informações de cuidado',
        description:
          'Organize os dados dos familiares acompanhados pela conta.',
        Icon: HeartPulse,
      },
      {
        title: 'Consultas e exames',
        description:
          'Registre compromissos de saúde e acompanhe seus estados.',
        Icon: CalendarDays,
      },
      {
        title: 'Anexos e lembretes',
        description:
          'Mantenha arquivos relacionados aos cuidados e configure lembretes no app.',
        Icon: ClipboardList,
      },
    ],
    statusDescription:
      'O Zelo está em desenvolvimento, com novas funcionalidades em implantação.',
  },
}

const statusStyles = {
  active: 'border-[#116b5b] bg-[#0b2b2d] text-[#27d8a3]',
  testing: 'border-[#5722a1] bg-[#211044] text-[#d2bbff]',
  development: 'border-[#5722a1] bg-[#211044] text-[#d2bbff]',
  neutral: 'border-white/[0.12] bg-white/[0.05] text-[#b8c2d5]',
}

function ProductStatus({ status, tone }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.08em] ${statusStyles[tone]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${tone === 'active' ? 'bg-[#27d8a3]' : tone === 'neutral' ? 'bg-[#94a3b8]' : 'bg-[#a13cff]'}`} />
      {status}
    </span>
  )
}

function AgendaVittaMockup({ variant }) {
  const isMobile = variant === 'mobile'

  if (isMobile) {
    return (
      <div className="min-h-[365px] bg-[#f7f9fc] p-4 text-[#24324a]">
        <div className="flex items-center justify-between border-b border-[#e4e9f1] pb-3">
          <span className="text-sm font-bold">Agenda Vitta</span>
          <span className="h-7 w-7 rounded-full bg-[#e7efff]" />
        </div>
        <div className="mt-5">
          <div className="h-3 w-24 rounded bg-[#cbd6e8]" />
          <div className="mt-2 h-5 w-40 rounded bg-[#243d6a]/10" />
        </div>
        <div className="mt-6 space-y-3">
          {['Horário', 'Atendimento', 'Horário'].map((label, index) => (
            <div key={`${label}-${index}`} className="rounded-xl border border-[#e4e9f1] bg-white p-3">
              <span className="text-[10px] font-medium text-[#74839b]">{label}</span>
              <div className="mt-2 h-3 w-3/4 rounded bg-[#dbe3ef]" />
              <div className="mt-2 h-2 w-1/2 rounded bg-[#edf1f7]" />
            </div>
          ))}
        </div>
        <div className="mt-5 h-10 rounded-lg bg-[#2456a6]" />
      </div>
    )
  }

  return (
    <div className="min-h-[340px] bg-[#f7f9fc] text-[#24324a]">
      <div className="flex h-11 items-center gap-2 border-b border-[#e4e9f1] bg-white px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e47c75]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e7bd66]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#68b987]" />
        <span className="ml-3 text-[10px] font-medium text-[#75829a]">Agenda Vitta · Mockup ilustrativo</span>
      </div>
      <div className="grid min-h-[296px] grid-cols-[150px_1fr]">
        <aside className="border-r border-[#e4e9f1] bg-white p-4">
          <div className="h-5 w-24 rounded bg-[#dce5f2]" />
          <div className="mt-7 space-y-4">
            {['Agenda', 'Atendimentos', 'Configurações'].map((item, index) => (
              <div key={item} className={`h-3 rounded ${index === 0 ? 'w-20 bg-[#8da9d1]' : 'w-24 bg-[#edf1f7]'}`} />
            ))}
          </div>
        </aside>
        <div className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="h-3 w-20 rounded bg-[#cbd6e8]" />
              <div className="mt-2 h-5 w-44 rounded bg-[#243d6a]/10" />
            </div>
            <div className="h-8 w-28 rounded-lg bg-[#2456a6]" />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {['Agenda', 'Horários', 'Atendimentos'].map((label) => (
              <div key={label} className="rounded-lg border border-[#e4e9f1] bg-white p-3">
                <span className="text-[9px] text-[#75829a]">{label}</span>
                <div className="mt-3 h-3 w-full rounded bg-[#dbe3ef]" />
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex items-center gap-4 rounded-lg border border-[#e4e9f1] bg-white px-3 py-3">
                <div className="h-3 w-12 rounded bg-[#dbe3ef]" />
                <div className="h-3 flex-1 rounded bg-[#edf1f7]" />
                <div className="h-3 w-16 rounded bg-[#dbe3ef]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ScreenshotFigure({ product, variant }) {
  const isMobile = variant === 'mobile'
  const image = isMobile ? product.mobileImage : product.desktopImage
  const caption = isMobile ? 'Visualização mobile' : 'Visualização desktop'
  const Icon = isMobile ? Smartphone : Monitor

  return (
    <figure className={isMobile ? 'mx-auto w-full max-w-[220px]' : 'min-w-0'}>
      <figcaption className="mb-3 flex items-center gap-2 text-xs font-medium text-[#aeb9ce]">
        <Icon className="h-4 w-4 text-[#7f91b2]" />
        {caption}
      </figcaption>
      <div className={`overflow-hidden border border-white/[0.12] bg-[#080d1b] shadow-[0_20px_44px_rgba(0,0,0,0.28)] ${isMobile ? 'rounded-[1.7rem] p-1.5' : 'rounded-xl'}`}>
        {product.mockup ? (
          <AgendaVittaMockup variant={variant} />
        ) : (
          <img
            src={`/assets/${encodeURIComponent(image)}`}
            alt={`${product.name} — ${caption.toLowerCase()}`}
            className={`block h-auto w-full ${isMobile ? 'rounded-[1.25rem]' : ''}`}
            loading="lazy"
          />
        )}
      </div>
    </figure>
  )
}

function ProductScreens({ product }) {
  return (
    <section id="telas" className="scroll-mt-24 bg-[#0b0e18] px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="screens-title">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-9 max-w-[620px]">
          <h2 id="screens-title" className="text-2xl font-bold tracking-[-0.03em] text-[#eef1fb] sm:text-3xl">
            {product.showcase}
          </h2>
          {product.mockup && (
            <p className="mt-3 text-sm leading-relaxed text-[#aeb9ce]">
              Estas composições são provisórias e serão substituídas pelos screenshots reais.
            </p>
          )}
        </div>
        <div className="grid items-end gap-8 xl:grid-cols-[minmax(0,1fr)_220px]">
          <ScreenshotFigure product={product} variant="desktop" />
          <ScreenshotFigure product={product} variant="mobile" />
        </div>
      </div>
    </section>
  )
}

function ProductFeatures({ product }) {
  return (
    <section id="recursos" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="features-title">
      <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="max-w-[460px]">
          <h2 id="features-title" className="text-3xl font-bold leading-tight tracking-[-0.035em] text-[#eef1fb] sm:text-4xl">
            Recursos para {product.audience}.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#aeb9ce]">
            {product.description}
          </p>
        </div>
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {product.features.map(({ title, description, Icon }) => (
            <article key={title} className="flex gap-4 py-5 sm:gap-5 sm:py-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#263653] bg-[#111a2c] text-[#7aa9ff]">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#eef1fb]">{title}</h3>
                <p className="mt-2 max-w-[620px] text-sm leading-relaxed text-[#aeb9ce]">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductPlans({ product }) {
  if (!product.plans) return null

  return (
    <section id="planos" className="bg-[#0b0e18] px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="plans-title">
      <div className="mx-auto max-w-[900px]">
        <h2 id="plans-title" className="text-3xl font-bold tracking-[-0.03em] text-[#eef1fb]">
          Planos do MAEZTRO
        </h2>
        <p className="mt-3 text-sm text-[#aeb9ce]">Teste gratuito por 14 dias. Sem necessidade de cartão de crédito.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {product.plans.map((plan) => (
            <article key={plan.name} className="rounded-xl border border-white/[0.1] bg-[#101426] p-6">
              <h3 className="text-sm font-semibold text-[#b6c9ff]">{plan.name}</h3>
              <p className="mt-4 text-3xl font-bold text-white">
                {plan.price}<span className="ml-1 text-sm font-medium text-[#aeb9ce]">{plan.period}</span>
              </p>
              <p className="mt-3 text-sm text-[#aeb9ce]">{plan.description}</p>
              <a
                href={plan.href}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#304b79] bg-[#151d30] px-4 text-sm font-semibold text-[#e8eeff] transition-colors hover:border-[#3d7dff] hover:bg-[#1a2741] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d7dff]"
              >
                {plan.label}<ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductFaq({ items }) {
  const [openQuestion, setOpenQuestion] = useState(null)

  if (!items) return null

  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="faq-title">
      <div className="mx-auto max-w-[820px]">
        <h2 id="faq-title" className="text-3xl font-bold tracking-[-0.03em] text-[#eef1fb]">Perguntas frequentes</h2>
        <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {items.map(([question, answer], index) => (
            <div key={question}>
              <button
                type="button"
                className="flex min-h-14 w-full items-center justify-between gap-5 py-4 text-left text-sm font-semibold text-[#e2e8f7] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d7dff]"
                onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                aria-expanded={openQuestion === index}
              >
                {question}
                <ChevronDown className={`h-4 w-4 shrink-0 text-[#9db4df] transition-transform ${openQuestion === index ? 'rotate-180' : ''}`} />
              </button>
              {openQuestion === index && (
                <p className="max-w-[720px] pb-5 pr-8 text-sm leading-relaxed text-[#aeb9ce]">{answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ProductDetailPage({ productKey }) {
  const product = productPages[productKey]

  return (
    <div className="min-h-screen bg-[#070a14] font-sans text-[#eef1fb] selection:bg-[#2f6bff]/30 selection:text-white">
      <Header />
      <main>
        <section className="relative overflow-hidden px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
          <div className="pointer-events-none absolute right-[-140px] top-[-200px] h-[540px] w-[540px] rounded-full bg-[#2f6bff]/10 blur-[130px]" />
          <div className="relative mx-auto max-w-[1000px]">
            <a href="/#section3" className="inline-flex items-center gap-2 text-sm text-[#aeb9ce] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d7dff]">
              <ArrowLeft className="h-4 w-4" />Voltar aos produtos
            </a>
            <div className="mt-10 max-w-[760px]">
              <ProductStatus status={product.status} tone={product.statusTone} />
              <p className="mt-5 text-sm font-medium text-[#b6c9ff]">{product.audience}</p>
              <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-[#f2f4ff] sm:text-6xl">
                {product.name}
              </h1>
              <h2 className="mt-5 max-w-[680px] text-xl font-semibold leading-snug text-[#d8e1f4] sm:text-2xl">
                {product.headline}
              </h2>
              <p className="mt-5 max-w-[660px] text-base leading-relaxed text-[#aeb9ce]">
                {product.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#telas" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#329dff] to-[#6734f5] px-5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(47,107,255,0.28)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5c4ff]">
                  Ver telas do produto<ArrowRight className="h-4 w-4" />
                </a>
                {product.trialUrl && (
                  <a href={product.trialUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-[#101426] px-5 text-sm font-semibold text-[#e4e9f7] transition-colors hover:border-[#3d7dff]/60 hover:bg-[#141d32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d7dff]">
                    Teste gratuito por 14 dias<ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <ProductScreens product={product} />
        <ProductFeatures product={product} />
        <ProductPlans product={product} />
        <ProductFaq items={product.faq} />

        <section className="border-y border-white/[0.08] bg-[#0b0e18] px-5 py-12 sm:px-8 sm:py-14" aria-label="Status do produto">
          <div className="mx-auto flex max-w-[1000px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[700px]">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-lg font-semibold text-[#eef1fb]">Fase do produto</h2>
                <ProductStatus status={product.status} tone={product.statusTone} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#aeb9ce]">{product.statusDescription}</p>
            </div>
            <a href="/#section3" className="inline-flex min-h-10 shrink-0 items-center gap-2 text-sm font-semibold text-[#b6c9ff] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d7dff]">
              Explorar outros produtos<ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
