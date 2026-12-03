const entrada = {
    contenido: `
# Matrices IV

## 1. Matriz inversa (n×n)
- **Condición:** Una matriz cuadrada **A** de orden n × n tiene inversa **A⁻¹** si y solo si su determinante es distinto de cero (**det(A) ≠ 0**). Se cumple que **A · A⁻¹ = A⁻¹ · A = I**.
- **Método de Gauss-Jordan para hallar A⁻¹:**
  1. Se coloca la matriz **A** a la izquierda y la matriz identidad **I** del mismo orden a la derecha: **[ A | I ]**.
  2. Se aplican operaciones elementales de renglón hasta que la parte izquierda se convierta en la identidad **I**.
  3. La matriz que queda a la derecha es **A⁻¹**: **[ I | A⁻¹ ]**.
- **Ejemplo resuelto (2×2 por Gauss-Jordan):**
  Hallar la inversa de:

\`\`\`text
  A = [ 2   1 ]
      [ 5   3 ]
\`\`\`
  - **Paso 1 — Plantear [ A | I ]:**
\`\`\`text
  [ 2   1 | 1   0 ]
  [ 5   3 | 0   1 ]
\`\`\`
  - **Paso 2 — Hacer 1 el primer pivote (½ R₁ → R₁):**
\`\`\`text
  [ 1   0.5 |  0.5   0 ]
  [ 5   3   |  0     1 ]
\`\`\`
  - **Paso 3 — Hacer 0 debajo del primer pivote (R₂ - 5R₁ → R₂):**
\`\`\`text
  [ 1   0.5 |  0.5    0 ]
  [ 0   0.5 | -2.5    1 ]
\`\`\`
  - **Paso 4 — Hacer 1 el segundo pivote (2 R₂ → R₂):**
\`\`\`text
  [ 1   0.5 |  0.5   0 ]
  [ 0   1   | -5     2 ]
\`\`\`
  - **Paso 5 — Hacer 0 arriba del segundo pivote (R₁ - 0.5R₂ → R₁):**
\`\`\`text
  [ 1   0 |  3   -1 ]
  [ 0   1 | -5    2 ]
\`\`\`
  - **Resultado:**

\`\`\`text
  A⁻¹ = [  3   -1 ]
        [ -5    2 ]
\`\`\`
  - **Comprobación rápida:** det(A) = (2)(3) - (1)(5) = 6 - 5 = 1, y aplicando la fórmula directa de 2×2 se obtiene exactamente el mismo resultado.

---

## 2. Regla de Cramer
- **Para qué sirve:** Resuelve sistemas de **n ecuaciones lineales con n incógnitas** mediante determinantes, siempre que el determinante de la matriz de coeficientes **Δ ≠ 0**.
- **Procedimiento:**
  1. Se calcula el determinante principal **Δ = det(A)** de la matriz de coeficientes.
  2. Para cada incógnita **xᵢ**, se forma una matriz **Aᵢ** reemplazando la columna i de **A** por la columna de términos independientes **B**, y se calcula **Δᵢ = det(Aᵢ)**.
  3. Cada incógnita se obtiene con: **xᵢ = Δᵢ / Δ**.
- **Ejemplo resuelto:**
  Resolver el sistema:

\`\`\`text
   2x +  y = 5
   4x + 3y = 11
\`\`\`
  - **Determinante principal (Δ):**
\`\`\`text
  Δ = | 2   1 | = (2)(3) - (1)(4) = 6 - 4 = 2
      | 4   3 |
\`\`\`
  - **Determinante para x (Δₓ):**
\`\`\`text
  Δₓ = |  5   1 | = (5)(3) - (1)(11) = 15 - 11 = 4
       | 11   3 |
\`\`\`
  - **Determinante para y (Δᵧ):**
\`\`\`text
  Δᵧ = | 2    5 | = (2)(11) - (5)(4) = 22 - 20 = 2
       | 4   11 |
\`\`\`
  - **Soluciones:**
    - **x = Δₓ / Δ = 4 / 2 = 2**
    - **y = Δᵧ / Δ = 2 / 2 = 1**

---

## 3. Ecuaciones cuadráticas
- **Forma general:** Una ecuación cuadrática en una variable es de la forma:
  **ax² + bx + c = 0** (con **a ≠ 0**).
- **Métodos principales de solución:**
  - **Factorización:** Expresar el cuadrático como producto de dos factores e igualar cada factor a cero.
  - **Fórmula general:**
    **x = (-b ± √(b² - 4ac)) / (2a)**
  - **Discriminante (D = b² - 4ac):**
    - Si **D > 0**: dos soluciones reales distintas.
    - Si **D = 0**: una solución real doble.
    - Si **D < 0**: sin soluciones reales (soluciones complejas).
- **Ejemplo resuelto:**
  Resolver **x² - 5x + 6 = 0**:
  - Por factorización: (x - 2)(x - 3) = 0  =>  **x₁ = 2**, **x₂ = 3**.
  - Con fórmula general (a = 1, b = -5, c = 6):
    Discriminante: (-5)² - 4(1)(6) = 25 - 24 = 1.
    x = (5 ± √1) / 2  =>  **x₁ = 3**, **x₂ = 2**.

---

## 4. Ecuaciones matriciales
- **Qué son:** Son ecuaciones donde la incógnita es una **matriz X** (por ejemplo, **A · X = B**, **X · A = B**, o **A · X + C = D**).
- **Regla fundamental:** Como la multiplicación de matrices **no es conmutativa**, el orden al multiplicar por **A⁻¹** debe respetarse:
  - Si **A · X = B** (A está a la izquierda de X), multiplicamos por **A⁻¹** a la **izquierda** en ambos lados:
    **X = A⁻¹ · B**
  - Si **X · A = B** (A está a la derecha de X), multiplicamos por **A⁻¹** a la **derecha** en ambos lados:
    **X = B · A⁻¹**
- **Ejemplo resuelto:**
  Resolver **A · X = B** si:

\`\`\`text
  A = [ 2   1 ]       B = [ 5  ]
      [ 5   3 ]           [ 11 ]
\`\`\`
  - De la sección 1 ya sabemos que:
\`\`\`text
  A⁻¹ = [  3   -1 ]
        [ -5    2 ]
\`\`\`
  - Calculamos **X = A⁻¹ · B**:
\`\`\`text
  X = [  3   -1 ] · [  5 ] = [  3(5) + (-1)(11) ] = [  15 - 11 ] = [  4 ]
      [ -5    2 ]   [ 11 ]   [ -5(5) +  2(11) ]   [ -25 + 22 ]   [ -3 ]
\`\`\`
  - **Solución:** **x = 4** y **y = -3** (en forma de vector columna **[ 4, -3 ]ᵀ**).
`
};