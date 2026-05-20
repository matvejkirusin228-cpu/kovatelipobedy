import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PHOTOS = [
  { src: '/images/hero-workers.jpg', alt: 'Работницы у станков', aspect: '4/3' },
  { src: '/images/child-worker.jpg', alt: 'Юный рабочий', aspect: '3/4' },
  { src: '/images/factory-floor.jpg', alt: 'Заводской цех', aspect: '16/9' },
  { src: '/images/evacuation-train.jpg', alt: 'Эвакуация поездом', aspect: '16/9' },
  { src: '/images/woman-lathe.jpg', alt: 'Женщина у станка', aspect: '3/4' },
  { src: '/images/bakery-worker.jpg', alt: 'Пекарь', aspect: '3/4' },
  { src: '/images/medal-closeup.jpg', alt: 'Медали', aspect: '4/3' },
  { src: '/images/katyusha.jpg', alt: 'Техника', aspect: '16/9' },
];

const CITIES = [
  { name: 'Москва', x: 15, y: 45 },
  { name: 'Ленинград', x: 18, y: 25 },
  { name: 'Киев', x: 8, y: 55 },
  { name: 'Минск', x: 12, y: 38 },
  { name: 'Свердловск', x: 55, y: 45 },
  { name: 'Челябинск', x: 58, y: 50 },
  { name: 'Пермь', x: 62, y: 38 },
  { name: 'Новосибирск', x: 75, y: 55 },
  { name: 'Казань', x: 45, y: 42 },
];

const ROUTES = [
  { from: { x: 15, y: 45 }, to: { x: 55, y: 45 } },
  { from: { x: 18, y: 25 }, to: { x: 62, y: 38 } },
  { from: { x: 8, y: 55 }, to: { x: 75, y: 55 } },
  { from: { x: 12, y: 38 }, to: { x: 45, y: 42 } },
  { from: { x: 15, y: 45 }, to: { x: 58, y: 50 } },
  { from: { x: 18, y: 25 }, to: { x: 45, y: 42 } },
];

export default function MemorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const inscriptionRef = useRef<HTMLDivElement>(null);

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

      if (mapRef.current) {
        gsap.fromTo(
          mapRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: mapRef.current, start: 'top 80%', once: true },
          }
        );
      }

      if (bookRef.current) {
        gsap.fromTo(
          bookRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: bookRef.current, start: 'top 85%', once: true },
          }
        );
      }

      if (galleryRef.current) {
        gsap.fromTo(
          galleryRef.current.children,
          { scale: 0.95, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: galleryRef.current, start: 'top 80%', once: true },
          }
        );
      }

      if (inscriptionRef.current) {
        gsap.fromTo(
          inscriptionRef.current.children,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: inscriptionRef.current, start: 'top 90%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="memory"
      ref={sectionRef}
      style={{ backgroundColor: '#1A1816', padding: 'clamp(64px, 10vw, 120px) 0' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1280px', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Header */}
        <div ref={headerRef}>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-normal text-[#E8DFD0] uppercase tracking-[0.06em] leading-tight">
            ПАМЯТЬ
          </h2>
          <p className="font-body text-[16px] text-[#C9B896] mt-4 leading-relaxed">
            Мы помним каждого, кто ковал Победу в тылу
          </p>
        </div>

        {/* Memorial Map */}
        <div
          ref={mapRef}
          className="mt-12 rounded relative overflow-hidden"
          style={{
            backgroundColor: '#2A2724',
            border: '1px solid #3D3A36',
            height: 'clamp(300px, 40vw, 500px)',
          }}
        >
          {/* Simple SVG Map */}
          <svg viewBox="0 0 100 80" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* USSR outline - simplified */}
            <path
              d="M5,5 L95,5 L95,75 L5,75 Z"
              fill="none"
              stroke="#3D3A36"
              strokeWidth="0.3"
              opacity="0.5"
            />
            {/* Ural mountains line */}
            <line x1="50" y1="5" x2="50" y2="75" stroke="#3D3A36" strokeWidth="0.2" strokeDasharray="2,2" opacity="0.3" />

            {/* Routes */}
            {ROUTES.map((route, i) => (
              <line
                key={i}
                x1={route.from.x}
                y1={route.from.y}
                x2={route.to.x}
                y2={route.to.y}
                stroke="#6B1010"
                strokeWidth="0.4"
                strokeDasharray="3,2"
                opacity="0.5"
              />
            ))}

            {/* Cities */}
            {CITIES.map((city) => (
              <g key={city.name}>
                <circle cx={city.x} cy={city.y} r="1.2" fill="#C9B896" opacity="0.8" />
                <text
                  x={city.x}
                  y={city.y + 3}
                  fill="#C9B896"
                  fontSize="2.5"
                  fontFamily="Inter, sans-serif"
                  textAnchor="middle"
                >
                  {city.name}
                </text>
              </g>
            ))}
          </svg>

          {/* Overlay Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="font-display text-[20px] text-[#C9B896] tracking-[0.08em]">
              ИНТЕРАКТИВНАЯ КАРТА ЭВАКУАЦИИ
            </p>
            <p className="font-body text-[13px] text-[#3D3A36] mt-2">
              В разработке — интерактивная карта с историями эвакуированных предприятий
            </p>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 right-4">
            <p className="font-body text-[11px] text-[#3D3A36]">
              Маршруты эвакуации заводов, 1941–1942
            </p>
          </div>
        </div>

        {/* Virtual Book of Memory */}
        <div ref={bookRef} className="mt-12 text-center">
          <h3 className="font-display text-[28px] text-[#E8DFD0]">
            ВИРТУАЛЬНАЯ КНИГА ПАМЯТИ
          </h3>
          <p className="font-body text-[15px] text-[#C9B896] max-w-[600px] mx-auto mt-3 leading-relaxed">
            Добавьте историю своего родственника — труженика тыла. Каждая история важна для сохранения памяти.
          </p>
          <button
            className="mt-6 font-body text-[14px] font-medium tracking-[0.06em] uppercase px-8 py-3.5 bg-[#6B1010] text-[#E8DFD0] border border-[#8B2020] hover:bg-[#8B2020] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(107,16,16,0.3)]"
          >
            ДОБАВИТЬ ИСТОРИЮ
          </button>
        </div>

        {/* Photo Gallery */}
        <div className="mt-12">
          <h3 className="font-display text-[24px] text-[#E8DFD0]">
            ФОТОГАЛЕРЕЯ
          </h3>
          <div ref={galleryRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {PHOTOS.map((photo, i) => (
              <div
                key={i}
                className="overflow-hidden rounded cursor-pointer transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
                style={{ aspectRatio: photo.aspect }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Memorial Inscription */}
        <div ref={inscriptionRef} className="mt-16 text-center">
          <p className="font-display text-[clamp(24px,3vw,32px)] font-light text-[#C9B896] tracking-[0.06em]">
            Никто не забыт. Ничто не забыто.
          </p>
          <p className="font-body text-[14px] text-[#3D3A36] mt-3">
            Спасибо ветеранам и труженикам тыла за Победу!
          </p>
        </div>
      </div>
    </section>
  );
}
