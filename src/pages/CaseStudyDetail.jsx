import React, { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, Check, Radio } from "lucide-react";
import AgencyButton from "../components/ui/AgencyButton";
import ArchitectureFlow from "../components/ArchitectureFlow";
import ContactForm from "../components/ContactForm";
import Seo from "../components/Seo";
import { caseStudies, getCaseStudy } from "../data/caseStudies";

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

const WHY_GRADIENTS = [
  "from-brandIndigo to-purpleColor",
  "from-primary to-brandIndigo",
  "from-purpleColor to-ink",
];

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const data = getCaseStudy(slug);

  useEffect(() => {
    const prev = document.documentElement.style.backgroundColor;
    document.documentElement.style.backgroundColor = "#ffffff";
    document.body.style.backgroundColor = "#ffffff";
    return () => {
      document.documentElement.style.backgroundColor = prev;
      document.body.style.backgroundColor = "";
    };
  }, []);

  if (!data) return <Navigate to="/case-studies" replace />;

  const related = caseStudies.filter((item) => item.slug !== slug);

  return (
    <div className="bg-white text-ink overflow-x-hidden">
      <Seo title={data.seoTitle} description={data.seoDescription} path={`/case-studies/${data.slug}`} />
      <Hero data={data} />
      {data.overviewImage && <Overview data={data} />}
      <Problem data={data} />
      {data.results && <Results data={data} />}
      <Solution data={data} />
      <TechStack data={data} />
      <WhyItWorks data={data} />
      {data.platformFeatures && <PlatformFeatures data={data} />}
      {data.scaleMath && <ScaleMath data={data} />}
      {data.outcomes && <Outcomes data={data} />}
      {data.applications && <Applications data={data} />}
      {data.disclaimer && <Disclaimer data={data} />}
      <MidCta data={data} />
      <Related related={related} />
      <FinalCta data={data} />
    </div>
  );
};

