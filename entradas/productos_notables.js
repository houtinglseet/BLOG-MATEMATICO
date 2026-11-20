const entrada = {
    titulo: "Productos Notables",
    fecha: "2026-10-13",
    fondo: "mi.jpg", 
    contenido: `
                <h2>Productos notables</h2>
        <p>Son multiplicaciones de polinomios (principalmente binomios) que cumplen con reglas fijas. Al memorizar sus estructuras o algoritmos, puedes escribir el resultado directamente por simple inspección, sin necesidad de multiplicar término por término.</p>

        <h3>Binomio al cuadrado</h3>
        <p>Es el producto de un binomio multiplicado por sí mismo: <code>(a ± b)² = a² ± 2ab + b²</code>.</p>
        <ul>
            <li><strong>1.</strong> Eleva el primer término al cuadrado (<code>a²</code>).</li>
            <li><strong>2.</strong> Suma o resta el doble del producto del primer término por el segundo (<code>± 2ab</code>).</li>
            <li><strong>3.</strong> Suma el segundo término al cuadrado (<code>+b²</code>). <em>(Este último siempre queda positivo)</em>.</li>
        </ul>

        <h3>Binomio al cubo</h3>
        <p>Es el resultado de elevar un binomio a la tercera potencia: <code>(a ± b)³ = a³ ± 3a²b + 3ab² ± b³</code>.</p>
        <ul>
            <li><strong>1.</strong> Eleva el primer término al cubo (<code>a³</code>).</li>
            <li><strong>2.</strong> Suma o resta el triple del cuadrado del primero por el segundo (<code>± 3a²b</code>).</li>
            <li><strong>3.</strong> Suma el triple del primero por el cuadrado del segundo (<code>+3ab²</code>).</li>
            <li><strong>4.</strong> Suma o resta el segundo término al cubo (<code>± b³</code>).</li>
        </ul>
        <p><em>Nota sobre los signos: Si el binomio es una resta (a - b)³, los signos van alternados: +, -, +, -.</em></p>

        <h3>Binomios con término común</h3>
        <p>Ocurre al multiplicar dos binomios que comparten exactamente un término: <code>(x + a)(x + b) = x² + (a + b)x + ab</code>.</p>
        <ul>
            <li><strong>1.</strong> Eleva al cuadrado el término común (<code>x²</code>).</li>
            <li><strong>2.</strong> Suma algebraicamente los dos términos no comunes y multiplícalos por el término común (<code>(a+b)x</code>).</li>
            <li><strong>3.</strong> Multiplica los dos términos no comunes entre sí (<code>+ab</code>), cuidando las leyes de los signos.</li>
        </ul>

        <h3>Binomios conjugados</h3>
        <p>Tienen los mismos términos, pero uno suma y el otro resta: <code>(a + b)(a - b) = a² - b²</code>. El resultado se conoce como <em>Diferencia de Cuadrados</em>.</p>
        <ul>
            <li><strong>1.</strong> Eleva el primer término al cuadrado (<code>a²</code>).</li>
            <li><strong>2.</strong> Réstale el cuadrado del segundo término (<code>-b²</code>).</li>
        </ul>
        <p><em>¿Por qué sucede? Los términos del medio (+ab y -ab) tienen el mismo valor pero signos opuestos, por lo que se cancelan mutuamente.</em></p>
    `
};