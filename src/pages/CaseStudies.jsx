import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Radio } from "lucide-react";
import ContactForm from "../components/ContactForm";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seo";
import { caseStudies } from "../data/caseStudies";

const accentTitle = (title, accent, colorClass = "text-primary") => {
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

const [flagship, ...rest] = caseStudies;

const CaseStudies = () => {
  useEffect(() => {
    const prev = document.documentElement.style.backgroundColor;
    document.documentElement.style.backgroundColor = "#ffffff";
    document.body.style.backgroundColor = "#ffffff";
    return () => {
      document.documentElement.style.backgroundColor = prev;
      document.body.style.backgroundColor = "";
    };
  }, []);

  return (
    <div className="bg-white text-ink overflow-x-hidden">
      <Seo {...pageSeo.caseStudies} />

      <section className="relative pt-[8.5rem] pb-16 overflow-hidden">
        <div className="pointer-events-none absolute right-[-8%] top-[-10%] w-[42rem] h-[42rem] rounded-full bg-primary/15 blur-[140px]" />
        <div className="pointer-events-none absolute left-[-10%] bottom-[-20%] w-[28rem] h-[28rem] rounded-full bg-purpleColor/10 blur-[120px]" />
        <div className="wrapper relative z-10 max-w-3xl min-h-[32vh] space-y-6">
          <p className="section-kicker">Case Studies</p>
          <h1 className="text-[2.35rem] sm:text-5xl lg:text-[4.35rem] font-bold leading-[1.05] tracking-tight">
            Industrial IoT,{" "}
            <span className="text-primary">built for real operations.</span>
          </h1>
          <p className="text-ink/60 text-base md:text-lg leading-relaxed max-w-xl">
            Connecting physical hardware, sensors and existing enterprise
            systems into platforms that run in production — not disconnected
            prototypes.
          </p>
        </div>
      </section>

      <section className="pb-[3rem]">
        <div className="wrapper">
          <Link
            to={`/case-studies/${flagship.slug}`}
            data-aos="fade-up"
            className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-ink p-8 md:p-12 text-white"
          >
            <div className="pointer-events-none absolute -left-16 -top-20 w-80 h-80 rounded-full bg-brandIndigo/50 blur-[110px]" />
            <div className="pointer-events-none absolute right-[-6rem] top-[-4rem] w-96 h-96 rounded-full bg-purpleColor/35 blur-[120px]" />
            <div className="pointer-events-none absolute right-[8rem] bottom-[-5rem] w-72 h-72 rounded-full bg-primary/20 blur-[100px]" />
            <div className="relative z-10 grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-10 items-center">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur px-4 py-1.5 text-[0.65rem] font-semibold tracking-[0.14em] uppercase text-white/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {flagship.badge}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur px-4 py-1.5 text-[0.65rem] text-white/70">
                    <Radio className="w-3 h-3 animate-pulse-glow" />
                    {flagship.status}
                  </span>
                  <span className="text-[0.65rem] text-white/45 tracking-[0.14em] uppercase">
                    {flagship.category}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
                  {accentTitle(flagship.title, flagship.accent, "text-secondary")}
                </h2>
                <p className="text-white/65 text-base md:text-lg max-w-2xl leading-relaxed">
                  {flagship.subtitle}
                </p>
                <span className="inline-flex items-center gap-3 text-sm font-medium text-white mt-2">
                  Read the full case study
                  <span className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-brandIndigo group-hover:border-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </span>
              </div>
              {flagship.cardImage && (
                <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] lg:aspect-auto lg:h-full min-h-[14rem]">
                  <img
                    src={flagship.cardImage}
                    alt={flagship.cardImageAlt || flagship.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brandIndigo/20 mix-blend-multiply" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                </div>
              )}
            </div>
            <div className="relative z-10 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 max-w-2xl mt-8 pt-6">
              {flagship.stats.map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0">
                  <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
                  <p className="text-xs text-white/45 uppercase tracking-wide mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Link>
        </div>
      </section>

      <section className="pb-[5rem]">
        <div className="wrapper">
          <div className="max-w-3xl space-y-3 mb-8" data-aos="fade-up">
            <p className="section-kicker">More Industrial &amp; Healthcare IoT</p>
            <h2 className="text-2xl md:text-4xl font-bold leading-tight">
              Capabilities we bring to{" "}
              <span className="text-primary">every engagement</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {rest.map((item, i) => {
              const Icon = item.flow[0].icon;
              return (
                <Link
                  key={item.slug}
                  to={`/case-studies/${item.slug}`}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(i * 80, 240)}
                  className="group rounded-2xl border-2 border-brandIndigo bg-white p-7 hover:bg-secondary/50 transition-colors flex flex-col"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="w-9 h-9 rounded-full border border-primary text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="text-xs tracking-[0.16em] uppercase text-brandRed mt-6">
                    {item.badge}
                  </p>
                  <h3 className="text-xl font-semibold mt-2">
                    {accentTitle(item.title, item.accent, "text-brandIndigo")}
                  </h3>
                  <p className="text-ink/60 mt-3 leading-relaxed text-sm flex-1">
                    {item.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {item.techStack.slice(0, 3).map((chip) => (
                      <span
                        key={chip}
                        className="text-xs text-primary border border-black/10 rounded-full px-3 py-1"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wrapper pb-[5rem]">
        <div className="rounded-3xl border border-black/10 bg-white p-8 md:p-12 space-y-4 mb-8">
          <p className="section-kicker">Let's work together</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
            Have hardware, sensors or assets{" "}
            <span className="text-primary">to connect?</span>
          </h2>
          <p className="text-ink/60 text-lg max-w-2xl">
            Book a short scoping call. We'll map what's worth automating, what
            needs a live dashboard, and what a realistic first deployment
            looks like.
          </p>
        </div>
        <ContactForm
          headline={
            <>
              Tell us about your{" "}
              <span className="text-primary">IoT or automation project</span>
            </>
          }
          id="contact"
          variant="dark"
        />
      </section>
    </div>
  );
};

export default CaseStudies;
