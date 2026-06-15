export const codeSamples = {
  q1: {
    python: `# Predicados como funções booleanas
alunos_computacao = {"Ana", "Bruno", "Carla"}
estudam_logica = {"Ana", "Bruno", "Carla", "Diego"}

def A(x): return x in alunos_computacao
def L(x): return x in estudam_logica
def P(x): return isinstance(x, str) and x.endswith(".py")
def E(x): return "bug" in open(x).read() if P(x) else False

# a) ∀x (A(x) → L(x))
def questao_a(universo):
    return all(not A(x) or L(x) for x in universo)

# b) ∃x (P(x) ∧ ¬E(x))
def questao_b(programas):
    return any(P(p) and not E(p) for p in programas)`,
    java: `import java.util.Set;

public class Predicados {
    static boolean A(String x) { return alunosComputacao.contains(x); }
    static boolean L(String x) { return estudamLogica.contains(x); }
    static boolean P(String x) { return x.endsWith(".java"); }
    static boolean E(String x) { return x.contains("bug"); }

    // a) ∀x (A(x) → L(x))
    static boolean questaoA(Set<String> universo) {
        return universo.stream()
            .allMatch(x -> !A(x) || L(x));
    }

    // b) ∃x (P(x) ∧ ¬E(x))
    static boolean questaoB(Set<String> programas) {
        return programas.stream()
            .anyMatch(p -> P(p) && !E(p));
    }
}`,
  },
  q2: {
    python: `def formula_verdadeira_em_Z():
    """∀x ∃y (x < y) em ℤ é VERDADEIRA."""
    # Demonstração: para qualquer x, y = x + 1 satisfaz x < y
  def testar_x(x):
        y = x + 1
        return x < y  # sempre True em ℤ

    for x in [-100, 0, 42, 999]:
        assert testar_x(x), f"Falhou para x={x}"
    return True

def formula_em_conjunto_finito(dominio):
    """Em {0,1,2}, x=2 não tem y maior → FALSA."""
    return all(any(y > x for y in dominio) for x in dominio)`,
    java: `import java.util.List;

public class Dominio {
    // ∀x ∃y (x < y) em ℤ — sempre verdadeira
    static boolean emInteiros(long x) {
        long y = x + 1;
        return x < y;
    }

    // Em conjunto finito {0,1,2} — falsa (x=2)
    static boolean emFinito(List<Integer> dominio) {
        return dominio.stream().allMatch(x ->
            dominio.stream().anyMatch(y -> y > x));
    }
}`,
  },
  q3: {
    python: `def divisao_inteira(A: int, B: int) -> int:
    # Pré-condição
    assert B != 0, "Pré-condição violada: B ≠ 0"

    Q, R = divmod(A, B)
    # Ajuste para resto euclidiano não-negativo
    if R < 0:
        R += abs(B)
        Q -= 1 if B > 0 else -1

    # Pós-condição: ∃R (A = B·Q + R ∧ 0 ≤ R < |B|)
    assert 0 <= R < abs(B)
    assert A == B * Q + R

    return Q

# Exemplo: divisao_inteira(17, 5) → Q=3, R=2`,
    java: `public class DivisaoInteira {
    public static int dividir(int A, int B) {
        // Pré-condição
        if (B == 0) throw new IllegalArgumentException("B ≠ 0");

        int Q = A / B;
        int R = A % B;
        if (R < 0) {
            R += Math.abs(B);
            Q += (B > 0) ? -1 : 1;
        }

        // Pós-condição
        assert R >= 0 && R < Math.abs(B);
        assert A == B * Q + R;

        return Q;
    }
}`,
  },
  q4: {
    python: `# Axioma da Atribuição (Hoare)
# {P} x := E {Q}  ⟺  P ≡ Q[x/E]
# onde Q[x/E] substitui x por E em Q

def axioma_atribuicao():
    # {P} x := x + 5 {x > 15}
    # P ≡ (x + 5) > 15
    # P ≡ x > 10
    pre = lambda x: x > 10
    pos = lambda x: x > 15

    x = 11
    assert pre(x), "Pré-condição"
    x = x + 5  # atribuição
    assert pos(x), "Pós-condição"
    return x  # 16`,
    java: `public class Hoare {
    // {x > 10} x := x + 5 {x > 15}
    static void verificar() {
        int x = 11;
        assert x > 10 : "Pré-condição";
        x = x + 5;
        assert x > 15 : "Pós-condição";
    }

  // Pré-condição mais fraca via substituição:
    // P ≡ (x + 5) > 15  →  P ≡ x > 10
}`,
  },
  q5: {
    python: `# Correção PARCIAL — não garante terminação
def soma_parcial(n):
    s, i = 0, 0
    while i < n:  # se n < 0, loop infinito!
        s += i
        i += 1
    return s  # se terminar: s = n*(n-1)/2

# Correção TOTAL — termina e está correto
def soma_total(n):
    assert n >= 0, "Pré-condição: n ≥ 0"
    s, i = 0, 0
    while i < n:
        s += i
        i += 1
    assert s == n * (n - 1) // 2
    return s`,
    java: `public class Correcao {
    // Parcial: correto SE terminar (n negativo → infinito)
    static int somaParcial(int n) {
        int s = 0, i = 0;
        while (i < n) { s += i; i++; }
        return s;
    }

    // Total: pré-condição garante terminação
    static int somaTotal(int n) {
        if (n < 0) throw new IllegalArgumentException("n ≥ 0");
        int s = 0, i = 0;
        while (i < n) { s += i; i++; }
        return s;
    }
}`,
  },
};
