import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckSquare, Square, Clock, Users } from 'lucide-react';
import { roteiroSections } from '@/data/roteiro';
import { team } from '@/data/team';

const colorMap = {
  blue: 'border-blue-600/50 bg-blue-900/20',
  purple: 'border-purple-600/50 bg-purple-900/20',
  yellow: 'border-yellow-600/50 bg-yellow-900/10',
  green: 'border-green-600/50 bg-green-900/20',
  orange: 'border-orange-600/50 bg-orange-900/20',
};

const badgeMap = {
  blue: 'bg-blue-800 text-blue-200',
  purple: 'bg-purple-800 text-purple-200',
  yellow: 'bg-yellow-800/80 text-yellow-200',
  green: 'bg-green-800 text-green-200',
  orange: 'bg-orange-800 text-orange-200',
};

export default function Roteiro() {
  const [checked, setChecked] = useState({});
  const [expanded, setExpanded] = useState(null);

  const total = roteiroSections.reduce((acc, s) => acc + s.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;

  return (
    <div>
      <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6">
        <ArrowLeft size={16} /> Voltar
      </Link>

      <h2 className="text-2xl font-bold text-white mb-1">Roteiro Interativo — UPE</h2>
      <p className="text-slate-400 text-sm mb-6 flex items-center gap-2">
        <Users size={14} /> Equipe: {team.members.map((m) => m.split(' ')[0]).join(', ')}
      </p>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 mb-8 flex flex-wrap gap-4 justify-between items-center">
        <div className="flex items-center gap-4 text-sm text-slate-400">
          <span className="flex items-center gap-1"><Clock size={14} /> Duração sugerida: 13 a 17 minutos</span>
          <span className="flex items-center gap-1"><Users size={14} /> 5 integrantes</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Seu progresso</p>
          <p className="text-lg font-bold text-white">{done}/{total} — {Math.round((done / total) * 100)}%</p>
        </div>
      </div>

      <div className="h-2 bg-slate-800 rounded-full mb-8 overflow-hidden">
        <div className="h-full bg-blue-500 transition-all" style={{ width: `${(done / total) * 100}%` }} />
      </div>

      {roteiroSections.map((section, si) => (
        <div key={si} className={`rounded-2xl border p-5 mb-6 ${colorMap[section.color]}`}>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`text-xs px-3 py-1 rounded-full font-mono ${badgeMap[section.color]}`}>
              {section.time}
            </span>
            <h3 className="text-lg font-bold text-white">{section.title}</h3>
          </div>

          {section.items.map((item, ii) => {
            const key = `${si}-${ii}`;
            const isExpanded = expanded === key;
            return (
              <div
                key={key}
                className="bg-slate-900/60 border border-slate-700 rounded-xl mb-3 overflow-hidden cursor-pointer"
                onClick={() => setExpanded(isExpanded ? null : key)}
              >
                <div className="flex items-start gap-3 p-4">
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setChecked((p) => ({ ...p, [key]: !p[key] })); }}
                    className="mt-0.5 shrink-0 text-slate-400 hover:text-green-400"
                  >
                    {checked[key] ? <CheckSquare size={18} className="text-green-400" /> : <Square size={18} />}
                  </button>
                  <p className="text-white font-medium text-sm">{item.label}</p>
                </div>

                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-slate-700 pt-3 space-y-3">
                    <div className="bg-blue-900/20 border border-blue-800/40 rounded-lg p-3">
                      <p className="text-xs text-blue-400 font-semibold mb-1">Dica Técnica</p>
                      <p className="text-sm text-slate-300">{item.explanation}</p>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <p className="text-xs text-slate-500 font-semibold mb-1">Roteiro de Fala</p>
                      <p className="text-sm text-slate-300 italic leading-relaxed">&quot;{item.script}&quot;</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}

      <div className="bg-slate-800/40 border border-slate-700 rounded-xl p-4 text-sm text-slate-400">
        <p className="font-semibold text-white mb-2">Como usar este roteiro</p>
        <p>1. Clique em um tópico para abrir dicas e falas.</p>
        <p>2. Marque o checkbox ao concluir cada item.</p>
        <p>3. Use os simuladores na página Início durante a apresentação.</p>
      </div>
    </div>
  );
}
