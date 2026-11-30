import { ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'

const navigation = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Produtos', href: '/produtos', submenu: true },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Contato', href: '/#contato' },
]

const products = [
  { label: 'MAEZTRO Gestão', href: '/maeztro' },
  { label: 'Agenda Vitta', href: '/agenda-vitta' },
  { label: 'ANKOR Gestão', href: '/ankor-gestao' },
  { label: 'CheckLead', href: '/checklead' },
  { label: 'Zelo', href: '/zelo' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productsSubmenuOpen, setProductsSubmenuOpen] = useState(false)

  function closeMobileMenu() {
    setMobileMenuOpen(false)
    setProductsSubmenuOpen(false)
  }

  return (
    <header className="relative z-50 h-20 border-b border-white/[0.06] bg-[#070a14]">
      <div className="flex h-full items-center justify-between px-8">
        <a
          href="/"
          className="flex w-[220px] items-center justify-center"
          aria-label="GestFors - início"
        >
          <img
            src="/assets/logo_horizontal.png"
            alt="GestFors"
            className="h-auto w-[210px]"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navigation.map((item) => item.submenu ? (
            <div key={item.href} className="group relative">
              <a
                href={item.href}
                className="inline-flex items-center gap-1 text-sm font-normal text-[#9aa5ba] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d7dff]"
                aria-haspopup="true"
              >
                {item.label}<ChevronDown className="h-3.5 w-3.5" />
              </a>
              <div className="invisible absolute left-1/2 top-full z-[60] w-64 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="rounded-xl border border-white/[0.12] bg-[#10152a] p-2 shadow-[0_24px_64px_-12px_rgba(2,4,10,0.85)]">
                  <p className="px-3 py-2 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#7f91b2]">PROJETOS</p>
                  {products.map((product) => (
                    <a
                      key={product.href}
                      href={product.href}
                      className="block rounded-lg px-3 py-2 text-sm text-[#c3cce0] transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3d7dff]"
                    >
                      {product.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-normal text-[#9aa5ba] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="/produtos"
          className="hidden h-10 items-center rounded-xl bg-gradient-to-r from-[#329dff] to-[#6734f5] px-5 text-sm font-semibold text-white shadow-[0_4px_18px_rgba(47,107,255,0.2)] transition-all hover:brightness-110 hover:shadow-[0_6px_24px_rgba(47,107,255,0.32)] md:flex"
        >
          Conheça nossos produtos
        </a>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg border border-white/[0.1] p-2 text-[#9aa5ba] transition-colors hover:text-white md:hidden"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className="border-b border-white/[0.08] bg-[#10152a] px-8 py-4 md:hidden" aria-label="Navegação mobile">
          <div className="flex flex-col gap-4">
            {navigation.map((item) => item.submenu ? (
              <div key={item.href}>
                <div className="flex items-center justify-between">
                  <a
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="text-sm text-[#9aa5ba] hover:text-white"
                  >
                    {item.label}
                  </a>
                  <button
                    type="button"
                    onClick={() => setProductsSubmenuOpen(!productsSubmenuOpen)}
                    className="rounded-md p-1 text-[#9aa5ba] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3d7dff]"
                    aria-label={productsSubmenuOpen ? 'Recolher projetos' : 'Expandir projetos'}
                    aria-expanded={productsSubmenuOpen}
                    aria-controls="mobile-products-menu"
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform ${productsSubmenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                {productsSubmenuOpen && (
                  <div id="mobile-products-menu" className="mt-2 ml-3 border-l border-white/[0.1] pl-3">
                    {products.map((product) => (
                      <a
                        key={product.href}
                        href={product.href}
                        onClick={closeMobileMenu}
                        className="block py-2 text-sm text-[#aeb9ce] transition-colors hover:text-white"
                      >
                        {product.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="text-sm text-[#9aa5ba] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/produtos"
              onClick={closeMobileMenu}
              className="flex h-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#329dff] to-[#6734f5] text-sm font-semibold text-white"
            >
              Conheça nossos produtos
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
