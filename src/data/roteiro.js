export const roteiroSections = [
  {
    time: '0:00 – 4:00',
    title: 'Abertura e Questão 01 — Lógica de Predicados',
    color: 'blue',
    items: [
      {
        label: 'Apresentação da equipe (todos os nomes)',
        explanation: 'Apresente cada integrante e sua contribuição no WebQuest.',
        script:
          'Bom dia, professor e colegas. Somos a equipe composta por Deilson, Jesus Eduardo, Juciana, Mathias e Rahissa. Hoje apresentamos o 3º WebQuest de Lógica para Computação, sobre Lógica de Predicados, Especificação e Verificação de Programas.',
      },
      {
        label: 'Definição dos predicados A(x), L(x), P(x), E(x)',
        explanation: 'Abra a aba Q1 e mostre a tabela de predicados.',
        script:
          'Na Questão 01, definimos quatro predicados: A(x) para aluno de computação, L(x) para quem estuda lógica, P(x) para programa e E(x) para programa com erros. Com eles, traduzimos sentenças do português para a notação formal.',
      },
      {
        label: 'Tradução: ∀x (A(x) → L(x)) e ∃x (P(x) ∧ ¬E(x))',
        explanation: 'Use o construtor interativo e clique em Verificar.',
        script:
          'A sentença "Todo aluno de computação estuda lógica" vira ∀x (A(x) → L(x). Já "Existe um programa sem erros" vira ∃x (P(x) ∧ ¬E(x). A implicação no primeiro caso e a negação no segundo são essenciais.',
      },
    ],
  },
  {
    time: '4:00 – 7:00',
    title: 'Questão 02 — Domínio e Semântica',
    color: 'purple',
    items: [
      {
        label: 'Fórmula ∀x ∃y (x < y) e papel do domínio',
        explanation: 'Abra aba Q2 e mostre a fórmula em destaque.',
        script:
          'A semântica depende do universo de discurso. A mesma fórmula pode ser verdadeira em um domínio e falsa em outro. Analisamos ∀x ∃y (x < y): para todo x, existe y maior que x.',
      },
      {
        label: 'Demonstração em ℤ — fórmula VERDADEIRA',
        explanation: 'Selecione domínio ℤ e digite um x qualquer; mostre y = x + 1.',
        script:
          'Em ℤ a fórmula é verdadeira. Não existe inteiro máximo. Para qualquer x que escolhermos, basta y = x + 1, que também pertence a ℤ e satisfaz x < y.',
      },
      {
        label: 'Contraexemplo em conjunto finito',
        explanation: 'Troque para domínio finito {0,1,2} e mostre x=2.',
        script:
          'Se mudarmos o domínio para um conjunto finito como {0, 1, 2}, a fórmula se torna falsa: para x = 2, não há y no conjunto maior que 2. Isso prova que o domínio é decisivo.',
      },
    ],
  },
  {
    time: '7:00 – 10:00',
    title: 'Questão 03 — Especificação (Divisão Inteira)',
    color: 'yellow',
    items: [
      {
        label: 'Pré-condição B ≠ 0',
        explanation: 'No simulador, digite B=0 e mostre o erro.',
        script:
          'Na especificação formal, a pré-condição estabelece o que deve valer antes da execução. Para divisão inteira, B não pode ser zero — divisão por zero é indefinida.',
      },
      {
        label: 'Pós-condição euclidiana ∃R (A = B·Q + R ∧ 0 ≤ R < |B|)',
        explanation: 'Digite A=17, B=5 e avance os passos do simulador.',
        script:
          'A pós-condição usa o teorema da divisão euclidiana: existem Q e R tais que A = B vezes Q mais R, com resto não negativo e menor que o módulo de B. Para 17 dividido por 5, Q=3 e R=2.',
      },
      {
        label: 'Código Python/Java com assert',
        explanation: 'Expanda "Ver código" na aba Q3.',
        script:
          'Na prática, usamos assert para verificar pré e pós-condições no código. Isso ancora a teoria formal na implementação real.',
      },
    ],
  },
  {
    time: '10:00 – 13:00',
    title: 'Questão 04 — Lógica de Hoare',
    color: 'green',
    items: [
      {
        label: 'Tripla {P} x := x + 5 {x > 15}',
        explanation: 'Abra aba Q4 e mostre a tripla de Hoare.',
        script:
          'A verificação formal usa triplas de Hoare: pré-condição, comando e pós-condição. Precisamos encontrar a pré-condição mais fraca P para que {P} x := x + 5 {x > 15} seja válida.',
      },
      {
        label: 'Axioma da Atribuição passo a passo',
        explanation: 'Use Play/Próximo no calculador de Hoare.',
        script:
          'Pelo axioma da atribuição, substituímos x por (x + 5) na pós-condição: P equivale a (x + 5) > 15, que simplifica para x > 10. A tripla verificada fica {x > 10} x := x + 5 {x > 15}.',
      },
    ],
  },
  {
    time: '13:00 – 17:00',
    title: 'Questão 05 e Conclusão',
    color: 'orange',
    items: [
      {
        label: 'Correção Parcial — não garante terminação',
        explanation: 'Mostre o exemplo de loop infinito na aba Q5.',
        script:
          'Correção Parcial garante: se o programa terminar com entrada válida, a pós-condição será satisfeita. Mas não prova que o programa para — um loop infinito pode manter uma invariante sem nunca terminar.',
      },
      {
        label: 'Correção Total = Parcial + Terminação',
        explanation: 'Compare os dois cards lado a lado.',
        script:
          'Correção Total é mais rigorosa: exige Correção Parcial mais garantia de terminação. Em fórmula: Correção Total = Correção Parcial + Terminação.',
      },
      {
        label: 'Quiz e encerramento',
        explanation: 'Faça um item do quiz interativo e cite o repositório GitHub.',
        script:
          'Concluímos que a lógica formal é a base para especificar e verificar programas corretos. Todo o material e esta plataforma interativa estão no GitHub. Agradecemos ao professor Augusto César e encerramos nossa apresentação.',
      },
    ],
  },
];

