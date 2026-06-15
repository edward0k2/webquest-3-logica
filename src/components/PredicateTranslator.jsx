import { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { respostas } from '@/data/respostas';
import { predicates } from '@/data/questoes';

const OPTIONS = {
  quantifier: [
    { id: 'forall', label: '∀x' },
    { id: 'exists', label: '∃x' },
  ],
  body: {
    q1a: [
      { id: 'a', label: '(A(x) → L(x))' },
      { id: 'b', label: '(A(x) ∧ L(x))' },
      { id: 'c', label: '(L(x) → A(x))' },
    ],
    q1b: [
      { id: 'a', label: '(P(x) ∧ ¬E(x))' },
      { id: 'b', label: '(P(x) → ¬E(x))' },
      { id: 'c', label: '(¬P(x) ∧ E(x))' },
    ],
  },
};

const ANSWERS = { q1a: { q: 'forall', b: 'a' }, q1b: { q: 'exists', b: 'a' } };

function Exercise({ id, sentence, hint }) {
  const [quantifier, setQuantifier] = useState('');
  const [body, setBody] = useState('');
  const [checked, setChecked] = useState(false);
  const correct = ANSWERS[id];
  const isCorrect =
    checked && quantifier === correct.q && body === correct.b;

  const buildFormula = () => {
    const q = OPTIONS.quantifier.find((o) => o.id === quantifier)?.label || '?';
    const b = OPTIONS.body[id].find((o) => o.id === body)?.label || '?';
    return `${q} ${b}`;
  };

  return (
    <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700 mb-4">
      <p className="text-white font-medium mb-1">&quot;{sentence}&quot;</p>
      <p className="text-xs text-slate-500 mb-4">{hint}</p>

      <p className="text-xs text-slate-400 mb-2">Quantificador:</p>
      <div className="flex gap-2 mb-3">
        {OPTIONS.quantifier.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => { setQuantifier(o.id); setChecked(false); }}
            className={`px-4 py-2 rounded-lg text-sm font-mono ${quantifier === o.id ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300'}`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-slate-400 mb-2">Fórmula:</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {OPTIONS.body[id].map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => { setBody(o.id); setChecked(false); }}
            className={`px-3 py-2 rounded-lg text-sm font-mono ${body === o.id ? 'bg-purple-600 text-white' : 'bg-slate-700 text-slate-300'}`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="formula text-lg text-blue-200 mb-4 bg-slate-900 rounded-lg py-3 text-center">
        {quantifier && body ? buildFormula() : 'Monte sua fórmula acima'}
      </div>

      <button
        type="button"
        onClick={() => setChecked(true)}
        disabled={!quantifier || !body}
        className="px-5 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 rounded-lg text-sm font-semibold"
      >
        Verificar
      </button>

      {checked && (
        <div className={`mt-4 p-4 rounded-lg flex gap-3 ${isCorrect ? 'bg-green-900/30 border border-green-700' : 'bg-red-900/30 border border-red-700'}`}>
          {isCorrect ? <CheckCircle className="text-green-400 shrink-0" /> : <XCircle className="text-red-400 shrink-0" />}
          <div>
            <p className={`font-semibold ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>
              {isCorrect ? 'Correto!' : 'Incorreto — tente novamente'}
            </p>
            {!isCorrect && (
              <p className="text-sm text-slate-300 mt-1">
                Resposta esperada: <span className="font-mono text-blue-200">{respostas.q1[id.slice(-1)].formula}</span>
              </p>
            )}
            {isCorrect && (
              <p className="text-sm text-slate-300 mt-1">{respostas.q1[id.slice(-1)].explanation}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function PredicateTranslator({ items }) {
  return (
    <div>
      <div className="mb-6 p-4 bg-slate-800/40 rounded-xl border border-slate-700">
        <p className="text-sm text-slate-400 mb-3">Definição dos Predicados:</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {predicates.map((p) => (
            <div key={p.symbol} className="flex gap-2 text-sm">
              <span className="font-mono text-blue-300">{p.symbol}</span>
              <span className="text-slate-400">— {p.meaning}</span>
            </div>
          ))}
        </div>
      </div>
      {items.map((item) => (
        <Exercise key={item.id} id={item.id} sentence={item.sentence} hint={item.hint} />
      ))}
    </div>
  );
}
