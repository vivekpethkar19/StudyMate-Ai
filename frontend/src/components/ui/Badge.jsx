const TONE_CLASSES = {
  neutral: 'bg-white/6 text-app-secondary border-app',
  purple: 'bg-[#7950F2]/15 text-[#c4b5fd] border-[#7950F2]/30',
  blue: 'bg-[#3185FF]/15 text-[#93c5fd] border-[#3185FF]/30',
  teal: 'bg-[#17B89B]/15 text-[#5eead4] border-[#17B89B]/30',
  orange: 'bg-[#F59E0B]/15 text-[#fcd34d] border-[#F59E0B]/30',
  danger: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${TONE_CLASSES[tone] || TONE_CLASSES.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
