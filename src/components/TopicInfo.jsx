import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const colorMap = {
  blue: { badge: 'bg-blue-900/50 text-blue-300 border-blue-700', accent: 'text-blue-400' },
  purple: { badge: 'bg-purple-900/50 text-purple-300 border-purple-700', accent: 'text-purple-400' },
  yellow: { badge: 'bg-yellow-900/50 text-yellow-300 border-yellow-700', accent: 'text-yellow-400' },
  green: { badge: 'bg-green-900/50 text-green-300 border-green-700', accent: 'text-green-400' },
  orange: { badge: 'bg-orange-900/50 text-orange-300 border-orange-700', accent: 'text-orange-400' },
};

export default function TopicInfo({ title, badge, color = 'blue', description, children, codePython, codeJava }) {
  const [showCode, setShowCode] = useState(false);
  const [lang, setLang] = useState('python');
  const c = colorMap[color] || colorMap.blue;

  return (
    <div className={`rounded-2xl border ${c.badge.split(' ')[2]} bg-slate-900/50 p-6 mb-6`}>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        {badge && (
          <span className={`text-xs px-3 py-1 rounded-full border ${c.badge}`}>{badge}</span>
        )}
      </div>
      {description && <p className="text-slate-300 mb-4 leading-relaxed">{description}</p>}
      {children}
      {(codePython || codeJava) && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowCode(!showCode)}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            {showCode ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {showCode ? 'Ocultar código' : 'Ver código Python / Java'}
          </button>
          {showCode && (
            <div className="mt-3">
              <div className="flex gap-2 mb-2">
                <button
                  type="button"
                  onClick={() => setLang('python')}
                  className={`px-3 py-1 rounded text-xs font-medium ${lang === 'python' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400'}`}
                >
                  Python
                </button>
                <button
                  type="button"
                  onClick={() => setLang('java')}
                  className={`px-3 py-1 rounded text-xs font-medium ${lang === 'java' ? 'bg-orange-600 text-white' : 'bg-slate-700 text-slate-400'}`}
                >
                  Java
                </button>
              </div>
              <pre className="bg-slate-950 border border-slate-700 rounded-xl p-4 overflow-x-auto text-sm text-green-300 font-mono leading-relaxed">
                {lang === 'python' ? codePython : codeJava}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
