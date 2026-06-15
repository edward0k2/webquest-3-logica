import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, ChevronRight } from 'lucide-react';
import TopicInfo from '@/components/TopicInfo';
import PredicateTranslator from '@/components/PredicateTranslator';
import DomainEvaluator from '@/components/DomainEvaluator';
import DivisionSpec from '@/components/DivisionSpec';
import HoareCalculator from '@/components/HoareCalculator';
import CorrectnessCompare from '@/components/CorrectnessCompare';
import { team } from '@/data/team';
import { questoes } from '@/data/questoes';
import { codeSamples } from '@/data/codeSamples';

const TABS = [
  { id: 'inicio', label: 'Início' },
  ...questoes.map((q) => ({ id: q.id, label: q.tab })),
];

const colorBtn = {
  inicio: 'bg-slate-600',
  q1: 'bg-blue-600',
  q2: 'bg-purple-600',
  q3: 'bg-yellow-600',
  q4: 'bg-green-600',
  q5: 'bg-orange-600',
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('inicio');

  return (
    <div>
      <section className="text-center mb-10">
        <p className="text-blue-400 text-sm font-medium mb-2">{team.title}</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">{team.subtitle}</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Plataforma interativa com simuladores passo a passo, gabarito da equipe e exemplos de código em Python e Java.
        </p>
        <div className="flex justify-center gap-3 mt-4">
          <Link to="/roteiro" className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-full text-sm text-slate-300">
            <BookOpen size={16} /> Roteiro
          </Link>
          <Link to="/slides" className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-full text-sm text-slate-300">
            Slides
          </Link>
        </div>
      </section>

      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full font-semibold text-sm transition-all ${
              activeTab === tab.id
                ? `${colorBtn[tab.id] || 'bg-blue-600'} text-white shadow-lg`
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'inicio' && (
        <div className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-700 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="text-blue-400" size={20} />
              <h3 className="text-lg font-bold text-white">Equipe</h3>
            </div>
            <ul className="space-y-1 text-slate-300">
              {team.members.map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>
            <p className="text-sm text-slate-500 mt-4">Prof. {team.professor}</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { title: 'Lógica de Predicados', desc: 'Tradução formal com ∀ e ∃', tab: 'q1', titleClass: 'text-blue-300' },
              { title: 'Especificação', desc: 'Pré e pós-condições de programas', tab: 'q3', titleClass: 'text-yellow-300' },
              { title: 'Verificação', desc: 'Lógica de Hoare e correção', tab: 'q4', titleClass: 'text-green-300' },
            ].map((card) => (
              <button
                key={card.tab}
                type="button"
                onClick={() => setActiveTab(card.tab)}
                className="text-left bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-xl p-5 transition-colors group"
              >
                <h4 className={`${card.titleClass} font-semibold mb-1`}>{card.title}</h4>
                <p className="text-sm text-slate-400 mb-3">{card.desc}</p>
                <span className="text-xs text-slate-500 group-hover:text-blue-400 flex items-center gap-1">
                  Explorar <ChevronRight size={12} />
                </span>
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {questoes.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveTab(q.id)}
                className="text-left p-4 bg-slate-800/30 border border-slate-700 rounded-xl hover:border-slate-500 transition-colors"
              >
                <span className="text-xs text-slate-500">Questão {q.number}</span>
                <p className="text-white font-medium">{q.title}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'q1' && (
        <TopicInfo
          title="Questão 01 — Lógica de Predicados"
          badge="Tradução Formal"
          color="blue"
          description={questoes[0].description}
          codePython={codeSamples.q1.python}
          codeJava={codeSamples.q1.java}
        >
          <PredicateTranslator items={questoes[0].items} />
        </TopicInfo>
      )}

      {activeTab === 'q2' && (
        <TopicInfo
          title="Questão 02 — Domínio e Semântica"
          badge="Universo de Discurso"
          color="purple"
          description={questoes[1].description}
          codePython={codeSamples.q2.python}
          codeJava={codeSamples.q2.java}
        >
          <DomainEvaluator />
        </TopicInfo>
      )}

      {activeTab === 'q3' && (
        <TopicInfo
          title="Questão 03 — Especificação de Programas"
          badge="Divisão Inteira"
          color="yellow"
          description={questoes[2].description}
          codePython={codeSamples.q3.python}
          codeJava={codeSamples.q3.java}
        >
          <DivisionSpec />
        </TopicInfo>
      )}

      {activeTab === 'q4' && (
        <TopicInfo
          title="Questão 04 — Lógica de Hoare"
          badge="Axioma da Atribuição"
          color="green"
          description={questoes[3].description}
          codePython={codeSamples.q4.python}
          codeJava={codeSamples.q4.java}
        >
          <HoareCalculator />
        </TopicInfo>
      )}

      {activeTab === 'q5' && (
        <TopicInfo
          title="Questão 05 — Correção Parcial vs Total"
          badge="Verificação de Laços"
          color="orange"
          description={questoes[4].description}
          codePython={codeSamples.q5.python}
          codeJava={codeSamples.q5.java}
        >
          <CorrectnessCompare />
        </TopicInfo>
      )}
    </div>
  );
}
