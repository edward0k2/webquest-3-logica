export const predicates = [
  { symbol: 'A(x)', meaning: 'x é aluno de computação' },
  { symbol: 'L(x)', meaning: 'x estuda lógica' },
  { symbol: 'P(x)', meaning: 'x é um programa' },
  { symbol: 'E(x)', meaning: 'x contém erros' },
];

export const questoes = [
  {
    id: 'q1',
    number: 1,
    title: 'Lógica de Predicados',
    tab: 'Q1 — Predicados',
    color: 'blue',
    description:
      'A Lógica de Predicados nos permite expressar propriedades sobre conjuntos de objetos. Traduza as sentenças da linguagem natural para a notação formal da Lógica de 1ª Ordem, utilizando os quantificadores Universal (∀) e Existencial (∃).',
    items: [
      {
        id: 'q1a',
        sentence: 'Todo aluno de computação estuda lógica.',
        hint: 'Use o quantificador universal e a implicação (→).',
      },
      {
        id: 'q1b',
        sentence: 'Existe um programa que não contém erros.',
        hint: 'Use o quantificador existencial, conjunção (∧) e negação (¬).',
      },
    ],
  },
  {
    id: 'q2',
    number: 2,
    title: 'Domínio e Semântica',
    tab: 'Q2 — Domínio',
    color: 'purple',
    description:
      'A semântica na Lógica de Predicados depende diretamente do Domínio (Universo de Discurso) analisado. Avalie se a fórmula abaixo é Verdadeira ou Falsa:',
    formula: '∀x ∃y (x < y)',
    domain: 'ℤ (Números Inteiros)',
  },
  {
    id: 'q3',
    number: 3,
    title: 'Especificação de Programas',
    tab: 'Q3 — Especificação',
    color: 'yellow',
    description:
      'Na etapa de Especificação de Programas, a Lógica Clássica é utilizada para definir os estados iniciais e finais esperados. Escreva formalmente a Pré-condição e a Pós-condição para um programa que recebe dois números inteiros A e B e calcula a divisão inteira de A por B, armazenando o resultado na variável Q.',
    hint: 'Lembre-se da restrição matemática fundamental da operação de divisão.',
  },
  {
    id: 'q4',
    number: 4,
    title: 'Verificação — Lógica de Hoare',
    tab: 'Q4 — Hoare',
    color: 'green',
    description:
      'A Verificação de Programas utiliza sistemas de prova para garantir que um código atende à sua especificação. Utilizando o Axioma da Atribuição (da Lógica de Hoare), determine qual deve ser a pré-condição mais fraca (P) para que a tripla abaixo seja verdadeira:',
    hoare: { pre: 'P', stmt: 'x := x + 5', post: 'x > 15' },
  },
  {
    id: 'q5',
    number: 5,
    title: 'Correção Parcial vs Total',
    tab: 'Q5 — Correção',
    color: 'orange',
    description:
      'Ao verificarmos algoritmos que contêm laços de repetição (como while ou for), deparamo-nos com dois conceitos fundamentais: Correção Parcial e Correção Total. Explique a diferença exata entre provar a Correção Parcial e a Correção Total de um programa.',
  },
];
