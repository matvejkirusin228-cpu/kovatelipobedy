import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: 'ГЛАВНАЯ', href: '#hero' },
  { label: 'ГЕРОИ', href: '#heroes' },
  { label: 'ФАКТЫ', href: '#facts' },
  { label: 'НАГРАДЫ', href: '#medals' },
  { label: 'ТЕХНИКА', href: '#tech' },
  { label: 'ПАМЯТЬ', href: '#memory' },
];

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top -100',
      onUpdate: (self) => {
        if (self.direction === 1 && self.scroll() > 100) {
          gsap.to(header, { backgroundColor: 'rgba(26, 24, 22, 0.9)', backdropFilter: 'blur(12px)', duration: 0.3 });
        } else if (self.scroll() <= 100) {
          gsap.to(header, { backgroundColor: 'rgba(26, 24, 22, 0.6)', backdropFilter: 'blur(8px)', duration: 0.3 });
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === document.body) t.kill();
      });
    };
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 right-0 z-[100] transition-colors duration-300"
        style={{
          height: '72px',
          backgroundColor: 'rgba(26, 24, 22, 0.6)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid rgba(61, 58, 54, 0.5)',
        }}
      >
        <div className="mx-auto flex items-center justify-between h-full" style={{ maxWidth: '1280px', padding: '0 48px' }}>
          {/* Logo */}
          <button onClick={() => scrollTo('#hero')} className="flex items-center gap-2 group">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8DFD0" strokeWidth="1.5" className="group-hover:stroke-[#C9B896] transition-colors">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
              <path d="M12 6v14M8 9l4-3 4 3" />
            </svg>
            <span className="font-display text-[#E8DFD0] text-[18px] font-medium tracking-[0.12em] hidden sm:block">
              КОВАТЕЛИ ПОБЕДЫ
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="font-display text-[14px] tracking-[0.1em] text-[#C9B896] hover:text-[#E8DFD0] transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA + Mobile menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollTo('#heroes')}
              className="hidden sm:block font-body text-[13px] font-medium tracking-[0.06em] uppercase px-5 py-2.5 bg-[#6B1010] text-[#E8DFD0] border border-[#8B2020] hover:bg-[#8B2020] transition-all duration-200 hover:-translate-y-0.5"
            >
              НАЙТИ ГЕРОЯ
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label="Menu"
            >
              <span className={`block w-5 h-0.5 bg-[#C9B896] transition-transform duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#C9B896] transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#C9B896] transition-transform duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[99] lg:hidden" style={{ backgroundColor: '#1A1816', paddingTop: '72px' }}>
          <nav className="flex flex-col items-center justify-center h-full gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="font-display text-[24px] tracking-[0.06em] text-[#C9B896] hover:text-[#E8DFD0] transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
