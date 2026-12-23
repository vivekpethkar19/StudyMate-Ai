import { ArrowDownRight, Sparkles } from 'lucide-react';

export function HeroBanner({ onExploreClick }) {
  return (
    <section
      className="relative overflow-hidden rounded-[22px] border border-white/15 p-7 sm:p-10 shadow-app-card"
      style={{
        background:
          'linear-gradient(125deg, #2b1d68 0%, #4c2fc9 42%, #1d5bd6 85%, #1644a8 100%)',
      }}
    >
      {/* Subtle decorative glowing orbs */}
      <div
        className="pointer-events-none absolute -top-24 -right-16 w-72 h-72 rounded-full opacity-45 blur-3xl"
        style={{ background: 'radial-gradient(circle, #60a5fa 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-1/3 w-80 h-80 rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #9f7aea 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-2xl space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-white/95 text-xs font-medium backdrop-blur-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#a5f3fc]" />
          <span>AI-powered study companion</span>
        </div>

        <div className="space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.12]">
            Your personal AI study space
          </h1>
          <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
            Turn your notes into knowledge, one session at a time.
          </p>
        </div>

        <div className="pt-1 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExploreClick}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[13px] bg-white text-[#1a1647] font-semibold text-sm shadow-lg shadow-black/20 hover:bg-white/92 active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Explore Features
            <ArrowDownRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
