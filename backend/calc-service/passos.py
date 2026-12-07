"""Geração de passos didáticos para as operações da calculadora."""
import sympy as sp


def _passo(titulo: str, expressao: str, explicacao: str) -> dict:
    return {"titulo": titulo, "expressao": expressao, "explicacao": explicacao}


def _fmt(expr: sp.Expr) -> str:
    """Coloca parênteses em somas para não quebrar a precedência na fórmula."""
    texto = str(expr)
    return f"({texto})" if isinstance(expr, sp.Add) else texto


# Derivadas básicas: função -> (texto da regra, cálculo da derivada)
DERIVADAS_BASICAS = {
    sp.sin: ("(sen u)' = cos u", lambda u: sp.cos(u)),
    sp.cos: ("(cos u)' = -sen u", lambda u: -sp.sin(u)),
    sp.tan: ("(tan u)' = 1/cos²(u)", lambda u: 1 / sp.cos(u) ** 2),
    sp.exp: ("(eᵘ)' = eᵘ", lambda u: sp.exp(u)),
    sp.log: ("(ln u)' = 1/u", lambda u: 1 / u),
}


class GeradorPassos:
    def __init__(self, x: sp.Symbol):
        self.x = x
        self.passos: list[dict] = []

    def _add(self, titulo: str, expressao: str, explicacao: str) -> None:
        self.passos.append(_passo(titulo, expressao, explicacao))

    def derivar(self, f: sp.Expr) -> sp.Expr:
        x = self.x

        if not f.has(x):
            self._add("Termo constante", f"d/dx[{f}] = 0", "A derivada de uma constante é zero.")
            return sp.Integer(0)

        if f == x:
            self._add("Derivada de x", "d/dx[x] = 1", "A derivada de x em relação a x é 1.")
            return sp.Integer(1)

        if isinstance(f, sp.Add):
            return self._soma(f)

        if isinstance(f, sp.Mul):
            return self._produto(f)

        if isinstance(f, sp.Pow):
            return self._potencia(f)

        if f.func in DERIVADAS_BASICAS and len(f.args) == 1:
            return self._funcao(f)

        # Forma sem regra passo a passo: o cálculo é feito diretamente
        resultado = sp.diff(f, x)
        self._add(
            "Cálculo direto",
            f"d/dx[{f}] = {resultado}",
            "Esta forma ainda não tem regra passo a passo; o cálculo foi feito diretamente.",
        )
        return resultado

    def _soma(self, f: sp.Expr) -> sp.Expr:
        self._add(
            "Regra da soma",
            f"d/dx[{f}]",
            "A derivada de uma soma é a soma das derivadas de cada termo.",
        )
        resultado = sp.Add(*[self.derivar(termo) for termo in f.args])
        self._add("Somando as derivadas", f"d/dx[{f}] = {resultado}", "Reunimos as derivadas de cada termo.")
        return resultado

    def _produto(self, f: sp.Expr) -> sp.Expr:
        x = self.x
        u = f.args[0]
        v = sp.Mul(*f.args[1:])

        # Constante multiplicativa: (c·g)' = c·g'
        if not u.has(x) or not v.has(x):
            c, g = (u, v) if not u.has(x) else (v, u)
            self._add(
                "Constante multiplicativa",
                f"d/dx[{f}] = {c}*d/dx[{g}]",
                "Constantes multiplicativas saem da derivada: (c·g)' = c·g'.",
            )
            dg = self.derivar(g)
            resultado = c * dg
            self._add("Substituição da constante", f"{c}*({dg})", "Multiplicamos a constante pela derivada.")
            return resultado

        # Regra do produto: (u·v)' = u'·v + u·v'
        self._add(
            "Regra do produto",
            f"d/dx[{f}]",
            f"(u·v)' = u'·v + u·v', com u = {u} e v = {v}.",
        )
        du = self.derivar(u)
        dv = self.derivar(v)
        resultado = du * v + u * dv
        self._add(
            "Substituição na regra do produto",
            f"{_fmt(du)}*{_fmt(v)} + {_fmt(u)}*{_fmt(dv)}",
            "Montamos a derivada com u', v, u e v'.",
        )
        return resultado

    def _potencia(self, f: sp.Expr) -> sp.Expr:
        x = self.x
        base, expo = f.args

        # Expoente com a variável: fora do escopo dos passos
        if expo.has(x):
            resultado = sp.diff(f, x)
            self._add(
                "Cálculo direto",
                f"d/dx[{f}] = {resultado}",
                "Com a variável no expoente, o cálculo foi feito diretamente.",
            )
            return resultado

        # Regra da potência: (xⁿ)' = n·xⁿ⁻¹
        if base == x:
            resultado = expo * x ** (expo - 1)
            self._add(
                "Regra da potência",
                f"d/dx[{f}] = {resultado}",
                f"(xⁿ)' = n·xⁿ⁻¹, com n = {expo}.",
            )
            return resultado

        # Regra da potência com cadeia: (uⁿ)' = n·uⁿ⁻¹·u'
        self._add(
            "Regra da potência com cadeia",
            f"d/dx[{f}]",
            f"(uⁿ)' = n·uⁿ⁻¹·u', com u = {base} e n = {expo}.",
        )
        du = self.derivar(base)
        resultado = expo * base ** (expo - 1) * du
        self._add(
            "Substituição na regra da potência",
            f"{expo}*({base})**({expo - 1})*({du})",
            "Multiplicamos n, a potência de u e a derivada u'.",
        )
        return resultado

    def _funcao(self, f: sp.Expr) -> sp.Expr:
        texto_regra, df = DERIVADAS_BASICAS[f.func]
        u = f.args[0]

        if u == self.x:
            resultado = df(u)
            self._add(
                "Derivada básica",
                f"d/dx[{f}] = {resultado}",
                f"Regra básica: {texto_regra}.",
            )
            return resultado

        # Regra da cadeia: (f(u))' = f'(u)·u'
        self._add(
            "Regra da cadeia",
            f"d/dx[{f}]",
            f"(f(u))' = f'(u)·u', com u = {u}. Aplicamos {texto_regra} sobre u.",
        )
        du = self.derivar(u)
        resultado = df(u) * du
        self._add(
            "Substituição na regra da cadeia",
            f"({df(u)})*({du})",
            "Multiplicamos a derivada da função externa pela derivada da interna.",
        )
        return resultado


def derivada_passo_a_passo(expr: sp.Expr, x: sp.Symbol):
    """Retorna (resultado, passos). Os passos só são devolvidos se baterem com o SymPy."""
    gerador = GeradorPassos(x)
    resultado = gerador.derivar(expr)
    direto = sp.diff(expr, x)

    if sp.simplify(resultado - direto) != 0:
        return direto, []

    return resultado, gerador.passos


def passos_algebra(expr: sp.Expr, resultado: sp.Expr) -> list[dict]:
    if expr == resultado:
        return []
    return [
        _passo(
            "Simplificação",
            f"{expr} = {resultado}",
            "Aplicamos simplificações algébricas: fatoração, cancelamento e agrupamento de termos semelhantes.",
        )
    ]