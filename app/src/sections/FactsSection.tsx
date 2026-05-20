import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  {
    numberStart: 0,
    numberEnd: 1000000,
    prefix: '',
    suffix: '',
    displayRange: '632 000 – 1 000 000',
    label: 'ПОГИБШИХ В БЛОКАДЕ ЛЕНИНГРАДА',
    description: '872 дня осады. Голод, холод, бомбёжки. Каждый день — борьба за выживание.',
  },
  {
    numberStart: 0,
    numberEnd: 1500,
    prefix: '',
    suffix: '+',
    displayRange: '1 500+',
    label: 'ЭВАКУИРОВАННЫХ ПРЕДПРИЯТИЙ',
    description: 'Сотни заводов разобраны, погружены в вагоны и восстановлены за Уралом за считанные месяцы.',
  },
  {
    numberStart: 0,
    numberEnd: 8000,
    prefix: '',
    suffix: '',
    displayRange: '8 000',
    label: 'ДЕТЕЙ НА ОДНОМ ЗАВОДЕ В ПЕРМИ',
    description: 'Женщины и подростки заменили ушедших на фронт мужчин. 29-часовые смены стали нормой.',
  },
  {
    numberStart: 0,
    numberEnd: 29,
    prefix: '',
    suffix: '',
    displayRange: '29',
    label: 'ЧАСОВ ПРОДОЛЖИТЕЛЬНОСТЬ СМЕНЫ',
    description: 'Рабочие дни без сна и отдыха. Когда фронт просит — завод не останавливается.',
  },
];

const TIMELINE = [
  { year: '1941', event: 'Начало войны · Эвакуация' },
  { year: '1942', event: 'Блокада · Трудовой фронт' },
  { year: '1943', event: 'Перелом · Медали тыла' },
  { year: '1944', event: 'Освобождение' },
  { year: '1945', event: 'Победа' },
];

export default function FactsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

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

      if (statsRef.current) {
        const blocks = statsRef.current.children;
        gsap.fromTo(
          blocks,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: { trigger: statsRef.current, start: 'top 80%', once: true },
          }
        );

        // Counter animation
        numberRefs.current.forEach((el, i) => {
          if (!el) return;
          const stat = STATS[i];
          const obj = { val: stat.numberStart };
          gsap.to(obj, {
            val: stat.numberEnd,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            onUpdate: () => {
              if (stat.numberEnd >= 1000) {
                el.textContent = stat.displayRange;
              } else {
                el.textContent = `${stat.prefix}${Math.round(obj.val)}${stat.suffix}`;
              }
            },
          });
        });
      }

      if (timelineRef.current) {
        gsap.fromTo(
          timelineRef.current,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: timelineRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="facts"
      ref={sectionRef}
      style={{ backgroundColor: '#F5F0E8', padding: 'clamp(64px, 10vw, 120px) 0' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1280px', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Header */}
        <div ref={headerRef}>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-normal uppercase tracking-[0.06em] leading-tight" style={{ color: '#3D0A0A' }}>
            ФАКТЫ И ЦИФРЫ
          </h2>
          <p className="font-body text-[16px] max-w-[500px] mt-4 leading-relaxed" style={{ color: '#2A2724' }}>
            Цифры, за которыми стоят миллионы человеческих судеб
          </p>
        </div>

        {/* Stats Grid */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="p-10 md:p-12 rounded"
              style={{
                backgroundColor: '#E8DFD0',
                border: '1px solid #C9B896',
              }}
            >
              <span
                ref={(el) => { numberRefs.current[i] = el; }}
                className="font-display text-[clamp(40px,5vw,64px)] font-medium tracking-[0.04em]"
                style={{ color: '#6B1010' }}
              >
                0
              </span>
              <h3 className="font-display text-[20px] font-normal uppercase tracking-[0.04em] mt-3" style={{ color: '#3D0A0A' }}>
                {stat.label}
              </h3>
              <p className="font-body text-[14px] mt-2 leading-relaxed" style={{ color: '#2A2724' }}>
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="mt-16">
          <div className="relative">
            {/* Track */}
            <div className="absolute top-[9px] left-0 right-0 h-1" style={{ backgroundColor: '#C9B896' }} />
            <div
              className="absolute top-[9px] left-0 right-0 h-1"
              style={{ backgroundColor: '#6B1010', width: '100%' }}
            />

            {/* Markers */}
            <div className="relative flex justify-between">
              {TIMELINE.map((item) => (
                <div key={item.year} className="flex flex-col items-center" style={{ width: '20%' }}>
                  <div className="w-0.5 h-5" style={{ backgroundColor: '#3D0A0A' }} />
                  <span className="font-display text-[14px] font-normal mt-2" style={{ color: '#3D0A0A' }}>
                    {item.year}
                  </span>
                  <span className="font-body text-[12px] text-center mt-1 leading-snug" style={{ color: '#2A2724' }}>
                    {item.event}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
