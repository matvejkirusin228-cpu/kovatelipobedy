import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Hero {
  name: string;
  meta: string;
  description: string;
  medal: string;
  image: string;
}

const HEROES: Hero[] = [
  {
    name: 'ВАСЯ АКСЕНОВ',
    meta: '12 лет · Завод № 8 · Пермь',
    description: 'С утра школа, а после — завод. Станок тяжёлый, руки в мозолях, но я знал — это для фронта, для победы. Работал токарем после уроков.',
    medal: 'За трудовую доблесть',
    image: '/images/child-worker.jpg',
  },
  {
    name: 'ДАНИИЛ КЮТИНЕН',
    meta: '59 лет · Пекарь · Ленинград',
    description: 'Пекарь Левашовского хлебозавода. Умер от дистрофии 3 февраля 1942 года на рабочем месте, не съев ни грамма выпекаемого хлеба.',
    medal: 'Книга Памяти блокады',
    image: '/images/bakery-worker.jpg',
  },
  {
    name: 'МАРИЯ К.',
    meta: '16 лет · Авиазавод · Пермь',
    description: 'Сборщица приборов на авиазаводе. Работала по 12 часов в сутки. Награждена медалью "За трудовую доблесть" в 1943 году.',
    medal: 'За трудовую доблесть',
    image: '/images/woman-lathe.jpg',
  },
  {
    name: 'ИВАН ПЕТРОВИЧ С.',
    meta: '67 лет · Сторож · Завод за Уралом',
    description: 'Сторож эвакуированного завода. Охранял оборудование во время перебазирования за Урал, работал без выходных.',
    medal: 'За трудовую доблесть',
    image: '/images/factory-floor.jpg',
  },
  {
    name: 'НИНА ВАСИЛЬЕВА',
    meta: '15 лет · Моторостроительный завод',
    description: 'Оператор станка на моторостроительном заводе. "Мы заменили отцов и братьев. Станки не ждут — фронт просит снаряды."',
    medal: 'За трудовую доблесть',
    image: '/images/woman-lathe.jpg',
  },
  {
    name: 'АЛЕКСЕЙ МИХАЙЛОВ',
    meta: '13 лет · Слесарь · Оборонный завод',
    description: 'Подросток-слесарь. Собирал взрыватели к минам. Работал в ночную смену после школьных занятий.',
    medal: 'За трудовую доблесть',
    image: '/images/child-worker.jpg',
  },
];

const FILTERS = ['Все', 'Дети', 'Женщины', 'Старики', 'Инженеры', 'Рабочие'];

export default function HeroesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');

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

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredHeroes = HEROES.filter((hero) => {
    const matchesFilter =
      activeFilter === 'Все' ||
      (activeFilter === 'Дети' && hero.meta.includes('лет') && parseInt(hero.meta) < 16) ||
      (activeFilter === 'Женщины' && hero.name.includes('НИНА') || hero.name.includes('МАРИЯ')) ||
      (activeFilter === 'Старики' && hero.meta.includes('67')) ||
      (activeFilter === 'Рабочие');
    const matchesSearch =
      searchQuery === '' ||
      hero.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hero.meta.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section
      id="heroes"
      ref={sectionRef}
      style={{ backgroundColor: '#1A1816', padding: 'clamp(64px, 10vw, 120px) 0' }}
    >
      <div className="mx-auto" style={{ maxWidth: '1280px', padding: '0 clamp(20px, 4vw, 48px)' }}>
        {/* Header */}
        <div ref={headerRef}>
          <h2 className="font-display text-[clamp(28px,4vw,48px)] font-normal text-[#E8DFD0] uppercase tracking-[0.06em] leading-tight">
            ГЕРОИ ТЫЛА
          </h2>
          <p className="font-body text-[16px] text-[#C9B896] max-w-[600px] mt-4 leading-relaxed">
            Женщины, дети и старики, заменившие ушедших на фронт мужчин. Их труд был вторым фронтом.
          </p>

          {/* Search */}
          <div className="relative mt-10">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#3D3A36"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Поиск по имени, городу или предприятию..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-4 font-body text-[16px] rounded transition-colors duration-200 focus:outline-none"
              style={{
                backgroundColor: '#2A2724',
                border: '1px solid #3D3A36',
                color: '#C9B896',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#6B1010')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#3D3A36')}
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2 mt-4 flex-wrap">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className="font-body text-[12px] font-medium tracking-[0.06em] uppercase px-4 py-2 rounded transition-all duration-200"
                style={
                  activeFilter === filter
                    ? { backgroundColor: '#6B1010', color: '#E8DFD0', border: '1px solid #6B1010' }
                    : { backgroundColor: 'rgba(42, 39, 36, 0.5)', color: '#C9B896', border: '1px solid #3D3A36' }
                }
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filteredHeroes.map((hero) => (
            <div
              key={hero.name}
              className="group overflow-hidden rounded transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: '#2A2724',
                border: '1px solid #3D3A36',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#6B1010';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#3D3A36';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={hero.image}
                  alt={hero.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-[20px] font-medium text-[#E8DFD0] uppercase tracking-[0.04em]">
                  {hero.name}
                </h3>
                <p className="font-body text-[13px] text-[#6B1010] mt-1">{hero.meta}</p>
                <p className="font-body text-[14px] text-[#C9B896] mt-3 leading-relaxed line-clamp-3">
                  {hero.description}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <span
                    className="font-body text-[11px] font-medium px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: 'rgba(107, 16, 16, 0.2)',
                      border: '1px solid #6B1010',
                      color: '#6B1010',
                    }}
                  >
                    {hero.medal}
                  </span>
                  <button className="font-body text-[12px] font-medium text-[#C9B896] hover:text-[#E8DFD0] transition-colors">
                    Подробнее →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
