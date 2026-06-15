export const respostas = {
  q1: {
    predicates: [
      'A(x): x é aluno de computação',
      'L(x): x estuda lógica',
      'P(x): x é um programa',
      'E(x): x contém erros',
    ],
    a: {
      formula: '∀x (A(x) → L(x))',
      explanation: 'Para todo x, se x é aluno de computação, então x estuda lógica.',
    },
    b: {
      formula: '∃x (P(x) ∧ ¬E(x))',
      explanation: 'Existe algum x que é um programa e não contém erros.',
    },
  },
  q2: {
    formula: '∀x ∃y (x < y)',
    answer: true,
    domain: 'ℤ',
    justification:
      'No conjunto dos números inteiros (ℤ), o conjunto é infinito e não possui um elemento máximo. Para qualquer número inteiro x, sempre existirá um inteiro y estritamente maior (por exemplo, y = x + 1).',
  },
  q3: {
    pre: 'B ≠ 0',
    preExplanation: 'Como a divisão por zero é indefinida, o divisor B não pode ser nulo.',
    post: '∃R (A = B · Q + R ∧ 0 ≤ R < |B|)',
    postExplanation:
      'Pelo teorema da divisão euclidiana, devem existir um quociente Q e um resto R tais que A = B·Q + R com 0 ≤ R < |B|.',
  },
  q4: {
    steps: [
      { label: 'Tripla de Hoare', formula: '{P} x := x + 5 {x > 15}' },
      { label: 'Axioma da Atribuição', formula: 'P ≡ (x + 5) > 15' },
      { label: 'Simplificação', formula: 'P ≡ x > 15 - 5' },
      { label: 'Pré-condição mais fraca', formula: 'P ≡ x > 10' },
    ],
    answer: 'x > 10',
    hoareTriple: '{x > 10} x := x + 5 {x > 15}',
  },
  q5: {
    partial:
      'Assegura que, se as variáveis de entrada satisfizerem a pré-condição e o programa chegar ao fim, o estado de saída satisfará a pós-condição. Não garante terminação.',
    total:
      'Exige Correção Parcial e que a terminação seja matematicamente garantida para todas as entradas válidas. O programa nunca entrará em laço infinito.',
    formula: 'Correção Total = Correção Parcial + Terminação',
  },
};
