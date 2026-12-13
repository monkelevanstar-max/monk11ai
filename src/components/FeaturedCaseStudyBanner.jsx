import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Radio } from "lucide-react";

const accentTitle = (title, accent, colorClass = "text-secondary") => {
  if (!accent || !title.includes(accent)) return title;
  const idx = title.lastIndexOf(accent);
  return (
    <>
      {title.slice(0, idx)}
      <span className={colorClass}>{accent}</span>
      {title.slice(idx + accent.length)}
    </>
  );
};

const FeaturedCaseStudyBanner = ({ study, compact = false }) => {
  const titleSize = compact
    ? "text-2xl sm:text-3xl md:text-4xl max-w-xl"
    : "text-2xl sm:text-3xl md:text-5xl max-w-3xl";
  const subtitleSize = compact
    ? "text-base md:text-lg max-w-xl"
    : "text-base md:text-lg max-w-2xl";
  const ctaLabel = compact ? "Read the case study" : "Read the full case study";
  const isContain = study.cardImageFit === "contain";
  const fit = isContain ? "object-contain" : "object-cover";
  const imageAspect = isContain
    ? "aspect-square"
    : `aspect-[4/3] lg:aspect-auto lg:h-full ${compact ? "min-h-[12rem]" : "min-h-[14rem]"}`;
  const gridCols = isContain
    ? "lg:grid-cols-[1fr_1.05fr]"
    : "lg:grid-cols-[1.3fr_1fr]";

  return (
    <Link
      to={`/case-studies/${study.slug}`}
      data-aos="fade-up"
      className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-ink p-8 md:p-12 text-white"
    >
      <div className="pointer-events-none absolute -left-16 -top-20 w-80 h-80 rounded-full bg-brandIndigo/50 blur-[110px]" />
      <div className="pointer-events-none absolute right-[-6rem] top-[-4rem] w-96 h-96 rounded-full bg-purpleColor/35 blur-[120px]" />
      <div className="pointer-events-none absolute right-[8rem] bottom-[-5rem] w-64 h-64 rounded-full bg-primary/20 blur-[100px]" />
      <div
        className={`relative z-10 grid gap-8 lg:gap-10 items-center ${
          study.cardImage ? gridCols : ""
        }`}
      >
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur px-4 py-1.5 text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-white/90">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {study.badge}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur px-4 py-1.5 text-[0.65rem] text-white/70">
              <Radio className="w-3 h-3 animate-pulse-glow" />
              {study.status}
            </span>
            {!compact && (
              <span className="text-[0.65rem] text-white/45 tracking-[0.14em] uppercase">
                {study.category}
              </span>
            )}
          </div>
          <h2 className={`font-bold leading-tight ${titleSize}`}>
            {accentTitle(study.title, study.accent)}
          </h2>
          <p className={`text-white/65 leading-relaxed ${subtitleSize}`}>
            {study.subtitle}
          </p>
          <span className="inline-flex items-center gap-3 text-sm font-medium text-white mt-1">
            {ctaLabel}
            <span className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-brandIndigo group-hover:border-white transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </span>
        </div>
        {study.cardImage && (
          <div
            className={`relative rounded-2xl overflow-hidden border border-white/10 ${imageAspect}`}
          >
            <img
              src={study.cardImage}
              alt={study.cardImageAlt || study.title}
              loading="lazy"
              className={`absolute inset-0 w-full h-full ${fit} transition-transform duration-700 group-hover:scale-105`}
            />
            {fit === "object-cover" && (
              <>
                <div className="absolute inset-0 bg-brandIndigo/20 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              </>
            )}
          </div>
        )}
      </div>
      <div
        className={`relative z-10 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 mt-6 pt-6 ${
          compact ? "max-w-xl" : "max-w-2xl mt-8"
        }`}
      >
        {study.stats.map((stat) => (
          <div key={stat.label} className="px-4 first:pl-0">
            <p className={compact ? "text-xl md:text-2xl font-bold" : "text-2xl md:text-3xl font-bold"}>
              {stat.value}
            </p>
            <p className="text-[0.65rem] text-white/45 uppercase tracking-wide mt-1 leading-tight">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </Link>
  );
};

export default FeaturedCaseStudyBanner;
