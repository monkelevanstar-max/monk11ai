import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "../components/ContactForm";
import FeaturedCaseStudyBanner from "../components/FeaturedCaseStudyBanner";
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

const featured = caseStudies.filter((item) => item.featured);
const rest = caseStudies.filter((item) => !item.featured);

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
            Real systems,{" "}
            <span className="text-primary">built for real operations.</span>
          </h1>
          <p className="text-ink/60 text-base md:text-lg leading-relaxed max-w-xl">
            Connecting physical hardware, sensors, AI automation and existing
            enterprise systems into platforms that run in production — not
            disconnected prototypes.
          </p>
        </div>
      </section>

      <section className="pb-[3rem] space-y-6">
        <div className="wrapper space-y-6">
          {featured.map((study) => (
            <FeaturedCaseStudyBanner key={study.slug} study={study} />
          ))}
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
