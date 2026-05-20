import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TECH_DATA = [
  { name: 'Т-34', creators: 'М. Кошкин', purpose: 'Средний танк, «главный боевой танк ВОВ»', period: '1940–1944' },
  { name: 'Катюша БМ-13', creators: 'Ланге, Флёров и др.', purpose: 'Реактивная артиллерийская установка', period: '1941–1945' },
  { name: 'ИС-2', creators: 'Ж. Котин, Н. Духов', purpose: 'Тяжёлый танк «Иосиф Сталин»', period: '1943–1945' },
  { name: 'КВ-1', creators: 'Ж. Котин', purpose: 'Тяжёлый танк «Климент Ворошилов»', period: '1939–1943' },
  { name: 'СУ-152', creators: 'Н. Духов', purpose: 'Самоходная артиллерийская установка', period: '1943–1945' },
  { name: 'ППШ-41', creators: 'Г. Шпагин', purpose: 'Пистолет-пулемёт', period: '1941–1945' },
];

const TECH_CARDS = [
  {
    name: 'Т-34',
    image: '/images/tank-t34.jpg',
    description: 'Самый массовый танк ВОВ. Производился на заводах за Уралом, эвакуированных в 1941 году.',
  },
  {
    name: 'Катюша БМ-13',
    image: '/images/katyusha.jpg',
    description: 'Реактивная установка, произведённая тружениками тыла в круглосуточном режиме.',
  },
  {
    name: 'Тяжёлая техника',
    image: '/images/tank-is2.jpg',
    description: 'Производилась на Челябинском тракторном заводе и других эвакуированных предприятиях.',
  },
];

export default function TechSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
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

      if (tableRef.current) {
        gsap.fromTo(
          tableRef.current.querySelectorAll('tr'),
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: tableRef.current, start: 'top 80%', once: true },
          }
        );
      }

      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 30, opacity: 0 },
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
      id="tech"
      ref={sectionRef}
      style={{ backgroundColor: '#F5F0E8', padding: 'clamp(64px, 10vw, 120px) 0' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1280px', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Header */}
        <div ref={headerRef}>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-normal uppercase tracking-[0.06em] leading-tight" style={{ color: '#3D0A0A' }}>
            ТЕХНИКА ПОБЕДЫ
          </h2>
          <p className="font-body text-[16px] mt-4 leading-relaxed" style={{ color: '#2A2724' }}>
            Оружие, созданное тружениками тыла для фронта
          </p>
        </div>

        {/* Tech Table */}
        <div ref={tableRef} className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr style={{ backgroundColor: '#3D0A0A' }}>
                <th className="font-display text-[14px] font-normal uppercase tracking-[0.06em] text-left px-6 py-4 text-[#E8DFD0]">
                  ОБРАЗЕЦ
                </th>
                <th className="font-display text-[14px] font-normal uppercase tracking-[0.06em] text-left px-6 py-4 text-[#E8DFD0]">
                  СОЗДАТЕЛИ
                </th>
                <th className="font-display text-[14px] font-normal uppercase tracking-[0.06em] text-left px-6 py-4 text-[#E8DFD0]">
                  ПРЕДНАЗНАЧЕНИЕ
                </th>
                <th className="font-display text-[14px] font-normal uppercase tracking-[0.06em] text-left px-6 py-4 text-[#E8DFD0]">
                  ПЕРИОД
                </th>
              </tr>
            </thead>
            <tbody>
              {TECH_DATA.map((item, i) => (
                <tr
                  key={item.name}
                  className="transition-colors duration-150 cursor-default"
                  style={{
                    backgroundColor: i % 2 === 0 ? '#E8DFD0' : '#F5F0E8',
                    borderBottom: '1px solid #C9B896',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(201, 184, 150, 0.3)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = i % 2 === 0 ? '#E8DFD0' : '#F5F0E8')}
                >
                  <td className="font-display text-[14px] font-medium px-6 py-4" style={{ color: '#3D0A0A' }}>
                    {item.name}
                  </td>
                  <td className="font-body text-[14px] px-6 py-4" style={{ color: '#2A2724' }}>
                    {item.creators}
                  </td>
                  <td className="font-body text-[14px] px-6 py-4" style={{ color: '#2A2724' }}>
                    {item.purpose}
                  </td>
                  <td className="font-body text-[14px] px-6 py-4" style={{ color: '#6B1010' }}>
                    {item.period}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tech Image Cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {TECH_CARDS.map((card) => (
            <div
              key={card.name}
              className="overflow-hidden rounded"
              style={{ backgroundColor: '#E8DFD0', border: '1px solid #C9B896' }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h4 className="font-display text-[20px] font-medium" style={{ color: '#3D0A0A' }}>
                  {card.name}
                </h4>
                <p className="font-body text-[13px] mt-2 leading-relaxed" style={{ color: '#2A2724' }}>
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
