const entrada = {
    contenido: `
# Matrices III

## 1. Sistemas de ecuaciones lineales
- **Qué es:** Es un conjunto de dos o más ecuaciones lineales con varias incógnitas que deben cumplirse simultáneamente.
- **Representación matricial:** Todo sistema lineal se puede escribir de la forma **A · X = B**, donde:
  - **A** es la matriz de coeficientes.
  - **X** es el vector columna de incógnitas.
  - **B** es el vector columna de términos independientes.
- **Tipos de solución:**
  - **Sistema compatible determinado:** Tiene una única solución.
  - **Sistema compatible indeterminado:** Tiene infinitas soluciones.
  - **Sistema incompatible:** No tiene solución (aparece una inconsistencia como 0 = 5).

---

## 2. Matriz expandida (aumentada)
- **Qué es:** Es la matriz que resulta de unir la matriz de coeficientes **A** con la columna de términos independientes **B**, separadas por una línea vertical: **[ A | B ]**.
- **Para qué sirve:** Permite resolver el sistema aplicando operaciones elementales sobre los renglones sin tener que escribir las variables en cada paso.
- **Operaciones elementales permitidas:**
  1. Intercambiar dos renglones (Rᵢ ↔ Rⱼ).
  2. Multiplicar un renglón por una constante distinta de cero (k · Rᵢ → Rᵢ).
  3. Sumar a un renglón un múltiplo de otro renglón (Rᵢ + k · Rⱼ → Rᵢ).
- **Ejemplo:**
  Dado el sistema:

\`\`\`text
  2x +  y = 5
  4x - 3y = 5
\`\`\`
  Su matriz expandida es:

\`\`\`text
  [ 2   1 | 5 ]
  [ 4  -3 | 5 ]
\`\`\`

---

## 3. Método de Gauss (Eliminación Gaussiana)
- **Objetivo:** Transformar la matriz expandida en una matriz **escalonada** (ceros debajo de la diagonal principal) mediante operaciones elementales, y después despejar las incógnitas mediante **sustitución hacia atrás**.
- **Ejemplo resuelto:**
  Resolver el sistema:

\`\`\`text
   x + 2y = 5
  3x + 4y = 11
\`\`\`
  - **Paso 1 — Escribir la matriz expandida:**
\`\`\`text
  [ 1   2 |  5 ]
  [ 3   4 | 11 ]
\`\`\`
  - **Paso 2 — Hacer cero debajo del pivote (R₂ - 3R₁ → R₂):**
    - R₂: [ 3, 4 | 11 ] - 3 · [ 1, 2 | 5 ] = [ 0, -2 | -4 ]
\`\`\`text
  [ 1   2 |  5 ]
  [ 0  -2 | -4 ]
\`\`\`
  - **Paso 3 — Sustitución hacia atrás:**
    - Del segundo renglón: -2y = -4  =>  **y = 2**
    - Sustituyendo en el primer renglón: x + 2(2) = 5  =>  x + 4 = 5  =>  **x = 1**
  - **Comprobación:**
    - 1 + 2(2) = 5 (correcto)
    - 3(1) + 4(2) = 11 (correcto)

---

## 4. Método de Gauss-Jordan
- **Objetivo:** Llevar la matriz expandida hasta la forma **escalonada reducida** (unos en la diagonal principal y ceros tanto **debajo** como **encima** de cada pivote), de modo que las soluciones se lean directamente sin necesidad de sustituir hacia atrás.
- **Ejemplo resuelto (continuando el sistema anterior):**
  Partimos de la matriz escalonada:

\`\`\`text
  [ 1   2 |  5 ]
  [ 0  -2 | -4 ]
\`\`\`
  - **Paso 1 — Convertir el segundo pivote en 1 (R₂ / -2 → R₂):**
\`\`\`text
  [ 1   2 | 5 ]
  [ 0   1 | 2 ]
\`\`\`
  - **Paso 2 — Hacer cero arriba del segundo pivote (R₁ - 2R₂ → R₁):**
    - R₁: [ 1, 2 | 5 ] - 2 · [ 0, 1 | 2 ] = [ 1, 0 | 1 ]
\`\`\`text
  [ 1   0 | 1 ]
  [ 0   1 | 2 ]
\`\`\`
  - **Resultado directo:**
    - **x = 1**
    - **y = 2**
`
};