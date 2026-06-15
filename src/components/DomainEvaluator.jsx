import { useState } from 'react';
import FormulaDisplay from './FormulaDisplay';
import { evaluateFormula } from '@/lib/logic';
import { respostas } from '@/data/respostas';

const DOMAINS = [
  { id: 'Z', label: 'ℤ (Inteiros)', type: 'Z' },
  { id: 'N', label: 'ℕ (Naturais)', type: 'N' },
  { id: 'finite', label: '{0, 1, 2}', type: 'finite', domain: [0, 1, 2] },
  { id: 'finite3', label: '{0, 1, 2, 3}', type: 'finite', domain: [0, 1, 2, 3] },
];

export default function DomainEvaluator() {
  const [domainId, setDomainId] = useState('Z');
  const [testX, setTestX] = useState('0');

  const selected = DOMAINS.find((d) => d.id === domainId);
  const result = evaluateFormula(
    selected.type,
    selected.domain || []
  );
  const x = parseInt(testX, 10);
  const y = !isNaN(x) ? x + 1 : null;
  const xValid = !isNaN(x) && (selected.type !== 'finite' || selected.domain.includes(x));

  return (
    <div className="space-y-6">
      <FormulaDisplay>∀x ∃y (x &lt; y)</FormulaDisplay>

      <div>
        <p className="text-sm text-slate-400 mb-3">Selecione o domínio (universo de discurso):</p>
        <div className="flex flex-wrap gap-2">
          {DOMAINS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDomainId(d.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                domainId === d.id ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`p-5 rounded-xl border ${
          result.result ? 'bg-green-900/20 border-green-700' : 'bg-red-900/20 border-red-700'
        }`}
      >
        <p className={`text-2xl font-bold mb-2 ${result.result ? 'text-green-400' : 'text-red-400'}`}>
          {result.result ? 'VERDADEIRA' : 'FALSA'}
        </p>
        <p className="text-slate-300 text-sm leading-relaxed">{result.explanation}</p>
        {result.counterexample !== undefined && (
          <p className="mt-2 text-red-300 font-mono text-sm">Contraexemplo: x = {result.counterexample}</p>
        )}
      </div>

      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <p className="text-sm font-medium text-white mb-3">Teste interativo: escolha um x</p>
        <div className="flex gap-3 items-center flex-wrap">
          <input
            type="number"
            value={testX}
            onChange={(e) => setTestX(e.target.value)}
            className="bg-slate-900 border border-slate-600 rounded-lg px-4 py-2 w-24 text-white"
          />
          {xValid && y !== null && (
            <span className="text-slate-300 text-sm">
              Para x = {x}, y = {y} satisfaz x &lt; y?{' '}
              <span className={x < y ? 'text-green-400 font-bold' : 'text-red-400 font-bold'}>
                {x < y ? 'Sim ✓' : 'Não ✗'}
              </span>
            </span>
          )}
        </div>
      </div>

      <div className="p-4 bg-blue-900/20 border border-blue-800 rounded-xl">
        <p className="text-sm text-blue-200">
          <strong>Resposta da equipe ({respostas.q2.domain}):</strong> {respostas.q2.justification}
        </p>
      </div>
    </div>
  );
}
