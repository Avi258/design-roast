import Link from "next/link";
import { ArrowRight, Zap, Eye, Target, Share2 } from "lucide-react";

const SAMPLE_ROASTS = [
  "The visual hierarchy is currently operating as a democracy — every element has equal voting rights.",
  "This CTA is playing hide and seek with your users, and winning.",
  "Your spacing system appears to have been determined by vibes rather than a grid.",
];

const FEATURES = [
  {
    icon: Eye,
    title: "17 Design Principles",
    description:
      "Hierarchy, typography, color, contrast, alignment, spacing, accessibility, and more — every principle scored and explained.",
  },
  {
    icon: Zap,
    title: "Actionable Feedback",
    description:
      'Never "improve the typography." Always "increase your heading size by 15% and tighten your line-height to 1.2."',
  },
  {
    icon: Target,
    title: "Three Critique Modes",
    description:
      "Mentor, Creative Director, or Roast Mode. Same insight, different delivery. Choose your poison.",
  },
  {
    icon: Share2,
    title: "Shareable Roast Cards",
    description:
      "Export your score card and share the highlights. Whether you're proud or humbled.",
  },
];

const PRINCIPLES = [
  "Visual Hierarchy",
  "Typography",
  "Color",
  "Contrast",
  "Alignment",
  "Spacing",
  "Proximity",
  "Balance",
  "Consistency",
  "Accessibility",
  "Visual Rhythm",
  "White Space",
  "Information Architecture",
  "Usability",
  "Brand Communication",
  "Conversion Clarity",
  "Visual Storytelling",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-tight text-zinc-900">
            Design Roast
          </span>
          <div className="flex items-center gap-6">
            <Link
              href="#how-it-works"
              className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors hidden sm:block"
            >
              How it works
            </Link>
            <Link
              href="/upload"
              className="text-sm font-medium bg-zinc-900 text-white px-4 py-2 rounded-full hover:bg-zinc-700 transition-colors"
            >
              Roast my design
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-full px-3 py-1 mb-10">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span className="text-xs font-medium text-zinc-600">
              Powered by Google Gemini — advanced AI design analysis
            </span>
          </div>

          <h1
            className="font-bold text-zinc-900 mb-6 leading-[1.0] tracking-tight"
            style={{ fontSize: "clamp(2.75rem, 8vw, 5.5rem)" }}
          >
            Upload your design.
            <br />
            <span className="text-zinc-400">Get roasted.</span>
          </h1>

          <p className="text-lg sm:text-xl text-zinc-500 max-w-2xl leading-relaxed mb-12">
            AI-powered design critiques that evaluate hierarchy, typography,
            color, layout, accessibility, usability, and every major design
            principle.{" "}
            <span className="text-zinc-900 font-medium">
              Brutally honest. Surprisingly useful.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/upload"
              className="inline-flex items-center justify-center gap-2 bg-zinc-900 text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-zinc-700 transition-all hover:gap-3 group"
            >
              Roast My Design
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/sample"
              className="inline-flex items-center justify-center gap-2 border border-zinc-200 text-zinc-700 px-8 py-4 rounded-full text-sm font-semibold hover:bg-zinc-50 transition-colors"
            >
              View Sample Roast
            </Link>
          </div>
        </div>
      </section>

      {/* Roast ticker */}
      <section className="py-10 bg-zinc-900 overflow-hidden">
        <div className="flex gap-16 animate-none">
          <div className="flex gap-16 items-center whitespace-nowrap px-6">
            {[...SAMPLE_ROASTS, ...SAMPLE_ROASTS].map((roast, i) => (
              <span key={i} className="text-sm text-zinc-400 flex-shrink-0">
                <span className="text-zinc-600 mr-4">—</span>
                {roast}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-4">
              How it works
            </p>
            <h2
              className="font-bold text-zinc-900 tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
            >
              Three steps to clarity.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Upload your design",
                desc: "Drop in a PNG, JPG, WEBP, or JPEG. Select the design type and your preferred critique mode.",
              },
              {
                step: "02",
                title: "AI reviews every principle",
                desc: "Our AI analyzes 17 design principles with the eye of a senior creative director who has seen too many bad CTAs.",
              },
              {
                step: "03",
                title: "Get your report",
                desc: "Receive a scored breakdown, specific observations, and actionable fixes. Share your roast card if you dare.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="space-y-4">
                <span className="text-xs font-mono text-zinc-300 tracking-wider">
                  {step}
                </span>
                <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
                <p className="text-zinc-500 leading-relaxed text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-4">
              What you get
            </p>
            <h2
              className="font-bold text-zinc-900 tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
            >
              Not another generic AI tool.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white border border-zinc-100 rounded-2xl p-8"
              >
                <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center mb-6">
                  <Icon size={18} className="text-zinc-700" />
                </div>
                <h3 className="text-base font-semibold text-zinc-900 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-xs font-semibold tracking-widest text-zinc-400 uppercase mb-4">
              The audit
            </p>
            <h2
              className="font-bold text-zinc-900 tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
            >
              Every principle. Scored.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRINCIPLES.map((principle) => (
              <span
                key={principle}
                className="text-sm font-medium border border-zinc-200 text-zinc-600 rounded-full px-4 py-2 hover:border-zinc-400 hover:text-zinc-900 transition-colors cursor-default"
              >
                {principle}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Critique Modes */}
      <section className="py-32 px-6 bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <p className="text-xs font-semibold tracking-widest text-zinc-600 uppercase mb-4">
              Critique Modes
            </p>
            <h2
              className="font-bold text-white tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}
            >
              Choose your experience.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                mode: "Mentor",
                tone: "Supportive & constructive",
                desc: "A senior designer who wants to see you succeed. Honest about problems, generous with solutions.",
                sample: '"The typography system shows promise, but increasing heading contrast by 20% would dramatically improve scannability."',
              },
              {
                mode: "Creative Director",
                tone: "Direct & demanding",
                desc: "High standards, zero tolerance for mediocrity. Every word of feedback is earned.",
                sample: '"The hierarchy fails in the first three seconds. Users don\'t know where to look. Fix the visual weight distribution before anything else."',
              },
              {
                mode: "Roast Mode",
                tone: "Witty & educational",
                desc: "Sharp observations wrapped in humor. The feedback is real, the delivery is memorable.",
                sample: '"The visual hierarchy is currently a democracy — every element has equal voting rights, which is charming for government and catastrophic for UX."',
              },
            ].map(({ mode, tone, desc, sample }) => (
              <div
                key={mode}
                className="border border-zinc-800 rounded-2xl p-8 space-y-4 hover:border-zinc-600 transition-colors"
              >
                <div>
                  <h3 className="text-base font-semibold text-white">{mode}</h3>
                  <p className="text-xs text-zinc-500 mt-1">{tone}</p>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
                <div className="pt-4 border-t border-zinc-800">
                  <p className="text-xs text-zinc-500 italic leading-relaxed">
                    {sample}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="font-bold text-zinc-900 tracking-tight mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Your design deserves
            <br />
            honest feedback.
          </h2>
          <p className="text-zinc-500 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            Stop guessing what&rsquo;s wrong. Get a professional design audit
            in under 60 seconds.
          </p>
          <Link
            href="/upload"
            className="inline-flex items-center gap-2 bg-zinc-900 text-white px-10 py-5 rounded-full text-base font-semibold hover:bg-zinc-700 transition-all hover:gap-3 group"
          >
            Roast My Design
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm font-semibold text-zinc-900">
            Design Roast
          </span>
          <p className="text-xs text-zinc-400">
            AI-powered design critiques. Images are never stored permanently.
          </p>
        </div>
      </footer>
    </div>
  );
}
