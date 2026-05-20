import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ACTIONS = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6B1010" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: 'РАССКАЗАТЬ ИСТОРИЮ',
    description: 'Добавьте воспоминания о своём родственнике — труженике тыла. Каждая история важна.',
    button: 'ДОБАВИТЬ',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6B1010" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: 'СТАТЬ ВОЛОНТЁРОМ',
    description: 'Присоединяйтесь к проектам по оцифровке архивов и сохранению исторической памяти.',
    button: 'УЗНАТЬ',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6B1010" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
    title: 'ПОДЕЛИТЬСЯ',
    description: 'Расскажите о проекте в социальных сетях, чтобы больше людей узнали о подвиге тружеников тыла.',
    button: 'ПОДЕЛИТЬСЯ',
  },
];

export default function ActionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: headerRef.current, start: 'top 85%', once: true },
          }
        );
      }

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="action"
      ref={sectionRef}
      style={{
        background: 'linear-gradient(180deg, #1A1816 0%, #3D0A0A 100%)',
        padding: 'clamp(64px, 10vw, 120px) 0',
      }}
    >
      <div className="mx-auto text-center" style={{ maxWidth: '1280px', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Header */}
        <div ref={headerRef}>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-normal text-[#E8DFD0] uppercase tracking-[0.06em] leading-tight">
            ЧТО Я МОГУ СДЕЛАТЬ?
          </h2>
          <p className="font-body text-[16px] text-[#C9B896] mt-4">
            Сохраним память вместе
          </p>
        </div>

        {/* Action Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {ACTIONS.map((action) => (
            <div
              key={action.title}
              className="p-10 rounded text-center transition-all duration-300 hover:-translate-y-1 group"
              style={{
                backgroundColor: 'rgba(26, 24, 22, 0.6)',
                backdropFilter: 'blur(8px)',
                border: '1px solid #6B1010',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#8B2020';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(107, 16, 16, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#6B1010';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="flex justify-center">{action.icon}</div>
              <h3 className="font-display text-[20px] font-medium text-[#E8DFD0] mt-5">
                {action.title}
              </h3>
              <p className="font-body text-[14px] text-[#C9B896] mt-3 leading-relaxed">
                {action.description}
              </p>
              <button
                className="mt-6 font-body text-[14px] font-medium tracking-[0.06em] uppercase px-8 py-3 bg-transparent text-[#C9B896] border border-[#3D3A36] hover:border-[#C9B896] hover:text-[#E8DFD0] transition-all duration-200"
              >
                {action.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
