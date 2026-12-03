import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';

import '../style.css';

type FilterKey = 'all' | 'ai' | 'development' | 'startup' | 'leadership';

const filters: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: '전체' },
  { key: 'ai', label: 'AI / AX' },
  { key: 'development', label: '개발' },
  { key: 'startup', label: '창업 / BM' },
  { key: 'leadership', label: '리더십 / 커뮤니케이션' },
];

function ExperienceFilters() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  useEffect(() => {
    document.querySelectorAll<HTMLElement>('.experience').forEach((experience) => {
      const categories = experience.dataset.category?.split(' ') ?? [];
      const isVisible = activeFilter === 'all' || categories.includes(activeFilter);
      experience.hidden = !isVisible;
      experience.classList.toggle('is-hidden', !isVisible);
    });
  }, [activeFilter]);

  return (
    <>
      {filters.map((filter) => (
        <button
          className={`filter${activeFilter === filter.key ? ' active' : ''}`}
          data-filter={filter.key}
          aria-pressed={activeFilter === filter.key}
          key={filter.key}
          onClick={() => setActiveFilter(filter.key)}
        >
          {filter.label}
        </button>
      ))}
    </>
  );
}

function PortfolioInteractions() {
  useEffect(() => {
    document.querySelectorAll<HTMLElement>('.flip-card').forEach((card) => {
      const toggleCard = () => {
        const flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', String(flipped));
        card.setAttribute(
          'aria-label',
          flipped
            ? '해커톤 및 파이널 프로젝트: 아카데미 소개로 돌아가기'
            : '우리WON 청년 IT 아카데미: 해커톤 및 파이널 프로젝트 상세 보기',
        );
        const front = card.querySelector<HTMLElement>('.flip-front');
        const back = card.querySelector<HTMLElement>('.flip-back');
        front?.setAttribute('aria-hidden', String(flipped));
        back?.setAttribute('aria-hidden', String(!flipped));
        if (front) front.inert = flipped;
        if (back) back.inert = !flipped;
      };

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleCard();
        }
      };

      card.addEventListener('click', toggleCard);
      card.addEventListener('keydown', handleKeyDown);

      return () => {
        card.removeEventListener('click', toggleCard);
        card.removeEventListener('keydown', handleKeyDown);
      };
    });
  }, []);

  return null;
}

function App() {
  return (
    <>
      <ExperienceFilters />
      <PortfolioInteractions />
    </>
  );
}

const filterRoot = document.getElementById('experience-filter-root');
if (filterRoot) {
  createRoot(filterRoot).render(<App />);
}
