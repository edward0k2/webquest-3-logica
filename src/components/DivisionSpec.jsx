import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, ChevronRight, CheckCircle, XCircle } from 'lucide-react';
import { euclideanDivision, checkPreCondition, checkPostCondition } from '@/lib/logic';
import { respostas } from '@/data/respostas';
import FormulaDisplay from './FormulaDisplay';

function getSteps(A, B) {
  const steps = [];
  steps.push({ message: `Entrada: A = ${A}, B = ${B}`, checks: [] });

  const preOk = checkPreCondition(B);
  steps.push({
    message: preOk ? 'Pré-condição satisfeita: B ≠ 0 ✓' : 'Pré-condição VIOLADA: B = 0 ✗',
    checks: [{ label: 'B ≠ 0', ok: preOk }],
    failed: !preOk,
  });

  if (!preOk) return steps;

  const result = euclideanDivision(A, B);
  let { Q, R } = result;
  if (R < 0) {
    R += Math.abs(B);
    Q += B > 0 ? -1 : 1;
  }

  steps.push({ message: `Cálculo: Q = ${Q}, R = ${R}`, Q, R, checks: [] });

  const eq = A === B * Q + R;
  const resto = R >= 0 && R < Math.abs(B);
  steps.push({
    message: 'Verificação da pós-condição',
    Q,
    R,
    checks: [
      { label: `A = B·Q + R → ${A} = ${B}·${Q} + ${R}`, ok: eq },
      { label: `0 ≤ R < |B| → 0 ≤ ${R} < ${Math.abs(B)}`, ok: resto },
      { label: '∃R (A = B·Q + R ∧ 0 ≤ R < |B|)', ok: checkPostCondition(A, B, Q, R) },
    ],
    success: checkPostCondition(A, B, Q, R),
  });

  return steps;
}

export default function DivisionSpec() {
  const [A, setA] = useState(17);
  const [B, setB] = useState(5);
  const [steps, setSteps] = useState(() => getSteps(17, 5));
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const intervalRef = useRef(null);

  const current = steps[stepIndex] || steps[0];

  const run = () => {
    const s = getSteps(A, B);
    setSteps(s);
    setStepIndex(0);
    setPlaying(false);
  };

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
      }, 1500);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing, steps.length]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <FormulaDisplay className="text-lg">Pré: B ≠ 0</FormulaDisplay>
        <FormulaDisplay className="text-base">Pós: ∃R (A = B·Q + R ∧ 0 ≤ R &lt; |B|)</FormulaDisplay>
      </div>

      <div className="flex flex-wrap gap-4 items-end bg-slate-800/50 p-4 rounded-xl border border-slate-700">
        <div>
          <label className="text-xs text-slate-400 block mb-1">A (dividendo)</label>
          <input
            type="number"
            value={A}
            onChange={(e) => setA(Number(e.target.value))}
            className="bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 w-28 text-white"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">B (divisor)</label>
          <input
            type="number"
            value={B}
            onChange={(e) => setB(Number(e.target.value))}
            className="bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 w-28 text-white"
          />
        </div>
        <button
          type="button"
          onClick={run}
          className="px-5 py-2 bg-yellow-600 hover:bg-yellow-500 rounded-lg text-sm font-semibold"
        >
          Calcular
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Simulador — Passo a Passo</h3>
        <p className="text-blue-300 font-medium mb-4">{current.message}</p>

        {current.Q !== undefined && (
          <div className="flex gap-6 mb-4 text-center">
            <div className="bg-slate-800 rounded-xl px-6 py-3">
              <p className="text-xs text-slate-400">Q</p>
              <p className="text-2xl font-bold text-white">{current.Q}</p>
            </div>
            <div className="bg-slate-800 rounded-xl px-6 py-3">
              <p className="text-xs text-slate-400">R</p>
              <p className="text-2xl font-bold text-white">{current.R}</p>
            </div>
          </div>
        )}

        {current.checks?.length > 0 && (
          <div className="space-y-2 mb-4">
            {current.checks.map((c, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                {c.ok ? <CheckCircle size={16} className="text-green-400" /> : <XCircle size={16} className="text-red-400" />}
                <span className={c.ok ? 'text-green-300' : 'text-red-300'}>{c.label}</span>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-slate-500 mb-4">
          Passo {stepIndex + 1} de {steps.length}
        </p>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { setStepIndex(0); setPlaying(false); }} className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm">
            <RotateCcw size={14} /> Reiniciar
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="flex items-center gap-2 px-5 py-2 bg-yellow-600 hover:bg-yellow-500 rounded-lg text-sm font-semibold"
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

      <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700 text-sm text-slate-300">
        <p><strong className="text-white">Gabarito:</strong> Pré: {respostas.q3.pre}</p>
        <p className="mt-1">Pós: {respostas.q3.post}</p>
      </div>
    </div>
  );
}
