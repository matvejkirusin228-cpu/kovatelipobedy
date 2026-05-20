import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const INFO_CARDS = [
  { number: '2 000 000+', label: 'награждённых медалями тыла' },
  { number: '8 000', label: 'детей на одном заводе в Перми' },
  { number: '1 500+', label: 'эвакуированных предприятий' },
  { number: '872 дня', label: 'блокада Ленинграда' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Title words animation
    if (titleRef.current) {
      const words = titleRef.current.querySelectorAll('.word');
      tl.fromTo(
        words,
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 0.7, stagger: 0.1, ease: 'cubic-bezier(0.625, 0.05, 0, 1)' }
      );
    }

    // Subtitle
    tl.fromTo(
      subtitleRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    );

    // CTA buttons
    tl.fromTo(
      ctaRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
      '-=0.3'
    );

    // Info cards
    if (cardsRef.current) {
      const cards = cardsRef.current.children;
      tl.fromTo(
        cards,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out' },
        '-=0.2'
      );
    }

    // Scroll indicator
    tl.fromTo(
      scrollIndicatorRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.2'
    );
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-end overflow-hidden"
      style={{ paddingBottom: '8vh' }}
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-workers.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-banner.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(26,24,22,0.5) 0%, rgba(26,24,22,0.3) 40%, rgba(26,24,22,0.88) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full" style={{ maxWidth: '1280px', padding: '0 48px' }}>
        {/* Overline */}
        <p className="font-display text-[14px] tracking-[0.15em] text-[#C9B896] uppercase mb-6">
          ГЕРОИ ТРУДОВОГО ФРОНТА · 1941–1945
        </p>

        {/* Title */}
        <h1
          ref={titleRef}
          className="font-display text-[#E8DFD0] uppercase tracking-[0.06em] leading-[1.05] max-w-[800px]"
          style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 500 }}
        >
          <span className="overflow-hidden inline-block">
            <span className="word inline-block">ОНИ</span>{' '}
            <span className="word inline-block">РАБОТАЛИ</span>{' '}
            <span className="word inline-block">ЗА</span>{' '}
            <span className="word inline-block">ФРОНТ</span>
          </span>
          <br />
          <span className="overflow-hidden inline-block">
            <span className="word inline-block">И</span>{' '}
            <span className="word inline-block">ЗА</span>{' '}
            <span className="word inline-block">ПОБЕДУ</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-body text-[#C9B896] max-w-[600px] leading-relaxed mt-6 opacity-0"
          style={{ fontSize: 'clamp(16px, 2vw, 20px)' }}
        >
          8 тысяч детей на одном заводе. 29-часовые смены. Медали «За трудовую доблесть» в 14 лет. Они ковали Победу в тылу.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-wrap gap-4 mt-10 opacity-0">
          <button
            onClick={() => scrollTo('#stories')}
            className="font-body text-[14px] font-medium tracking-[0.06em] uppercase px-8 py-3.5 bg-[#6B1010] text-[#E8DFD0] border border-[#8B2020] hover:bg-[#8B2020] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(107,16,16,0.3)]"
          >
            УЗНАТЬ ИСТОРИИ
          </button>
          <button
            onClick={() => scrollTo('#heroes')}
            className="font-body text-[14px] font-medium tracking-[0.06em] uppercase px-8 py-3.5 bg-transparent text-[#C9B896] border border-[#3D3A36] hover:border-[#C9B896] hover:text-[#E8DFD0] transition-all duration-200"
          >
            НАЙТИ СВОЕГО ГЕРОЯ
          </button>
        </div>

        {/* Info Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12"
        >
          {INFO_CARDS.map((card) => (
            <div
              key={card.number}
              className="p-5 opacity-0"
              style={{
                backgroundColor: 'rgba(26, 24, 22, 0.75)',
                backdropFilter: 'blur(8px)',
                border: '1px solid #3D3A36',
                borderRadius: '4px',
              }}
            >
              <div className="font-display text-[32px] font-medium text-[#6B1010] tracking-[0.04em]">
                {card.number}
              </div>
              <div className="font-body text-[13px] text-[#C9B896] mt-1 leading-snug">
                {card.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
      >
        <div className="relative w-px h-10 bg-[#C9B896] opacity-50">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C9B896] animate-bounce" />
        </div>
        <span className="font-display text-[11px] tracking-[0.1em] text-[#C9B896] opacity-40">
          ЛИСТАЙТЕ ВНИЗ
        </span>
      </div>
    </section>
  );
}
