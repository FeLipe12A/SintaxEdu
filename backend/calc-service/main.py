from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import sympy as sp
from sympy.parsing.sympy_parser import (
    parse_expr,
    standard_transformations,
    implicit_multiplication_application,
    convert_xor,
)

from passos import derivada_passo_a_passo, passos_algebra

app = FastAPI(title="SintaxEdu Calc Service")

TRANSFORMATIONS = standard_transformations + (
    implicit_multiplication_application,
    convert_xor,
)

SUBSTITUICOES = {"×": "*", "÷": "/", "−": "-", "π": "pi", "√": "sqrt", "∞": "oo"}


class Requisicao(BaseModel):
    operacao: str
    expressao: str
    variavel: str = "x"
    ponto: str | None = None
    direcao: str = "+"


def normalizar(texto: str) -> str:
    for antigo, novo in SUBSTITUICOES.items():
        texto = texto.replace(antigo, novo)
    return texto.strip()


@app.post("/calcular")
def calcular(req: Requisicao):
    simbolo = sp.Symbol(req.variavel)
    passos: list[dict] = []

    try:
        expr = parse_expr(
            normalizar(req.expressao),
            local_dict={req.variavel: simbolo},
            transformations=TRANSFORMATIONS,
        )

        if req.operacao == "derivada":
            resultado, passos = derivada_passo_a_passo(expr, simbolo)

        elif req.operacao == "integral":
            # Passos de integração ainda não implementados
            resultado = sp.integrate(expr, simbolo)

        elif req.operacao == "limite":
            if req.ponto is None:
                raise HTTPException(400, "Informe o ponto do limite")
            ponto = sp.sympify(normalizar(req.ponto))
            resultado = sp.limit(expr, simbolo, ponto, req.direcao)

        elif req.operacao == "algebra":
            resultado = sp.simplify(expr)
            passos = passos_algebra(expr, resultado)

        else:
            raise HTTPException(400, "Operação inválida")

    except HTTPException:
        raise
    except Exception:
        raise HTTPException(422, "Expressão inválida ou não suportada")

    return {
        "expressaoLatex": sp.latex(expr),
        "resultadoTexto": str(resultado),
        "resultadoLatex": sp.latex(resultado),
        "passos": passos,
    }