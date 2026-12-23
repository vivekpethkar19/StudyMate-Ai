export function EmptyState({ icon: Icon, title, description, action, className = '' }) {
  return (
    <div
      className={`flex flex-col items-center justify-center text-center py-12 px-6 rounded-[20px] border border-dashed border-app-strong bg-app-secondary/50 ${className}`}
    >
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-[#7950F2]/12 border border-[#7950F2]/25 flex items-center justify-center mb-4 text-[#9f7aea]">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="text-base font-semibold text-app-primary mb-1.5">{title}</h3>
      {description && (
        <p className="text-sm text-app-secondary max-w-md leading-relaxed">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
