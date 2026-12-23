export function SegmentedControl({ options, value, onChange, label, disabled = false }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium text-app-secondary tracking-wide">
          {label}
        </label>
      )}
      <div
        className="inline-flex flex-wrap items-center p-1 rounded-[12px] bg-app-input border border-app gap-1"
        role="radiogroup"
        aria-label={label}
      >
        {options.map((opt) => {
          const optValue = typeof opt === 'object' ? opt.value : opt;
          const optLabel = typeof opt === 'object' ? opt.label : String(opt);
          const isActive = value === optValue;

          return (
            <button
              key={String(optValue)}
              type="button"
              role="radio"
              aria-checked={isActive}
              disabled={disabled}
              onClick={() => onChange(optValue)}
              className={`px-3.5 py-1.5 rounded-[9px] text-xs font-semibold transition-all cursor-pointer disabled:opacity-50 ${
                isActive
                  ? 'gradient-brand text-white shadow-sm shadow-[#7950F2]/30'
                  : 'text-app-secondary hover:text-app-primary hover:bg-white/5'
              }`}
            >
              {optLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
