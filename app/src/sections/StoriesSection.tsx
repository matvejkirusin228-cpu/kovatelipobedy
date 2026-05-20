import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      if (featuredRef.current) {
        gsap.fromTo(
          featuredRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: featuredRef.current, start: 'top 80%', once: true },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="stories"
      ref={sectionRef}
      style={{ backgroundColor: '#2A2724', padding: 'clamp(64px, 10vw, 120px) 0' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1280px', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Header */}
        <div ref={headerRef}>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-normal text-[#E8DFD0] uppercase tracking-[0.06em] leading-tight">
            ЖИВЫЕ ИСТОРИИ
          </h2>
          <p className="font-body text-[16px] text-[#C9B896] mt-4 leading-relaxed">
            Воспоминания тех, кто ковал Победу в тылу
          </p>
        </div>

        {/* Featured Story - Kyutenen */}
        <div
          ref={featuredRef}
          className="mt-12 overflow-hidden rounded flex flex-col md:flex-row"
          style={{ backgroundColor: '#1A1816', border: '1px solid #3D3A36' }}
        >
          <div className="md:w-[40%] shrink-0">
            <img
              src="/images/bakery-worker.jpg"
              alt="Даниил Кютинен"
              className="w-full h-full object-cover min-h-[300px]"
              loading="lazy"
            />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h3 className="font-display text-[28px] font-medium text-[#E8DFD0]">
              ДАНИИЛ ИВАНОВИЧ КЮТИНЕН
            </h3>
            <p className="font-display text-[16px] font-light text-[#6B1010] mt-2">
              1883 — 3 февраля 1942
            </p>
            <p className="font-body text-[14px] text-[#C9B896] mt-2">
              Пекарь Левашовского хлебозавода, Ленинград
            </p>
            <p className="font-body text-[15px] text-[#C9B896] mt-5 leading-[1.8]">
              В цеху пекарни было морозно. Чтобы тесто поднялось, нужно тепло. Носили ветошь, доски, ветки и жгли костры прямо в цеху. Снимали с себя ватники и укутывали тесто. Печи должны были работать беспрерывно.
            </p>
            <p className="font-body text-[15px] text-[#C9B896] mt-3 leading-[1.8]">
              Норма хлеба в блокадном Ленинграде составляла 125 граммов на человека в день. Даниил Иванович ни разу не съел и крошки того хлеба, который сам же и выпекал. Он вообще часто забывал поесть — нужно было без устали работать.
            </p>
            <p className="font-body text-[15px] text-[#C9B896] mt-3 leading-[1.8]">
              3 февраля 1942 года Даниил Иванович Кютинен скончался прямо на рабочем месте. В свидетельстве о смерти было написано — дистрофия.
            </p>
            <blockquote
              className="font-display text-[22px] font-light text-[#E8DFD0] mt-6 pl-5 border-l-4"
              style={{ borderColor: '#6B1010' }}
            >
              «Совесть была дороже жизни»
            </blockquote>
            <p className="font-body text-[12px] text-[#3D3A36] mt-4">
              Источник: Книга Памяти блокады Ленинграда
            </p>
          </div>
        </div>

        {/* Story Cards Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {/* Card 1 - Aksenov */}
          <div className="p-8 rounded" style={{ backgroundColor: '#1A1816', border: '1px solid #3D3A36' }}>
            <h4 className="font-display text-[20px] font-medium text-[#E8DFD0]">
              ВАСЯ АКСЕНОВ
            </h4>
            <p className="font-body text-[13px] text-[#6B1010] mt-1">12 лет, токарь на заводе № 8</p>
            <p className="font-body text-[14px] text-[#C9B896] mt-4 leading-relaxed italic">
              "С утра школа, а после — завод. Станок тяжёлый, руки в мозолях, но я знал — это для фронта, для победы."
            </p>
            <span
              className="inline-block font-body text-[11px] font-medium px-3 py-1 rounded-full mt-4"
              style={{ backgroundColor: 'rgba(107, 16, 16, 0.2)', border: '1px solid #6B1010', color: '#6B1010' }}
            >
              За трудовую доблесть
            </span>
          </div>

          {/* Card 2 - Letter */}
          <div className="p-8 rounded relative overflow-hidden" style={{ backgroundColor: '#1A1816', border: '1px solid #3D3A36' }}>
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'url(/images/medal-closeup.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="relative z-10">
              <h4 className="font-display text-[20px] font-medium text-[#E8DFD0]">
                ПИСЬМО С ФРОНТА
              </h4>
              <p className="font-body text-[13px] text-[#6B1010] mt-1">1943 год</p>
              <div className="mt-4 p-4 rounded" style={{ backgroundColor: 'rgba(232, 223, 208, 0.05)' }}>
                <p className="font-body text-[14px] text-[#C9B896] leading-relaxed italic">
                  "Милая мамочка! Я жив-здоров. Не беспокойся обо мне. Напиши, как ты там, на заводе? Как твои смены? Я горжусь тобой. Твой труд — это тоже фронт. Скоро победим."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
