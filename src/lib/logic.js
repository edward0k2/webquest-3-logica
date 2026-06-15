/** Divisão euclidiana: retorna { Q, R } com 0 <= R < |B| */
export function euclideanDivision(A, B) {
  if (B === 0) return null;
  const Q = Math.trunc(A / B);
  const R = A - B * Q;
  return { Q, R };
}

export function checkPreCondition(B) {
  return B !== 0;
}

export function checkPostCondition(A, B, Q, R) {
  return R >= 0 && R < Math.abs(B) && A === B * Q + R;
}

/** Avalia ∀x ∃y (x < y) em domínios finitos */
export function evaluateFormula(domainType, customDomain = []) {
  if (domainType === 'Z') {
    return {
      result: true,
      explanation:
        'Em ℤ não há máximo. Para qualquer x, basta y = x + 1 ∈ ℤ com x < x + 1.',
      example: { x: 0, y: 1 },
    };
  }
  if (domainType === 'N') {
    return {
      result: true,
      explanation: 'Em ℕ também não há máximo. Para qualquer x, y = x + 1 funciona.',
      example: { x: 0, y: 1 },
    };
  }
  const domain = customDomain.length ? customDomain : [0, 1, 2];
  for (const x of domain) {
    const hasGreater = domain.some((y) => y > x);
    if (!hasGreater) {
      return {
        result: false,
        explanation: `Contraexemplo: x = ${x} não possui y no domínio {${domain.join(', ')}} tal que x < y.`,
        counterexample: x,
        domain,
      };
    }
  }
  return {
    result: true,
    explanation: `Para todo x em {${domain.join(', ')}}, existe y maior no mesmo conjunto.`,
    domain,
  };
}

/** Axioma da atribuição: substitui variável na pós-condição */
export function weakestPrecondition(varName, rhs, postCondition) {
  return postCondition.replace(new RegExp(`\\b${varName}\\b`, 'g'), `(${rhs})`);
}

export function hoareSteps() {
  return [
    { message: 'Tripla original', formula: '{P} x := x + 5 {x > 15}' },
    { message: 'Aplicar axioma da atribuição: substituir x por (x + 5) na pós-condição', formula: 'P ≡ (x + 5) > 15' },
    { message: 'Isolar x na desigualdade', formula: 'P ≡ x > 15 - 5' },
    { message: 'Pré-condição mais fraca encontrada', formula: 'P ≡ x > 10' },
    { message: 'Tripla verificada', formula: '{x > 10} x := x + 5 {x > 15}' },
  ];
}
