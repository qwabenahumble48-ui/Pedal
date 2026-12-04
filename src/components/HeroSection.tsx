import { ArrowRight, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { schoolConfig } from '../config/schoolConfig';
import { SchoolCrest } from './SchoolCrest';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="relative bg-[#08265C] text-white overflow-hidden">
      {/* Main Hero Canvas */}
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Statement */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex items-center gap-3 sm:gap-3.5 mb-5 sm:mb-6">
              <span className="shrink-0">
                <SchoolCrest size={48} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] sm:tracking-[0.18em] uppercase text-[#FFC928]">
                  {schoolConfig.identity.name}
                </p>
                <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm font-medium text-white/85 mt-0.5">
                  <span>{schoolConfig.identity.tagline}</span>
                  <span aria-hidden="true" className="text-[#FFC928]">
                    ·
                  </span>
                  <span className="text-white/75">{schoolConfig.identity.region}</span>
                </p>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.12] tracking-tight text-white max-w-xl">
              {schoolConfig.hero.headline}
            </h1>

            <div className="mt-4 sm:mt-5 h-0.5 w-16 bg-[#FFC928]" aria-hidden="true" />

            <p className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed text-white/90 max-w-xl">
              {schoolConfig.hero.supportingText}
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#about"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#FFC928] px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-[#08265C] hover:bg-[#F2B705] transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm"
              >
                Explore Our School
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg border border-white/35 bg-white/5 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white hover:bg-white/15 hover:border-white/60 transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Right Photographic Focal Frame */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 aspect-[4/3] sm:aspect-auto sm:min-h-[360px] lg:min-h-[430px] overflow-hidden rounded-2xl border border-white/15 bg-[#05193E] shadow-xl">
              {!imageError ? (
                <img
                  src={schoolConfig.hero.image}
                  alt={schoolConfig.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#08265C] to-[#05193E]">
                  <GraduationCap className="h-12 w-12 text-[#FFC928] mb-3" />
                  <p className="font-display text-xl font-semibold text-white">
                    {schoolConfig.identity.name}
                  </p>
                  <p className="text-sm text-white/75 mt-1">{schoolConfig.identity.tagline}</p>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08265C]/75 via-[#08265C]/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <p className="text-xs font-medium text-[#FFC928]">
                  Representative Campus Scene · {schoolConfig.identity.region}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Academic Divisions Ribbon */}
      <div className="border-t border-white/15 bg-[#05193E]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:divide-x sm:divide-white/15">
            {schoolConfig.programmes.map((prog, index) => (
              <a
                key={prog.id}
                href="#academics"
                className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 first:sm:pl-0 last:sm:pr-0 py-1.5 group"
              >
                <div>
                  <span className="text-xs font-mono tabular-nums text-[#FFC928]">
                    0{index + 1}.
                  </span>{' '}
                  <span className="text-sm font-semibold text-white group-hover:text-[#FFC928] transition-colors">
                    {prog.shortLabel}
                  </span>
                </div>
                <span className="text-xs text-white/65 pl-6 sm:pl-0">{prog.ageRange}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
