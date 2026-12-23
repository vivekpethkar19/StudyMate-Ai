export function Card({ children, className = '', padding = 'p-6', ...props }) {
  return (
    <div
      className={`bg-app-card border border-app rounded-[20px] shadow-app-card ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