const Hero = ({ data }) => (
  <section className="relative pt-[8.5rem] pb-16 overflow-hidden">
    <div className="pointer-events-none absolute right-[-8%] top-[-10%] w-[42rem] h-[42rem] rounded-full bg-primary/15 blur-[140px]" />
    <div className="pointer-events-none absolute left-[-10%] bottom-[-30%] w-[28rem] h-[28rem] rounded-full bg-purpleColor/10 blur-[120px]" />
    <div className="wrapper relative z-10 max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-4 py-1.5 text-xs font-semibold tracking-wide uppercase">
          {data.badge}
        </span>
        {data.status && (
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-secondary/60 px-4 py-1.5 text-xs text-ink/70">
            <Radio className="w-3 h-3 text-primary animate-pulse-glow" />
            {data.status}
          </span>
        )}
        <span className="text-xs text-ink/45 tracking-[0.14em] uppercase">
          {data.category}
        </span>
      </div>
      <h1 className="text-[2rem] sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.05] tracking-tight">
        {accentTitle(data.title, data.accent)}
      </h1>
      <p className="text-ink/70 text-lg md:text-xl font-medium max-w-2xl">
        {data.subtitle}
      </p>
      <p className="text-ink/60 text-base md:text-lg leading-relaxed max-w-2xl">
        {data.intro}
      </p>
      <AgencyButton href="#contact" variant="fill">
        Start a scoping call
      </AgencyButton>
      {data.stats && (
        <div className="grid sm:grid-cols-3 gap-4 max-w-2xl rounded-2xl border border-black/10 bg-secondary/40 p-6 pt-5">
          {data.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl md:text-3xl font-bold text-brandIndigo">
                {stat.value}
              </p>
              <p className="text-xs text-ink/50 uppercase tracking-wide mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
);

const Overview = ({ data }) => (
  <section className="wrapper pb-[4rem]">
    <p className="section-kicker mb-4" data-aos="fade-up">
      Project at a glance
    </p>
    <div
      data-aos="fade-up"
      className="rounded-2xl border border-black/10 overflow-hidden bg-ink"
    >
      <img
        src={data.overviewImage}
        alt={data.overviewImageAlt || `${data.title} overview diagram`}
        className="w-full h-auto"
        loading="lazy"
      />
    </div>
  </section>
);

const Problem = ({ data }) => (
  <section className="py-[4rem] border-y border-black/10">
    <div className="wrapper">
      <div className="max-w-3xl space-y-3 mb-10" data-aos="fade-up">
        <p className="section-kicker">{data.problemKicker}</p>
        <p className="text-ink/60 text-lg leading-relaxed">{data.problemIntro}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {data.challenges.map((item, i) => (
          <div
            key={item.title}
            data-aos="fade-up"
            data-aos-delay={Math.min(i * 80, 240)}
            className="rounded-2xl border border-black/10 bg-white p-6 space-y-2"
          >
            <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
            {item.desc && (
              <p className="text-ink/60 leading-relaxed text-sm">{item.desc}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Results = ({ data }) => (
  <section className="section-band py-[4rem]">
    <div className="wrapper">
      <div className="max-w-3xl space-y-3 mb-10" data-aos="fade-up">
        <p className="section-kicker">{data.resultsKicker}</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.results.map((item, i) => (
          <div
            key={item.title}
            data-aos="fade-up"
            data-aos-delay={Math.min(i * 80, 240)}
            className="rounded-2xl bg-white border border-black/10 p-6 space-y-3"
          >
            <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center">
              <Check className="w-3 h-3" strokeWidth={3} />
            </span>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-ink/60 leading-relaxed text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Solution = ({ data }) => (
  <section className="py-[5rem]">
    <div className="wrapper">
      <div className="max-w-3xl space-y-3 mb-10" data-aos="fade-up">
        <p className="section-kicker">{data.solutionKicker}</p>
        <p className="text-ink/60 text-lg leading-relaxed">{data.solutionIntro}</p>
      </div>
      <div data-aos="fade-up" data-aos-delay="80">
        <p className="section-kicker mb-4">Solution Architecture</p>
        <ArchitectureFlow steps={data.flow} caption={data.flowCaption} />
      </div>
    </div>
  </section>
);

const TechStack = ({ data }) => (
  <section className="py-[2rem]">
    <div className="wrapper">
      <p className="section-kicker mb-4">Technology Stack</p>
      <div className="flex flex-wrap gap-2" data-aos="fade-up">
        {data.techStack.map((chip) => (
          <span
            key={chip}
            className="text-sm text-ink/70 border border-black/10 rounded-full px-4 py-2"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  </section>
);

const WhyItWorks = ({ data }) => (
  <section className="py-[4rem]">
    <div className="wrapper">
      <div className="max-w-3xl space-y-3 mb-10" data-aos="fade-up">
        <p className="section-kicker">Why It Works</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.whyItWorks.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={Math.min(i * 80, 240)}
              className={`rounded-2xl bg-gradient-to-br ${WHY_GRADIENTS[i % WHY_GRADIENTS.length]} text-white p-6 space-y-3`}
            >
              <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </span>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-white/75 leading-relaxed text-sm">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const PlatformFeatures = ({ data }) => (
  <section className="py-[4rem] border-y border-black/10">
    <div className="wrapper">
      <div className="max-w-3xl space-y-3 mb-10" data-aos="fade-up">
        <p className="section-kicker">Key Platform Features</p>
      </div>
      <div
        className="overflow-x-auto rounded-2xl border border-black/10"
        data-aos="fade-up"
        data-aos-delay="80"
      >
        <table className="w-full min-w-[520px] text-left">
          <thead>
            <tr className="border-b border-black/10 bg-secondary/40">
              <th className="p-4 font-semibold text-brandIndigo w-[32%]">Module</th>
              <th className="p-4 font-medium text-ink/55">Functionality</th>
            </tr>
          </thead>
          <tbody>
            {data.platformFeatures.map((row) => (
              <tr key={row.module} className="border-b border-black/10 last:border-0">
                <td className="p-4 font-medium align-top">{row.module}</td>
                <td className="p-4 text-ink/60 align-top">{row.functionality}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

const ScaleMath = ({ data }) => (
  <section className="py-[4rem]">
    <div className="wrapper">
      <div className="max-w-3xl space-y-3 mb-8" data-aos="fade-up">
        <p className="section-kicker">Project Scale</p>
        <h2 className="text-2xl md:text-4xl font-bold leading-tight">
          Built for{" "}
          <span className="text-primary">hundreds of devices per site</span>
        </h2>
      </div>
      <div
        className="grid grid-cols-2 lg:grid-cols-5 gap-4 items-center"
        data-aos="fade-up"
        data-aos-delay="80"
      >
        {Object.entries(data.scaleMath).map(([key, value], i, arr) => (
          <React.Fragment key={key}>
            <div className="rounded-2xl border border-black/10 bg-white p-5 text-center space-y-1">
              <p className="text-lg md:text-xl font-bold text-brandIndigo">{value}</p>
            </div>
            {i < arr.length - 1 && (
              <span className="hidden lg:block text-ink/20 text-center">→</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);

const Outcomes = ({ data }) => (
  <section className="section-band py-[4rem]">
    <div className="wrapper">
      <div className="max-w-3xl space-y-3 mb-10" data-aos="fade-up">
        <p className="section-kicker">Expected Business Outcomes</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.outcomes.map((item, i) => (
          <div
            key={item.title}
            data-aos="fade-up"
            data-aos-delay={Math.min(i * 70, 280)}
            className="space-y-2 p-1"
          >
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-ink/60 leading-relaxed text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Applications = ({ data }) => (
  <section className="py-[3rem]">
    <div className="wrapper">
      <p className="section-kicker mb-6">Applications</p>
      <div className="flex flex-wrap gap-6" data-aos="fade-up">
        {data.applications.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full border-2 border-brandIndigo text-brandIndigo flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-sm font-medium text-ink/70">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const Disclaimer = ({ data }) => (
  <section className="wrapper pb-[2rem]">
    <p
      data-aos="fade-up"
      className="text-sm text-ink/45 leading-relaxed max-w-3xl border-l-2 border-primary/30 pl-4"
    >
      {data.disclaimer}
    </p>
  </section>
);

const MidCta = ({ data }) => (
  <section className="wrapper py-[3rem]">
    <div className="mid-cta-band relative overflow-hidden rounded-3xl bg-gradient-to-r from-brandIndigo to-purpleColor px-8 py-12 md:px-14 md:py-16 text-white">
      <div className="pointer-events-none absolute right-[-4rem] top-[-4rem] w-64 h-64 rounded-full bg-[#FFC200]/20 blur-3xl" />
      <div className="relative z-10 grid md:grid-cols-[1.4fr_auto] gap-8 items-center">
        <div className="space-y-3">
          <p className="section-kicker !text-white/80">Ready when you are</p>
          <h2 className="text-3xl md:text-4xl font-bold max-w-2xl text-white">
            {data.cta.title} <span className="text-secondary">{data.cta.accent}</span>
          </h2>
          <p className="text-white/85 max-w-xl text-lg">{data.cta.body}</p>
        </div>
        <AgencyButton href="#contact">Start a scoping call</AgencyButton>
      </div>
    </div>
  </section>
);

const Related = ({ related }) => (
  <section className="py-[5rem]">
    <div className="wrapper">
      <div className="max-w-3xl space-y-3 mb-12" data-aos="fade-up">
        <p className="section-kicker">More from Monk11</p>
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Other IoT &amp; automation{" "}
          <span className="text-primary">work we do</span>
        </h2>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {related.map((item) => (
          <Link
            key={item.slug}
            to={`/case-studies/${item.slug}`}
            className="group rounded-2xl border-2 border-brandIndigo bg-white p-6 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold">
                {accentTitle(item.title, item.accent)}
              </h3>
              <span className="w-9 h-9 rounded-full border border-primary text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <p className="text-ink/60 mt-3 leading-relaxed text-sm">{item.subtitle}</p>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const FinalCta = ({ data }) => (
  <section className="pb-[5rem]">
    <div className="wrapper">
      <div className="rounded-3xl border border-black/10 bg-white p-8 md:p-12 space-y-4 mb-8">
        <p className="section-kicker">Let's work together</p>
        <h2 className="text-3xl md:text-5xl font-bold leading-tight max-w-3xl">
          {data.cta.title} <span className="text-primary">{data.cta.accent}</span>
        </h2>
        <p className="text-ink/60 text-lg max-w-2xl">{data.cta.body}</p>
      </div>
      <div className="home-contact">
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
      </div>
    </div>
  </section>
);

export default CaseStudyDetail;
