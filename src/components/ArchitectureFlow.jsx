import React from "react";
import { ArrowRight, ArrowDown } from "lucide-react";

const TONES = [
  { bg: "bg-ink", sub: "text-white/55" },
  { bg: "bg-brandIndigo", sub: "text-white/65" },
  { bg: "bg-purpleColor", sub: "text-white/65" },
  { bg: "bg-primary", sub: "text-white/75" },
];

const Connector = () => (
  <>
    <div className="hidden lg:flex relative items-center justify-center w-12 shrink-0">
      <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-black/10" />
      <span className="flow-dot-x" aria-hidden="true" />
      <span className="relative z-10 bg-white rounded-full p-1.5 border border-black/10">
        <ArrowRight className="w-3.5 h-3.5 text-ink/35" />
      </span>
    </div>
    <div className="flex lg:hidden relative items-center justify-center h-10 w-full">
      <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-black/10" />
      <span className="flow-dot-y" aria-hidden="true" />
      <span className="relative z-10 bg-white rounded-full p-1.5 border border-black/10">
        <ArrowDown className="w-3.5 h-3.5 text-ink/35" />
      </span>
    </div>
  </>
);

const ArchitectureFlow = ({ steps, caption }) => (
  <div className="space-y-4">
    <div className="flex flex-col lg:flex-row items-stretch gap-3 lg:gap-0">
      {steps.map((step, i) => {
        const tone = TONES[i % TONES.length];
        const Icon = step.icon;
        const isLast = i === steps.length - 1;
        return (
          <React.Fragment key={step.label}>
            <div
              data-aos="fade-up"
              data-aos-delay={Math.min(i * 80, 320)}
              className={`flex-1 rounded-2xl ${tone.bg} text-white p-5 sm:p-6 space-y-3 min-w-0`}
            >
              <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h4 className="font-semibold leading-snug">{step.label}</h4>
              <p className={`text-sm leading-relaxed ${tone.sub}`}>
                {step.desc}
              </p>
            </div>
            {!isLast && <Connector />}
          </React.Fragment>
        );
      })}
    </div>
    {caption && <p className="text-sm text-ink/45">{caption}</p>}
  </div>
);

export default ArchitectureFlow;
