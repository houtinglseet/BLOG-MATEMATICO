const entrada = {
    contenido: `
# Matrices II

## 1. Determinantes
- **Qué es:** Es un número real único asociado exclusivamente a una **matriz cuadrada** (orden n × n). Se denota como **det(A)** o **|A|**.
- **Para qué sirve:** Permite saber si una matriz tiene inversa (si det(A) ≠ 0), resolver sistemas de ecuaciones lineales (regla de Cramer) y calcular áreas o volúmenes geométricos.
- **Propiedades básicas:**
  - Si un renglón o columna es todo de ceros, entonces det(A) = 0.
  - Si dos renglones o columnas son iguales o proporcionales, entonces det(A) = 0.
  - Si se intercambian dos renglones (o columnas), el determinante cambia de signo.
  - El determinante de la matriz identidad siempre es 1: det(I) = 1.

---

## 2. Determinantes de 2×2
- **Fórmula:** Para una matriz de 2 × 2, se multiplica la diagonal principal y se resta el producto de la diagonal secundaria:

\`\`\`text
  | a   b |
  | c   d |  =  (a · d) - (b · c)
\`\`\`

- **Ejemplo resuelto:**
  Calcular el determinante de:

\`\`\`text
  A = [ 4   3 ]
      [ 2   5 ]
\`\`\`
  - Diagonal principal: (4)(5) = 20
  - Diagonal secundaria: (3)(2) = 6
  - Resultado: det(A) = 20 - 6 = **14**

---

## 3. Determinantes de 3×3 (Regla de Sarrus)
- **Cómo funciona:** Solo aplica a matrices de **3 × 3**. Se copian las primeras dos columnas a la derecha de la matriz (o los primeros dos renglones abajo).
- **Procedimiento:**
  1. Se suman los productos de las tres diagonales que bajan de izquierda a derecha.
  2. Se suman los productos de las tres diagonales que suben de izquierda a derecha.
  3. Se resta el segundo total al primero: **det(A) = (Suma diagonales hacia abajo) - (Suma diagonales hacia arriba)**.
- **Ejemplo resuelto:**
  Calcular el determinante de:

\`\`\`text
      [ 2   1   3 ]
  A = [ 0   4   1 ]
      [ 2   1   2 ]
\`\`\`
  - **Extendiendo columnas:**
\`\`\`text
  | 2   1   3 |  2   1
  | 0   4   1 |  0   4
  | 2   1   2 |  2   1
\`\`\`
  - **Diagonales hacia abajo (+):**
    - (2)(4)(2) = 16
    - (1)(1)(2) = 2
    - (3)(0)(1) = 0
    - Suma 1 = 16 + 2 + 0 = **18**
  - **Diagonales hacia arriba (-):**
    - (2)(4)(3) = 24
    - (1)(1)(2) = 2
    - (2)(0)(1) = 0
    - Suma 2 = 24 + 2 + 0 = **26**
  - **Resultado:** det(A) = 18 - 26 = **-8**

---

## 4. Cofactores (n×n)
- **Qué son:** Permiten calcular el determinante de matrices cuadradas de **cualquier orden n × n** (3 × 3, 4 × 4, etc.) reduciendo el problema a determinantes más pequeños.
- **Elementos clave:**
  - **Menor (Mᵢⱼ):** Es el determinante de la submatriz que resulta al eliminar el renglón i y la columna j.
  - **Cofactor (Cᵢⱼ):** Es el menor multiplicado por su signo de posición: **Cᵢⱼ = (-1)^(i+j) · Mᵢⱼ**.
  - **Patrón de signos (tablero de ajedrez):**
\`\`\`text
  [ +   -   +   - ... ]
  [ -   +   -   + ... ]
  [ +   -   +   - ... ]
\`\`\`
- **Procedimiento:** Se elige cualquier renglón o columna (conviene elegir el que tenga más ceros) y se multiplica cada elemento por su cofactor correspondiente, sumando todos los resultados.
- **Ejemplo resuelto (desarrollando por el renglón 1):**
  Calcular el determinante de:

\`\`\`text
      [ 3   0   2 ]
  A = [ 1   4   5 ]
      [ 2   1   6 ]
\`\`\`
  - **Elemento a₁₁ = 3 (signo +):**
    Eliminamos renglón 1 y columna 1:
    C₁₁ = + [ (4)(6) - (5)(1) ] = +(24 - 5) = 19
  - **Elemento a₁₂ = 0 (signo -):**
    Como el elemento es 0, su aporte es 0 · C₁₂ = 0.
  - **Elemento a₁₃ = 2 (signo +):**
    Eliminamos renglón 1 y columna 3:
    C₁₃ = + [ (1)(1) - (4)(2) ] = +(1 - 8) = -7
  - **Suma final:**
    det(A) = 3(19) + 0 + 2(-7) = 57 - 14 = **43**
`
};