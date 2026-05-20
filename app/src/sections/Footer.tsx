import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SOURCES = [
  { name: 'podvig.ria.ru', url: 'https://podvig.ria.ru/' },
  { name: 'russiainphoto.ru', url: 'https://m.russiainphoto.ru/' },
  { name: 'permgaspi.ru', url: 'https://bank.permgaspi.ru/' },
  { name: 'slava-sibiryakam.ru', url: 'https://slava-sibiryakam.ru/' },
];

const TEAM = 'Кирюшин Матвей · Ершова Алиса · Плотников Кирилл · Гулиев Юсиф · Дынников Александр · Сибирев Тамерлан · Фофанов Григорий';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current.querySelectorAll('.footer-animate'),
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: footerRef.current, start: 'top 90%', once: true },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      style={{
        backgroundColor: '#1A1816',
        borderTop: '3px solid #6B1010',
        padding: '80px 0 40px',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: '1280px', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Row 1 - Credits */}
        <div className="footer-animate text-center mb-12">
          <p className="font-body text-[14px] text-[#C9B896]">
            Проект создан группой учащихся:
          </p>
          <p className="font-display text-[16px] text-[#E8DFD0] tracking-[0.04em] mt-3 leading-relaxed">
            {TEAM}
          </p>
        </div>

        {/* Row 2 - Sources */}
        <div className="footer-animate grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <h4 className="font-display text-[16px] text-[#E8DFD0] mb-4">Источники:</h4>
            <ul className="space-y-2">
              {SOURCES.map((source) => (
                <li key={source.name}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[13px] text-[#C9B896] hover:text-[#E8DFD0] transition-colors duration-200"
                  >
                    {source.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-[16px] text-[#E8DFD0] mb-4">Памятные ресурсы:</h4>
            <ul className="space-y-2">
              <li>
                <span className="font-body text-[13px] text-[#C9B896]">
                  Международный проект «Память народа»
                </span>
              </li>
              <li>
                <span className="font-body text-[13px] text-[#C9B896]">
                  «Подвиг народа» — архив наградных документов
                </span>
              </li>
              <li>
                <span className="font-body text-[13px] text-[#C9B896]">
                  Центральный архив Министерства обороны
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-animate border-t border-[#3D3A36] pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-[12px] text-[#3D3A36]">
              © 2025 Кователи Победы — Герои трудового фронта
            </p>
            <p className="font-display text-[14px] font-light text-[#3D3A36] tracking-[0.04em]">
              Священная война. Тыл — фронту.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
