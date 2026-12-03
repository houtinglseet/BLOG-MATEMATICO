const entrada = {
    contenido: `
# Matrices I

## 1. Definición
- **Qué es:** Es un arreglo rectangular de números ordenados en **m renglones (filas)** y **n columnas**, lo que define su orden como m × n.
- **Notación:** Una entrada aᵢⱼ representa el elemento ubicado en el renglón i y la columna j.
- **Ejemplo:** Una matriz de 2 × 3 tiene 2 renglones y 3 columnas; el elemento en el renglón 2, columna 3 es 6:

\`\`\`text
[ 1   2   3 ]
[ 4   5   6 ]
\`\`\`

---

## 2. Tipos de matrices
- **Matriz fila / renglón:** Tiene un solo renglón (orden 1 × n).
- **Matriz columna:** Tiene una sola columna (orden m × 1).
- **Matriz nula / cero:** Todas sus entradas son 0.
- **Matriz cuadrada:** Tiene la misma cantidad de renglones y columnas (orden n × n).
- **Matriz diagonal:** Es cuadrada y todos los elementos fuera de la diagonal principal son 0.
- **Matriz identidad (I):** Es diagonal y todos los elementos de su diagonal principal son 1.

---

## 3. Suma y resta
- **Condición:** Solo se pueden sumar o restar matrices que tengan **exactamente el mismo orden** (m × n).
- **Procedimiento:** Se suma o resta cada elemento con su posición correspondiente (mismo renglón y misma columna).
- **Ejemplo resuelto:** Sumar las dos matrices:

\`\`\`text
  [ 2   4 ]     [ 5   1 ]     [ 7   5 ]
  [ 1   3 ]  +  [ 3   2 ]  =  [ 4   5 ]
\`\`\`

---

## 4. Multiplicación escalar
- **Procedimiento:** Se multiplica un número real **k** (escalar) por **cada** entrada de la matriz.
- **Ejemplo resuelto:** Con k = 2:

\`\`\`text
      [ 3  -1 ]     [  6  -2 ]
  2 · [ 0   4 ]  =  [  0   8 ]
\`\`\`

---

## 5. Multiplicación matricial
- **Condición:** Para calcular A · B, el número de **columnas de A** debe ser igual al número de **renglones de B**. Si A es de m × p y B es de p × n, el resultado tendrá orden **m × n**.
- **Procedimiento:** Cada entrada se obtiene multiplicando término a término un renglón de A por una columna de B y sumando esos productos.
- **Ejemplo resuelto:**

\`\`\`text
  [ 1   2 ] · [ 2   0 ] = [  4  10 ]
  [ 3   4 ]   [ 1   5 ]   [ 10  20 ]
\`\`\`
  - Renglón 1 · Columna 1: (1)(2) + (2)(1) = 4
  - Renglón 1 · Columna 2: (1)(0) + (2)(5) = 10
  - Renglón 2 · Columna 1: (3)(2) + (4)(1) = 10
  - Renglón 2 · Columna 2: (3)(0) + (4)(5) = 20
- **Nota:** En general, A · B ≠ B · A.

---

## 6. Transpuesta (Aᵀ)
- **Procedimiento:** Se intercambian los renglones por las columnas. Si A es de orden m × n, su transpuesta Aᵀ es de orden n × m.
- **Ejemplo resuelto:**

\`\`\`text
      [ 1   2   3 ]          [ 1   4 ]
  A = [ 4   5   6 ]  =>  Aᵀ = [ 2   5 ]
                             [ 3   6 ]
\`\`\`

---

## 7. Inversa (2×2)
- **Condición:** Solo aplica a matrices cuadradas (aquí de 2 × 2) cuyo determinante **ad - bc** sea distinto de 0.
- **Fórmula:** Si la matriz es:

\`\`\`text
  [ a   b ]          1       [  d  -b ]
  [ c   d ]  =>  --------- · [ -c   a ]
                 ad - bc
\`\`\`

- **Ejemplo resuelto:** Para la matriz con entradas 4, 7, 2 y 6:
  - Determinante: (4)(6) - (7)(2) = 24 - 14 = 10
  - Inversa:

\`\`\`text
  1    [  6  -7 ]     [  0.6  -0.7 ]
  -- · [ -2   4 ]  =  [ -0.2   0.4 ]
  10
\`\`\`
`
};