export const slides = [
  {
    title: 'WebQuest 03 — Lógica para Computação',
    content: 'UPE — DED\nLógica de Predicados, Especificação e Verificação de Programas',
    footer: 'Prof. Augusto César Ferreira de Miranda Oliveira',
  },
  {
    title: 'Nossa Equipe',
    content:
      '• Deilson Pereira Alves\n• Jesus Eduardo Pereira Lima\n• Juciana Maria Diniz\n• Mathias Ferreira do Nascimento e Silva\n• Rahissa Beatriz Alencar Almeida',
  },
  {
    title: 'Q1 — Lógica de Predicados',
    content:
      'Predicados:\nA(x): aluno de computação\nL(x): estuda lógica\nP(x): programa\nE(x): contém erros\n\na) ∀x (A(x) → L(x))\nb) ∃x (P(x) ∧ ¬E(x))',
  },
  {
    title: 'Q2 — Domínio muda a verdade',
    content:
      'Fórmula: ∀x ∃y (x < y)\n\nEm ℤ: VERDADEIRA (y = x + 1)\nEm {0,1,2}: FALSA (x = 2)',
  },
  {
    title: 'Q3 — Especificação Formal',
    content:
      'Divisão inteira de A por B → Q\n\nPré: B ≠ 0\nPós: ∃R (A = B·Q + R ∧ 0 ≤ R < |B|)',
  },
  {
    title: 'Q4 — Lógica de Hoare',
    content:
      '{P} x := x + 5 {x > 15}\n\nAxioma da Atribuição:\nP ≡ (x + 5) > 15\nP ≡ x > 10',
  },
  {
    title: 'Q5 — Correção de Programas',
    content:
      'Parcial: correto SE terminar\nTotal: Parcial + Terminação\n\nCorreção Total = Correção Parcial + Terminação',
  },
  {
    title: 'Plataforma Interativa',
    content:
      'Visualizadores passo a passo\nCódigo Python e Java\nRoteiro de apresentação\nSimuladores por questão',
  },
  {
    title: 'Gabarito Resumido',
    content:
      'Q1: ∀x (A(x)→L(x)), ∃x (P(x)∧¬E(x))\nQ2: Verdadeira em ℤ\nQ3: B≠0, ∃R(...)\nQ4: x > 10\nQ5: Parcial vs Total',
  },
  {
    title: 'Referências e Links',
    content:
      'Material da disciplina Lógica para Computação — UPE\n\nGitHub: github.com/edward0k2\nLinkedIn: jesus-eduardo-pereira',
  },
];
