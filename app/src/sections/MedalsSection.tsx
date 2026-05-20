import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ADDITIONAL_MEDALS = [
  { name: 'За трудовое отличие', year: '1938', image: '/images/medal-closeup.jpg' },
  { name: 'За оборону Ленинграда', year: '1942', image: '/images/medal-trud.jpg' },
  { name: 'За доблестный труд', year: '1945', image: '/images/medal-partisan.jpg' },
  { name: 'За победу над Германией', year: '1945', image: '/images/medal-closeup.jpg' },
];

export default function MedalsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);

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

      if (card1Ref.current) {
        gsap.fromTo(
          card1Ref.current,
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: card1Ref.current, start: 'top 80%', once: true },
          }
        );
      }

      if (card2Ref.current) {
        gsap.fromTo(
          card2Ref.current,
          { x: 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: card2Ref.current, start: 'top 80%', once: true },
          }
        );
      }

      if (thumbnailsRef.current) {
        gsap.fromTo(
          thumbnailsRef.current.children,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: thumbnailsRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="medals"
      ref={sectionRef}
      style={{ backgroundColor: '#1A1816', padding: 'clamp(64px, 10vw, 120px) 0' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1280px', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Header */}
        <div ref={headerRef}>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-normal text-[#E8DFD0] uppercase tracking-[0.06em] leading-tight">
            МЕДАЛИ И НАГРАДЫ
          </h2>
          <p className="font-body text-[16px] text-[#C9B896] mt-4 leading-relaxed">
            Награды за трудовой подвиг в годы Великой Отечественной войны
          </p>
        </div>

        {/* Medal Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {/* Card 1 - Za trudovuyu doblest */}
          <div
            ref={card1Ref}
            className="flex flex-col md:flex-row overflow-hidden rounded"
            style={{ backgroundColor: '#2A2724', border: '1px solid #3D3A36' }}
          >
            <div className="md:w-[300px] shrink-0">
              <img
                src="/images/medal-trud.jpg"
                alt='Медаль "За трудовую доблесть"'
                className="w-full aspect-square object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-center">
              <h3 className="font-display text-[22px] font-medium text-[#E8DFD0]">
                «За трудовую доблесть»
              </h3>
              <span
                className="inline-block self-start font-body text-[11px] font-medium px-3 py-1 rounded-full mt-3"
                style={{ backgroundColor: 'rgba(107, 16, 16, 0.2)', border: '1px solid #6B1010', color: '#6B1010' }}
              >
                УЧРЕЖДЕНА 27 ДЕКАБРЯ 1938
              </span>
              <p className="font-body text-[14px] text-[#C9B896] mt-4 leading-relaxed">
                Медалью награждаются рабочие, колхозники, специалисты народного хозяйства, работники науки, культуры, народного образования, здравоохранения и другие граждане СССР — за самоотверженный труд, перевыполнение норм выработки, плановых заданий и социалистических обязательств.
              </p>
              <p className="font-display text-[18px] text-[#6B1010] mt-4">
                Около 50 000 награждений в годы войны
              </p>
              <blockquote
                className="font-display text-[16px] text-[#C9B896] italic mt-4 pl-4 border-l-[3px]"
                style={{ borderColor: '#6B1010' }}
              >
                «За трудовую доблесть» — одна из первых медалей, учреждённых в СССР.
              </blockquote>
            </div>
          </div>

          {/* Card 2 - Partizanu */}
          <div
            ref={card2Ref}
            className="flex flex-col md:flex-row overflow-hidden rounded"
            style={{ backgroundColor: '#2A2724', border: '1px solid #3D3A36' }}
          >
            <div className="md:w-[300px] shrink-0">
              <img
                src="/images/medal-partisan.jpg"
                alt='Медаль "Партизану Отечественной войны"'
                className="w-full aspect-square object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-center">
              <h3 className="font-display text-[22px] font-medium text-[#E8DFD0]">
                «Партизану Отечественной войны»
              </h3>
              <span
                className="inline-block self-start font-body text-[11px] font-medium px-3 py-1 rounded-full mt-3"
                style={{ backgroundColor: 'rgba(107, 16, 16, 0.2)', border: '1px solid #6B1010', color: '#6B1010' }}
              >
                УЧРЕЖДЕНА 2 ФЕВРАЛЯ 1943
              </span>
              <p className="font-body text-[14px] text-[#C9B896] mt-4 leading-relaxed">
                Медалью награждаются партизаны и подпольщики, проявившие личную доблесть и мужество в борьбе с немецко-фашистскими захватчиками в тылу врага. I и II степени.
              </p>
              <p className="font-display text-[18px] text-[#6B1010] mt-4">
                Награждены сотни тысяч партизан
              </p>
              <blockquote
                className="font-display text-[16px] text-[#C9B896] italic mt-4 pl-4 border-l-[3px]"
                style={{ borderColor: '#6B1010' }}
              >
                Символ героизма советского народа в тылу врага.
              </blockquote>
            </div>
          </div>
        </div>

        {/* Additional Medals Row */}
        <div ref={thumbnailsRef} className="flex gap-4 mt-10 overflow-x-auto scrollbar-hide pb-2">
          {ADDITIONAL_MEDALS.map((medal) => (
            <div
              key={medal.name}
              className="flex-shrink-0 flex flex-col items-center group cursor-pointer"
              style={{ width: '150px' }}
            >
              <div
                className="w-[150px] aspect-square rounded overflow-hidden transition-all duration-200 group-hover:scale-105"
                style={{ backgroundColor: '#2A2724', border: '1px solid #3D3A36' }}
              >
                <img
                  src={medal.image}
                  alt={medal.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <span className="font-body text-[12px] text-[#C9B896] text-center mt-2 leading-tight">
                {medal.name}
              </span>
              <span className="font-body text-[11px] text-[#3D3A36]">{medal.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
