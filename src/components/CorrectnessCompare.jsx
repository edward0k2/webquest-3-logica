import { useState } from 'react';
import { CheckCircle, XCircle, Infinity } from 'lucide-react';
import { respostas } from '@/data/respostas';
import FormulaDisplay from './FormulaDisplay';

const QUIZ = [
  {
    id: 1,
    scenario: 'Um loop while termina para n ≥ 0 e produz a soma correta.',
    answer: 'total',
    options: [
      { id: 'partial', label: 'Correção Parcial' },
      { id: 'total', label: 'Correção Total' },
      { id: 'none', label: 'Nenhuma' },
    ],
  },
  {
    id: 2,
    scenario: 'Um loop mantém a invariante mas nunca termina quando n < 0.',
    answer: 'partial',
    options: [
      { id: 'partial', label: 'Correção Parcial' },
      { id: 'total', label: 'Correção Total' },
      { id: 'none', label: 'Nenhuma' },
    ],
  },
  {
    id: 3,
    scenario: 'Programa sem pré-condição que pode entrar em loop infinito.',
    answer: 'none',
    options: [
      { id: 'partial', label: 'Correção Parcial' },
      { id: 'total', label: 'Correção Total' },
      { id: 'none', label: 'Nenhuma' },
    ],
  },
];

export default function CorrectnessCompare() {
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const score = QUIZ.filter((q) => answers[q.id] === q.answer).length;

  return (
    <div className="space-y-6">
      <FormulaDisplay>{respostas.q5.formula}</FormulaDisplay>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-xl p-5">
          <h3 className="text-yellow-300 font-bold mb-2">Correção Parcial</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{respostas.q5.partial}</p>
        </div>
        <div className="bg-green-900/20 border border-green-700/50 rounded-xl p-5">
          <h3 className="text-green-300 font-bold mb-2">Correção Total</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{respostas.q5.total}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <LoopExample
          title="Exemplo: Correção Total"
          code="while (i < n) { s += i; i++; }"
          pre="n ≥ 0"
          terminates
          variant="success"
        />
        <LoopExample
          title="Exemplo: Só Parcial"
          code="while (i < n) { s += i; i++; }"
          pre="n pode ser < 0"
          terminates={false}
          variant="danger"
        />
      </div>

      <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700">
        <h3 className="text-white font-semibold mb-4">Quiz — Classifique cada cenário</h3>
        {QUIZ.map((q) => (
          <div key={q.id} className="mb-4 pb-4 border-b border-slate-700 last:border-0">
            <p className="text-sm text-slate-300 mb-2">{q.id}. {q.scenario}</p>
            <div className="flex flex-wrap gap-2">
              {q.options.map((o) => {
                const selected = answers[q.id] === o.id;
                const correct = showResults && o.id === q.answer;
                const wrong = showResults && selected && o.id !== q.answer;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => !showResults && setAnswers((a) => ({ ...a, [q.id]: o.id }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      correct ? 'bg-green-600 text-white' :
                      wrong ? 'bg-red-600 text-white' :
                      selected ? 'bg-orange-600 text-white' :
                      'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setShowResults(true)}
          className="px-5 py-2 bg-orange-600 hover:bg-orange-500 rounded-lg text-sm font-semibold"
        >
          Verificar respostas
        </button>
        {showResults && (
          <p className="mt-3 text-sm text-slate-300">
            Resultado: {score}/{QUIZ.length} corretas
          </p>
        )}
      </div>
    </div>
  );
}

function LoopExample({ title, code, pre, terminates, variant }) {
  const border = variant === 'success' ? 'border-green-800/40' : 'border-red-800/40';
  const heading = variant === 'success' ? 'text-green-300' : 'text-red-300';
  return (
    <div className={`bg-slate-900 border ${border} rounded-xl p-4`}>
      <h4 className={`${heading} font-semibold mb-2 flex items-center gap-2`}>
        {terminates ? <CheckCircle size={16} /> : <Infinity size={16} />}
        {title}
      </h4>
      <p className="text-xs text-slate-500 mb-1">Pré: {pre}</p>
      <pre className="bg-slate-950 rounded-lg p-3 text-xs text-green-300 font-mono">{code}</pre>
      <p className={`text-xs mt-2 ${terminates ? 'text-green-400' : 'text-red-400'}`}>
        {terminates ? 'Termina ✓ — Correção Total possível' : 'Pode não terminar ✗ — só Correção Parcial'}
      </p>
    </div>
  );
}
