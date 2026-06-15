import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';
import { hoareSteps } from '@/lib/logic';
import FormulaDisplay from './FormulaDisplay';
import { respostas } from '@/data/respostas';

export default function HoareCalculator() {
  const steps = hoareSteps();
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const intervalRef = useRef(null);

  const current = steps[stepIndex];

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 2000);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing, steps.length]);

  return (
    <div className="space-y-6">
      <FormulaDisplay className="text-lg">{'{P} x := x + 5 {x > 15}'}</FormulaDisplay>

      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-2">Axioma da Atribuição — Passo a Passo</h3>
        <p className="text-sm text-slate-400 mb-6">
          Substitua a variável atribuída (x) pela expressão do lado direito (x + 5) na pós-condição.
        </p>

        <div className="bg-slate-800/60 rounded-xl p-5 mb-4 border border-green-800/40">
          <p className="text-xs text-green-400 uppercase tracking-wide mb-2">{current.message}</p>
          <p className="formula text-xl text-green-200 text-center">{current.formula}</p>
        </div>

        <div className="flex gap-1 mb-4">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${i <= stepIndex ? 'bg-green-500' : 'bg-slate-700'}`}
            />
          ))}
        </div>

        <p className="text-xs text-slate-500 mb-4">Passo {stepIndex + 1} de {steps.length}</p>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { setStepIndex(0); setPlaying(false); }} className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm">
            <RotateCcw size={14} /> Reiniciar
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="flex items-center gap-2 px-5 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-semibold"
          >
            {playing ? <><Pause size={14} /> Pausar</> : <><Play size={14} /> Play</>}
          </button>
          <button
            type="button"
            onClick={() => setStepIndex((p) => Math.min(p + 1, steps.length - 1))}
            disabled={stepIndex >= steps.length - 1}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm disabled:opacity-40"
          >
            Próximo <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {stepIndex === steps.length - 1 && (
        <div className="p-4 bg-green-900/20 border border-green-700 rounded-xl">
          <p className="text-green-300 font-semibold">Pré-condição mais fraca: {respostas.q4.answer}</p>
          <p className="text-sm text-slate-300 mt-1 font-mono">{respostas.q4.hoareTriple}</p>
        </div>
      )}

      <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700">
        <p className="text-sm text-slate-400 mb-2">Teste com valor de x:</p>
        <HoareDemo x={11} />
      </div>
    </div>
  );
}

function HoareDemo({ x: initialX }) {
  const [x, setX] = useState(initialX);
  const pre = x > 10;
  const executed = x + 5;
  const post = executed > 15;

  return (
    <div className="flex flex-wrap items-center gap-4 text-sm">
      <span>x = <input type="number" value={x} onChange={(e) => setX(Number(e.target.value))} className="bg-slate-900 border border-slate-600 rounded px-2 py-1 w-16 text-white" /></span>
      <span className={pre ? 'text-green-400' : 'text-red-400'}>Pré: x &gt; 10 → {pre ? '✓' : '✗'}</span>
      <span className="text-slate-400">x := x + 5 →</span>
      <span className="text-white font-mono">{executed}</span>
      <span className={post ? 'text-green-400' : 'text-red-400'}>Pós: x &gt; 15 → {post ? '✓' : '✗'}</span>
    </div>
  );
}
