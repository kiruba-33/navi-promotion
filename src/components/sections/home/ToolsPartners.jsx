import React from 'react';
import { Handshake } from 'lucide-react';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import adobePremierePro from '../../../assets/tools/adobe-premiere-pro.svg';
import adobePhotoshop from '../../../assets/tools/adobe-photoshop.svg';
import adobeIllustrator from '../../../assets/tools/adobe-illustrator.svg';
import figma from '../../../assets/tools/figma.svg';
import filmora from '../../../assets/tools/filmora.svg';
import corelDraw from '../../../assets/tools/coreldraw.svg';
import html5 from '../../../assets/tools/html5.svg';
import css3 from '../../../assets/tools/css3.svg';
import javascript from '../../../assets/tools/javascript.svg';
import typescript from '../../../assets/tools/typescript.svg';
import react from '../../../assets/tools/react.svg';
import vite from '../../../assets/tools/vite.svg';
import nextjs from '../../../assets/tools/nextjs.svg';
import springBoot from '../../../assets/tools/spring-boot.svg';
import nodejs from '../../../assets/tools/nodejs.svg';
import expressjs from '../../../assets/tools/expressjs.svg';
import postgresql from '../../../assets/tools/postgresql.svg';

const SOLID_TILE_SIZE = 'h-8 w-auto sm:h-9 lg:h-10';
const STANDARD_MARK_SIZE = 'h-9 w-auto max-w-[44px] sm:h-10 sm:max-w-[48px] lg:h-11 lg:max-w-[52px]';
const PORTRAIT_MARK_SIZE = 'h-9 w-auto sm:h-10 lg:h-11';
const WIDE_MARK_SIZE = 'h-7 w-auto max-w-[48px] sm:h-8 sm:max-w-[54px] lg:h-9 lg:max-w-[58px]';

const creativeTools = [
  { name: 'Adobe Premiere Pro', icon: adobePremierePro, sizeClass: SOLID_TILE_SIZE },
  { name: 'Adobe Photoshop', icon: adobePhotoshop, sizeClass: SOLID_TILE_SIZE },
  { name: 'Adobe Illustrator', icon: adobeIllustrator, sizeClass: SOLID_TILE_SIZE },
  { name: 'Figma', icon: figma, sizeClass: PORTRAIT_MARK_SIZE },
  { name: 'Filmora', icon: filmora, sizeClass: SOLID_TILE_SIZE },
  { name: 'CorelDRAW', icon: corelDraw, sizeClass: PORTRAIT_MARK_SIZE },
];

const developmentTools = [
  { name: 'HTML5', icon: html5, sizeClass: STANDARD_MARK_SIZE },
  { name: 'CSS3', icon: css3, sizeClass: STANDARD_MARK_SIZE },
  { name: 'JavaScript', icon: javascript, sizeClass: SOLID_TILE_SIZE },
  { name: 'TypeScript', icon: typescript, sizeClass: SOLID_TILE_SIZE },
  { name: 'React', icon: react, sizeClass: STANDARD_MARK_SIZE },
  { name: 'Vite', icon: vite, sizeClass: STANDARD_MARK_SIZE },
  { name: 'Next.js', icon: nextjs, sizeClass: STANDARD_MARK_SIZE },
  { name: 'Spring Boot', icon: springBoot, sizeClass: STANDARD_MARK_SIZE },
  { name: 'Node.js', icon: nodejs, sizeClass: STANDARD_MARK_SIZE },
  { name: 'Express.js', icon: expressjs, sizeClass: WIDE_MARK_SIZE },
  { name: 'PostgreSQL', icon: postgresql, sizeClass: STANDARD_MARK_SIZE },
];

function MarqueeRow({ items, direction, ariaLabel }) {
  // Ensure each 50% track half exceeds desktop viewport width for a gap-free loop
  const trackGroup = items.length < 10 ? [...items, ...items] : items;
  const sets = [trackGroup, trackGroup];
  const animationClass = direction === 'left' ? 'marquee-left' : 'marquee-right';

  return (
    <div className="relative w-full overflow-hidden py-3 sm:py-4">
      <div className="w-full overflow-hidden">
        <div
          className={`marquee-track ${animationClass} flex w-max items-center whitespace-nowrap will-change-transform backface-hidden`}
          role="list"
          aria-label={ariaLabel}
        >
          {sets.map((set, setIndex) => (
            <div
              key={`set-${setIndex}`}
              className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8"
              role="presentation"
              aria-hidden={setIndex === 1}
            >
              {set.map((item, itemIndex) => (
                <div
                  key={`${item.name}-${setIndex}-${itemIndex}`}
                  className="flex shrink-0 items-center gap-3 sm:gap-4 min-h-[58px] sm:min-h-[68px] lg:min-h-[72px] px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-[#F1F5F9]/70 border border-[#0F172A]/10 text-[#0F172A] shadow-xs hover:bg-[#FFFFFF] hover:border-[#00488E]/40 hover:shadow-sm transition-all duration-300"
                  role="listitem"
                >
                  <div className="flex shrink-0 items-center justify-center">
                    <img
                      src={item.icon}
                      alt={`${item.name} icon`}
                      className={`${item.sizeClass} flex-shrink-0 object-contain transition-transform duration-300`}
                    />
                  </div>
                  <span className="whitespace-nowrap text-[14px] sm:text-[15px] font-medium leading-[1.3] text-[#00488E]">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ToolsPartners() {
  return (
    <section
      className="relative w-full overflow-hidden py-12 sm:py-16 lg:py-20 bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 lg:mb-12 flex flex-col items-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#00488E]/15 bg-[#F1F5F9] px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium leading-[1.4] text-[#00488E] shadow-xs select-none">
            <Handshake className="w-4 h-4 text-[#00488E]" aria-hidden="true" focusable="false" />
            <span>Our Tech Stack</span>
          </div>

          <h2 className="text-[clamp(1.75rem,2.8vw,2.375rem)] font-semibold leading-[1.16] tracking-[-0.015em] mb-4 text-center text-[#0F172A]">
            Empowering Success with Elite Tools
          </h2>

          <p className="text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.65] mx-auto text-center text-[#0F172A]/80 max-w-2xl font-normal">
            We blend creative precision with modern engineering to deliver experiences that are polished, reliable, and future-ready.
          </p>
        </div>
      </div>

      <div className="w-full space-y-4 sm:space-y-6">
        <MarqueeRow items={creativeTools} direction="left" ariaLabel="Creative and Marketing tools" />
        <MarqueeRow items={developmentTools} direction="right" ariaLabel="Development tools" />
      </div>

      <style>{`
        @keyframes marquee-left {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-50%, 0, 0); }
        }

        @keyframes marquee-right {
          from { transform: translate3d(-50%, 0, 0); }
          to { transform: translate3d(0, 0, 0); }
        }

        .marquee-track {
          animation-duration: 24s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          animation-fill-mode: both;
          will-change: transform;
        }

        .marquee-left {
          animation-name: marquee-left;
        }

        .marquee-right {
          animation-name: marquee-right;
        }

        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
}