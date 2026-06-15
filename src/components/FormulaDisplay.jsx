export default function FormulaDisplay({ children, className = '' }) {
  return (
    <div
      className={`formula text-xl md:text-2xl text-center py-4 px-6 bg-slate-800/60 rounded-xl border border-slate-700 text-blue-200 ${className}`}
    >
      {children}
    </div>
  );
}
