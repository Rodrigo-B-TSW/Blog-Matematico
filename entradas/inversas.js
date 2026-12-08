contenidoEntrada = `
<style>
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&family=Quicksand:wght@500;700&display=swap');

    .se {
        --oceano: #0b3c5d;
        --azul: #1d7fb8;
        --aqua: #1fb6c9;
        --espuma: #e8f6fa;
        --borde: #cfe9f1;
        --coral: #ff8a73;
        font-family: 'Nunito', Arial, sans-serif;
        color: #1c3b4f;
        line-height: 1.6;
    }

    .se h2, .se h3, .se .se-head {
        font-family: 'Quicksand', 'Nunito', sans-serif;
    }

    .se h2 {
        color: var(--oceano);
        margin-bottom: 4px;
    }

    .se h3 {
        color: var(--azul);
        margin: 18px 0 6px;
        font-size: 16px;
    }

    .se p {
        background: none;
        padding: 0;
        margin: 6px 0;
        font-size: 15px;
    }

    .se .se-intro {
        color: #4d6a7c;
    }

    .se .se-acciones {
        margin: 12px 0 16px;
    }

    .se .se-link {
        background: none;
        border: none;
        color: var(--azul);
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        padding: 0;
        margin-right: 14px;
    }

    .se .se-link:hover {
        color: var(--aqua);
        text-decoration: underline;
    }

    /* Tarjetas desplegables */

    .se .se-card {
        border: 1px solid var(--borde);
        border-radius: 10px;
        margin-bottom: 12px;
        overflow: hidden;
        background: #fff;
    }

    .se .se-head {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 12px;
        background: var(--espuma);
        border: none;
        padding: 12px 16px;
        font-size: 17px;
        font-weight: 700;
        color: var(--oceano);
        cursor: pointer;
        text-align: left;
    }

    .se .se-head:hover {
        background: #d6eff6;
    }

    .se .se-num {
        background: var(--azul);
        color: #fff;
        border-radius: 50%;
        width: 26px;
        height: 26px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        flex-shrink: 0;
    }

    .se .se-flecha {
        margin-left: auto;
        transition: transform 0.25s;
        color: var(--aqua);
    }

    .se .se-card.abierto .se-flecha {
        transform: rotate(180deg);
    }

    .se .se-body {
        display: none;
        padding: 6px 18px 18px;
    }

    .se .se-card.abierto .se-body {
        display: block;
    }

    /* Fórmulas destacadas */

    .se .se-formula {
        background: var(--espuma);
        border-left: 4px solid var(--aqua);
        border-radius: 4px;
        padding: 10px 14px;
        margin: 10px 0;
        font-size: 18px;
        font-weight: 700;
        color: var(--oceano);
        overflow-x: auto;
    }

    .se .se-regla {
        padding-left: 20px;
        margin: 6px 0;
        font-size: 15px;
    }

    .se .se-error {
        border-left: 4px solid var(--coral);
        background: #fff4f1;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 14px;
        margin: 10px 0;
    }

    /* Representación de matrices */

    .se .se-operacion {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        margin: 14px 0;
        font-size: 17px;
        font-weight: 700;
        color: var(--oceano);
    }

    .se .se-matriz {
        display: inline-grid;
        border-left: 2px solid var(--oceano);
        border-right: 2px solid var(--oceano);
        border-radius: 4px;
        padding: 6px 10px;
        width: max-content;
        vertical-align: middle;
    }

    .se .se-determinante {
        border-radius: 0;
    }

    .se .se-celda {
        min-width: 34px;
        text-align: center;
        padding: 4px 8px;
    }

    .se .se-destacado {
        background: #c5edf4;
        color: var(--azul);
        font-weight: 700;
    }

    .se .se-positivo {
        color: #1a8a6a;
        font-weight: 700;
    }

    .se .se-negativo {
        color: #d65b45;
        font-weight: 700;
    }

    .se .se-aumentada {
        border-left: 2px solid var(--aqua);
        background: var(--espuma);
    }

    /* Fracciones */

    .se .se-fraccion {
        display: inline-flex;
        flex-direction: column;
        align-items: stretch;
        text-align: center;
        vertical-align: middle;
        margin: 4px 6px;
    }

    .se .se-numerador {
        border-bottom: 1.5px solid var(--oceano);
        padding: 2px 6px;
    }

    .se .se-denominador {
        padding: 2px 6px;
    }

    /* Procedimientos */

    .se .se-paso {
        background: #f7fbfd;
        border: 1px solid var(--borde);
        border-radius: 8px;
        padding: 10px 14px;
        margin: 10px 0;
        overflow-x: auto;
    }

    .se .se-etiqueta {
        color: var(--azul);
        font-weight: 700;
    }

    .se .se-ok {
        color: #1a8a6a;
        font-weight: 700;
    }

    /* Gráficas */

    .se .se-grafica {
        display: block;
        width: 100%;
        max-width: 440px;
        margin: 12px auto;
        background: #f7fbfd;
        border: 1px solid var(--borde);
        border-radius: 8px;
    }

    .se .se-leyenda {
        display: flex;
        flex-wrap: wrap;
        gap: 15px;
        font-size: 13px;
        margin: 8px 0;
        justify-content: center;
    }

    /* Tabla comparativa */

    .se .se-tabla-contenedor {
        overflow-x: auto;
    }

    .se .se-tabla {
        width: 100%;
        border-collapse: collapse;
        margin: 14px 0;
        font-size: 14px;
    }

    .se .se-tabla th {
        background: var(--espuma);
        color: var(--oceano);
        padding: 10px;
        text-align: left;
        border: 1px solid var(--borde);
    }

    .se .se-tabla td {
        padding: 10px;
        border: 1px solid var(--borde);
        vertical-align: top;
    }

    /* Mini calculadoras */

    .se .se-calc {
        border: 1px dashed var(--aqua);
        border-radius: 8px;
        padding: 12px 14px;
        margin-top: 14px;
    }

    .se .se-calc strong {
        color: var(--azul);
    }

    .se .se-pista {
        display: block;
        font-size: 13px;
        color: #4d6a7c;
        margin: 4px 0 8px;
    }

    .se .se-entradas {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        margin: 10px 0;
    }

    .se .se-calc textarea,
    .se .se-calc input {
        padding: 6px 8px;
        border: 1px solid var(--borde);
        border-radius: 6px;
        font-family: inherit;
        font-size: 15px;
        color: var(--oceano);
        background: #fff;
    }

    .se .se-calc textarea {
        display: block;
        width: 170px;
        max-width: 100%;
        height: 85px;
        margin: 6px 0;
        resize: vertical;
    }

    .se .se-calc input {
        width: 65px;
        margin: 4px;
    }

    .se .se-calc textarea:focus,
    .se .se-calc input:focus {
        outline: 2px solid var(--aqua);
    }

    .se .se-btn {
        background: var(--azul);
        color: #fff;
        border: none;
        border-radius: 6px;
        padding: 6px 14px;
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        margin-top: 6px;
    }

    .se .se-btn:hover {
        background: var(--aqua);
    }

    .se .se-resultado {
        margin-top: 10px;
        font-size: 15px;
        color: var(--oceano);
        overflow-x: auto;
    }
</style>

<section class="se">

    <h2>Sistemas de ecuaciones: Cramer, cuadráticas e inversas</h2>

    <p class="se-intro">
        Los sistemas de ecuaciones permiten encontrar valores
        desconocidos que satisfacen simultáneamente varias
        igualdades. Existen diferentes métodos algebraicos
        para resolverlos, como la regla de Cramer y el uso
        de matrices inversas. También estudiaremos las
        ecuaciones cuadráticas y su aplicación en sistemas
        no lineales.
    </p>

    <div class="se-acciones">

        <button class="se-link" onclick="seTodo(true)">
            ＋ Abrir todo
        </button>

        <button class="se-link" onclick="seTodo(false)">
            － Cerrar todo
        </button>

    </div>


    <!-- 1. Sistemas de ecuaciones lineales -->

    <div class="se-card abierto" id="se-c1">

        <button class="se-head" onclick="seToggle('se-c1')">
            <span class="se-num">1</span>
            Sistemas de ecuaciones lineales
            <span class="se-flecha">▾</span>
        </button>

        <div class="se-body">

            <p>
                Un sistema de ecuaciones lineales es un
                conjunto de dos o más ecuaciones en las
                que las incógnitas tienen exponente uno
                y no se multiplican entre sí.
            </p>

            <h3>Forma general de un sistema 2 × 2</h3>

            <div class="se-formula">

                ax + by = e<br>
                cx + dy = f

            </div>

            <h3>Elementos</h3>

            <ul class="se-regla">

                <li>
                    <strong>Incógnitas:</strong>
                    valores desconocidos, como x y y.
                </li>

                <li>
                    <strong>Coeficientes:</strong>
                    números que multiplican las incógnitas.
                </li>

                <li>
                    <strong>Términos independientes:</strong>
                    valores que no contienen incógnitas.
                </li>

                <li>
                    <strong>Solución:</strong>
                    conjunto de valores que satisface
                    todas las ecuaciones.
                </li>

            </ul>

            <h3>Representación matricial</h3>

            <div class="se-formula">
                AX = B
            </div>

            <p>Consideremos el siguiente sistema:</p>

            <div class="se-paso">

                <p>2x + y = 5</p>
                <p>x − y = 1</p>

            </div>

            <div class="se-operacion">

                ${seDibujar([[2, 1], [1, -1]])}

                ${seDibujar([['x'], ['y']])}

                =

                ${seDibujar([[5], [1]])}

            </div>

            <ul class="se-regla">

                <li>
                    A: matriz de coeficientes.
                </li>

                <li>
                    X: vector de incógnitas.
                </li>

                <li>
                    B: vector de términos independientes.
                </li>

            </ul>

            <h3>Interpretación gráfica</h3>

            <p>
                Cada ecuación lineal de dos incógnitas
                representa una recta. La solución del
                sistema corresponde al punto donde
                ambas rectas se intersectan.
            </p>

            ${seGraficaLineal()}

            <div class="se-leyenda">

                <span style="color:#1d7fb8">
                    ━ 2x + y = 5
                </span>

                <span style="color:#d65b45">
                    ━ x − y = 1
                </span>

            </div>

            <div class="se-formula">
                Solución: x = 2, y = 1
            </div>

            <h3>Tipos de soluciones</h3>

            <ul class="se-regla">

                <li>
                    <strong>Solución única:</strong>
                    las rectas se intersectan en un punto.
                </li>

                <li>
                    <strong>Infinitas soluciones:</strong>
                    las rectas coinciden.
                </li>

                <li>
                    <strong>Sin solución:</strong>
                    las rectas son paralelas y distintas.
                </li>

            </ul>

            <div class="se-error">
                Error común: resolver una sola ecuación
                no garantiza que los valores encontrados
                satisfagan las demás ecuaciones del sistema.
            </div>

        </div>
    </div>


    <!-- 2. Regla de Cramer -->

    <div class="se-card" id="se-c2">

        <button class="se-head" onclick="seToggle('se-c2')">
            <span class="se-num">2</span>
            Regla de Cramer
            <span class="se-flecha">▾</span>
        </button>

        <div class="se-body">

            <p>
                La regla de Cramer es un método que utiliza
                determinantes para resolver sistemas de
                ecuaciones lineales con la misma cantidad
                de ecuaciones e incógnitas.
            </p>

            <p>
                Para utilizar este método, el determinante
                de la matriz de coeficientes debe ser
                distinto de cero.
            </p>

            <div class="se-formula">

                D = det(A) ≠ 0

            </div>

            <h3>Fórmula general</h3>

            <div class="se-formula">

                x<sub>i</sub> =

                ${seFraccion('D<sub>i</sub>', 'D')}

            </div>

            <ul class="se-regla">

                <li>
                    <strong>D:</strong>
                    determinante de la matriz de coeficientes.
                </li>

                <li>
                    <strong>D<sub>i</sub>:</strong>
                    determinante obtenido al sustituir
                    la columna de la incógnita correspondiente
                    por los términos independientes.
                </li>

            </ul>

            <h3>Regla</h3>

            <ol class="se-regla">

                <li>
                    Construir la matriz de coeficientes A.
                </li>

                <li>
                    Calcular su determinante D.
                </li>

                <li>
                    Sustituir la columna de la primera
                    incógnita por el vector B.
                </li>

                <li>
                    Calcular el determinante de la nueva matriz.
                </li>

                <li>
                    Repetir el procedimiento para cada incógnita.
                </li>

                <li>
                    Dividir cada determinante obtenido entre D.
                </li>

            </ol>

            <h3>Ejemplo de un sistema 2 × 2</h3>

            <div class="se-paso">

                <p>2x + y = 5</p>
                <p>x − y = 1</p>

            </div>

            <h3>Paso 1. Determinante principal</h3>

            <div class="se-operacion">

                D =

                ${seDibujar([[2, 1], [1, -1]], -1, true)}

            </div>

            <div class="se-paso">

                <p>D = (2)(−1) − (1)(1)</p>
                <p>D = −2 − 1</p>
                <p><strong>D = −3</strong></p>

            </div>

            <h3>Paso 2. Determinante de x</h3>

            <p>
                Sustituimos la primera columna por
                los términos independientes.
            </p>

            <div class="se-operacion">

                D<sub>x</sub> =

                ${seDibujar([[5, 1], [1, -1]], 0, true)}

            </div>

            <div class="se-paso">

                <p>D<sub>x</sub> = (5)(−1) − (1)(1)</p>
                <p>D<sub>x</sub> = −5 − 1</p>
                <p><strong>D<sub>x</sub> = −6</strong></p>

            </div>

            <h3>Paso 3. Determinante de y</h3>

            <p>
                Sustituimos la segunda columna por
                los términos independientes.
            </p>

            <div class="se-operacion">

                D<sub>y</sub> =

                ${seDibujar([[2, 5], [1, 1]], 1, true)}

            </div>

            <div class="se-paso">

                <p>D<sub>y</sub> = (2)(1) − (5)(1)</p>
                <p>D<sub>y</sub> = 2 − 5</p>
                <p><strong>D<sub>y</sub> = −3</strong></p>

            </div>

            <h3>Paso 4. Calcular las incógnitas</h3>

            <div class="se-formula">

                x = ${seFraccion('−6', '−3')} = 2

            </div>

            <div class="se-formula">

                y = ${seFraccion('−3', '−3')} = 1

            </div>

            <h3>Comprobación</h3>

            <div class="se-paso">

                <p>2(2) + 1 = 5 ✓</p>
                <p>2 − 1 = 1 ✓</p>

            </div>

            <div class="se-formula">
                x = 2, y = 1
            </div>

            <h3>Aplicación en sistemas 3 × 3</h3>

            <p>
                El procedimiento es el mismo, pero se
                necesitan cuatro determinantes: el
                principal y uno por cada incógnita.
                Podemos calcularlos utilizando Sarrus
                o el método de cofactores.
            </p>

            <div class="se-formula">

                x = ${seFraccion('D<sub>x</sub>', 'D')}

                &nbsp;

                y = ${seFraccion('D<sub>y</sub>', 'D')}

                &nbsp;

                z = ${seFraccion('D<sub>z</sub>', 'D')}

            </div>

            <div class="se-error">
                Error común: si D = 0, no se puede dividir
                entre el determinante principal. El sistema
                podría tener infinitas soluciones o ninguna.
                Para distinguir estos casos conviene utilizar
                Gauss o Gauss-Jordan.
            </div>

            <div class="se-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="se-pista">
                    Introduce una matriz cuadrada de
                    coeficientes y los términos independientes.
                    Se admiten sistemas de 2 a 5 incógnitas.
                    Escribe una fila por línea.
                </span>

                <div class="se-entradas">

                    <label>

                        Matriz A

                        <textarea id="se-cramer-a">2 1
1 -1</textarea>

                    </label>

                    <label>

                        Vector B

                        <textarea id="se-cramer-b">5
1</textarea>

                    </label>

                </div>

                <button class="se-btn" onclick="seCramer()">
                    Resolver
                </button>

                <div class="se-resultado"
                     id="se-cramer-res"></div>

            </div>
        </div>
    </div>


    <!-- 3. Ecuaciones cuadráticas -->

    <div class="se-card" id="se-c3">

        <button class="se-head" onclick="seToggle('se-c3')">
            <span class="se-num">3</span>
            Ecuaciones cuadráticas
            <span class="se-flecha">▾</span>
        </button>

        <div class="se-body">

            <p>
                Una ecuación cuadrática, también conocida
                como ecuación de segundo grado, es aquella
                cuyo mayor exponente de la incógnita es dos.
            </p>

            <div class="se-formula">

                ax<sup>2</sup> + bx + c = 0,
                con a ≠ 0

            </div>

            <h3>Elementos</h3>

            <ul class="se-regla">

                <li>
                    <strong>a:</strong>
                    coeficiente del término cuadrático.
                </li>

                <li>
                    <strong>b:</strong>
                    coeficiente del término lineal.
                </li>

                <li>
                    <strong>c:</strong>
                    término independiente.
                </li>

            </ul>

            <h3>Métodos de resolución</h3>

            <ul class="se-regla">

                <li>Factorización.</li>
                <li>Completar el cuadrado.</li>
                <li>Fórmula general.</li>

            </ul>

            <h3>Factorización</h3>

            <p>
                Consiste en expresar el polinomio como
                un producto de factores e igualar cada
                factor a cero.
            </p>

            <div class="se-paso">

                <p>x<sup>2</sup> − 5x + 6 = 0</p>

                <p>(x − 2)(x − 3) = 0</p>

                <p>x − 2 = 0 &nbsp; o &nbsp; x − 3 = 0</p>

                <p><strong>x = 2, x = 3</strong></p>

            </div>

            <h3>Fórmula general</h3>

            <p>
                Permite encontrar las raíces de cualquier
                ecuación cuadrática.
            </p>

            <div class="se-formula">

                x =

                ${seFraccion(
                    '−b ± √(b<sup>2</sup> − 4ac)',
                    '2a'
                )}

            </div>

            <h3>Discriminante</h3>

            <p>
                El discriminante permite conocer la
                cantidad y naturaleza de las soluciones
                antes de calcularlas.
            </p>

            <div class="se-formula">

                Δ = b<sup>2</sup> − 4ac

            </div>

            <div class="se-tabla-contenedor">

                <table class="se-tabla">

                    <thead>

                        <tr>
                            <th>Discriminante</th>
                            <th>Soluciones</th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>
                            <td>Δ &gt; 0</td>
                            <td>Dos raíces reales distintas.</td>
                        </tr>

                        <tr>
                            <td>Δ = 0</td>
                            <td>Una raíz real doble.</td>
                        </tr>

                        <tr>
                            <td>Δ &lt; 0</td>
                            <td>Dos raíces complejas conjugadas.</td>
                        </tr>

                    </tbody>

                </table>

            </div>

            <h3>Ejemplo mediante fórmula general</h3>

            <div class="se-formula">

                x<sup>2</sup> − 5x + 6 = 0

            </div>

            <h3>Paso 1. Identificar los coeficientes</h3>

            <div class="se-paso">

                <p>a = 1</p>
                <p>b = −5</p>
                <p>c = 6</p>

            </div>

            <h3>Paso 2. Calcular el discriminante</h3>

            <div class="se-paso">

                <p>Δ = (−5)<sup>2</sup> − 4(1)(6)</p>
                <p>Δ = 25 − 24</p>
                <p><strong>Δ = 1</strong></p>

            </div>

            <p>
                Como el discriminante es positivo,
                existen dos soluciones reales distintas.
            </p>

            <h3>Paso 3. Sustituir en la fórmula</h3>

            <div class="se-formula">

                x =

                ${seFraccion('−(−5) ± √1', '2(1)')}

                =

                ${seFraccion('5 ± 1', '2')}

            </div>

            <h3>Paso 4. Calcular ambas raíces</h3>

            <div class="se-paso">

                <p>

                    x<sub>1</sub> =

                    ${seFraccion('5 + 1', '2')}

                    = 3

                </p>

                <p>

                    x<sub>2</sub> =

                    ${seFraccion('5 − 1', '2')}

                    = 2

                </p>

            </div>

            <h3>Representación gráfica</h3>

            <p>
                Una función cuadrática se representa
                mediante una parábola. Sus raíces reales
                corresponden a las intersecciones de
                la parábola con el eje horizontal.
            </p>

            <div id="se-grafica-ejemplo">

                ${seGraficaCuadratica(1, -5, 6, [2, 3])}

            </div>

            <div class="se-formula">
                x<sub>1</sub> = 3,
                x<sub>2</sub> = 2
            </div>

            <h3>Aplicación en sistemas no lineales</h3>

            <p>
                Una ecuación cuadrática también puede
                aparecer dentro de un sistema junto
                con una ecuación lineal.
            </p>

            <div class="se-paso">

                <p>y = x<sup>2</sup> − 4</p>

                <p>y = x + 2</p>

            </div>

            <p>
                Igualamos ambas expresiones de y:
            </p>

            <div class="se-paso">

                <p>x<sup>2</sup> − 4 = x + 2</p>

                <p>x<sup>2</sup> − x − 6 = 0</p>

                <p>(x − 3)(x + 2) = 0</p>

                <p>x<sub>1</sub> = 3</p>

                <p>x<sub>2</sub> = −2</p>

            </div>

            <p>
                Sustituimos ambos valores en y = x + 2.
            </p>

            <div class="se-paso">

                <p>Si x = 3, entonces y = 5.</p>

                <p>Si x = −2, entonces y = 0.</p>

            </div>

            <div class="se-formula">

                Soluciones: (3, 5) y (−2, 0)

            </div>

            <div class="se-error">
                Error común: olvidar el símbolo ± de la
                fórmula general o no colocar la ecuación
                en su forma ax² + bx + c = 0 antes de
                identificar los coeficientes. Estos sistemas
                no lineales no se resuelven directamente
                mediante Cramer.
            </div>

            <div class="se-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="se-pista">
                    Introduce los coeficientes de la
                    ecuación ax² + bx + c = 0.
                    La calculadora mostrará las raíces,
                    el discriminante y la gráfica.
                </span>

                <div class="se-entradas">

                    <label>

                        a =
                        <input type="number"
                               step="any"
                               id="se-cuad-a"
                               value="1">

                    </label>

                    <label>

                        b =
                        <input type="number"
                               step="any"
                               id="se-cuad-b"
                               value="-5">

                    </label>

                    <label>

                        c =
                        <input type="number"
                               step="any"
                               id="se-cuad-c"
                               value="6">

                    </label>

                </div>

                <button class="se-btn"
                        onclick="seCuadratica()">
                    Resolver
                </button>

                <div class="se-resultado"
                     id="se-cuad-res"></div>

            </div>
        </div>
    </div>


    <!-- 4. Matriz inversa -->

    <div class="se-card" id="se-c4">

        <button class="se-head" onclick="seToggle('se-c4')">
            <span class="se-num">4</span>
            Matriz inversa
            <span class="se-flecha">▾</span>
        </button>

        <div class="se-body">

            <p>
                La matriz inversa de una matriz A es
                aquella que, al multiplicarse por A,
                produce la matriz identidad.
            </p>

            <div class="se-formula">

                AA<sup>−1</sup> =
                A<sup>−1</sup>A = I

            </div>

            <h3>Condiciones de existencia</h3>

            <ul class="se-regla">

                <li>
                    La matriz debe ser cuadrada.
                </li>

                <li>
                    Su determinante debe ser distinto de cero.
                </li>

                <li>
                    La matriz inversa conserva las
                    dimensiones de la matriz original.
                </li>

            </ul>

            <p>
                Una matriz que tiene inversa se denomina
                invertible o no singular. Si su determinante
                es cero, se denomina singular.
            </p>

            <h3>Matriz identidad</h3>

            <div class="se-operacion">

                I =

                ${seDibujar([
                    [1, 0, 0],
                    [0, 1, 0],
                    [0, 0, 1]
                ])}

            </div>

            <p>
                Es una matriz cuadrada que contiene unos
                en su diagonal principal y ceros en
                las demás posiciones.
            </p>

            <h3>Método directo para matrices 2 × 2</h3>

            <div class="se-operacion">

                A =

                ${seDibujar([
                    ['a', 'b'],
                    ['c', 'd']
                ])}

            </div>

            <div class="se-formula">

                A<sup>−1</sup> =

                ${seFraccion('1', 'ad − bc')}

                ${seDibujar([
                    ['d', '−b'],
                    ['−c', 'a']
                ])}

            </div>

            <h3>Regla</h3>

            <ol class="se-regla">

                <li>Calcular el determinante de A.</li>

                <li>
                    Intercambiar los elementos de
                    la diagonal principal.
                </li>

                <li>
                    Cambiar el signo de los elementos
                    de la diagonal secundaria.
                </li>

                <li>
                    Multiplicar la matriz obtenida por
                    el inverso del determinante.
                </li>

            </ol>

            <h3>Ejemplo</h3>

            <div class="se-operacion">

                A =

                ${seDibujar([[2, 1], [1, -1]])}

            </div>

            <h3>Paso 1. Calcular el determinante</h3>

            <div class="se-paso">

                <p>det(A) = (2)(−1) − (1)(1)</p>

                <p><strong>det(A) = −3</strong></p>

            </div>

            <h3>Paso 2. Intercambiar y cambiar signos</h3>

            <div class="se-operacion">

                ${seDibujar([[2, 1], [1, -1]])}

                →

                ${seDibujar([[-1, -1], [-1, 2]])}

            </div>

            <h3>Paso 3. Multiplicar por 1/det(A)</h3>

            <div class="se-operacion">

                A<sup>−1</sup> =

                ${seFraccion('1', '−3')}

                ${seDibujar([[-1, -1], [-1, 2]])}

            </div>

            <div class="se-operacion">

                A<sup>−1</sup> =

                ${seDibujar([
                    ['1/3', '1/3'],
                    ['1/3', '−2/3']
                ])}

            </div>

            <h3>Paso 4. Comprobación</h3>

            <div class="se-operacion">

                ${seDibujar([[2, 1], [1, -1]])}

                ×

                ${seDibujar([
                    ['1/3', '1/3'],
                    ['1/3', '−2/3']
                ])}

                =

                ${seDibujar([[1, 0], [0, 1]])}

            </div>

            <p class="se-ok">
                El producto es igual a la matriz identidad.
            </p>

            <h3>Método de la matriz adjunta</h3>

            <p>
                Este método permite calcular la inversa
                de cualquier matriz cuadrada invertible
                mediante determinantes y cofactores.
            </p>

            <div class="se-formula">

                A<sup>−1</sup> =

                ${seFraccion('1', 'det(A)')}

                · Adj(A)

            </div>

            <ol class="se-regla">

                <li>Calcular det(A).</li>

                <li>
                    Calcular los menores de cada elemento.
                </li>

                <li>
                    Aplicar los signos correspondientes
                    para obtener la matriz de cofactores.
                </li>

                <li>
                    Transponer la matriz de cofactores
                    para obtener la matriz adjunta.
                </li>

                <li>
                    Dividir cada elemento de la matriz
                    adjunta entre el determinante.
                </li>

            </ol>

            <div class="se-formula">

                C<sub>ij</sub> =
                (−1)<sup>i+j</sup>M<sub>ij</sub>

            </div>

            <div class="se-formula">

                Adj(A) = C<sup>T</sup>

            </div>

            <h3>Inversa mediante Gauss-Jordan</h3>

            <p>
                También podemos obtener la inversa
                colocando la matriz A junto a la matriz
                identidad y realizando operaciones
                elementales por filas.
            </p>

            <div class="se-formula">

                [A | I] → [I | A<sup>−1</sup>]

            </div>

            <div class="se-paso">

                <p class="se-etiqueta">
                    Matriz aumentada inicial
                </p>

                <div class="se-operacion">

                    ${seDibujar([
                        [2, 1, 1, 0],
                        [1, -1, 0, 1]
                    ], -1, false, 2)}

                </div>

            </div>

            <div class="se-paso">

                <p class="se-etiqueta">
                    F<sub>1</sub> ↔ F<sub>2</sub>
                </p>

                <div class="se-operacion">

                    ${seDibujar([
                        [1, -1, 0, 1],
                        [2, 1, 1, 0]
                    ], -1, false, 2)}

                </div>

            </div>

            <div class="se-paso">

                <p class="se-etiqueta">

                    F<sub>2</sub> ←
                    F<sub>2</sub> − 2F<sub>1</sub>

                </p>

                <div class="se-operacion">

                    ${seDibujar([
                        [1, -1, 0, 1],
                        [0, 3, 1, -2]
                    ], -1, false, 2)}

                </div>

            </div>

            <div class="se-paso">

                <p class="se-etiqueta">

                    F<sub>2</sub> ← F<sub>2</sub> / 3

                </p>

                <div class="se-operacion">

                    ${seDibujar([
                        [1, -1, 0, 1],
                        [0, 1, '1/3', '−2/3']
                    ], -1, false, 2)}

                </div>

            </div>

            <div class="se-paso">

                <p class="se-etiqueta">

                    F<sub>1</sub> ←
                    F<sub>1</sub> + F<sub>2</sub>

                </p>

                <div class="se-operacion">

                    ${seDibujar([
                        [1, 0, '1/3', '1/3'],
                        [0, 1, '1/3', '−2/3']
                    ], -1, false, 2)}

                </div>

            </div>

            <p>
                La parte izquierda es ahora la matriz
                identidad. La parte derecha corresponde
                a la inversa de A.
            </p>

            <div class="se-error">
                Error común: la matriz inversa no se
                obtiene calculando el recíproco de cada
                elemento. Además, no debe confundirse
                la matriz inversa con la transpuesta.
            </div>

            <div class="se-calc">

                <strong>Calcula la matriz inversa</strong>

                <span class="se-pista">
                    Introduce una matriz cuadrada de
                    orden 2 × 2 hasta 5 × 5.
                    Se utilizará el método de la adjunta.
                </span>

                <label>

                    Matriz A

                    <textarea id="se-inversa-a">2 1
1 -1</textarea>

                </label>

                <button class="se-btn"
                        onclick="seInversa()">

                    Calcular inversa

                </button>

                <div class="se-resultado"
                     id="se-inversa-res"></div>

            </div>
        </div>
    </div>


    <!-- 5. Resolución mediante matrices inversas -->

    <div class="se-card" id="se-c5">

        <button class="se-head" onclick="seToggle('se-c5')">
            <span class="se-num">5</span>
            Sistemas mediante matrices inversas
            <span class="se-flecha">▾</span>
        </button>

        <div class="se-body">

            <p>
                Una aplicación de las matrices inversas
                consiste en resolver sistemas de ecuaciones
                lineales utilizando la multiplicación
                matricial.
            </p>

            <p>
                Partimos de la representación matricial
                del sistema de ecuaciones:
            </p>

            <div class="se-formula">

                AX = B

            </div>

            <p>
                Multiplicamos ambos miembros por la
                inversa de A, colocándola a la izquierda.
            </p>

            <div class="se-formula">

                A<sup>−1</sup>AX =
                A<sup>−1</sup>B

            </div>

            <p>
                Como el producto de la inversa por la
                matriz original es la identidad:
            </p>

            <div class="se-formula">

                IX = A<sup>−1</sup>B

            </div>

            <p>
                Finalmente obtenemos la expresión
                que permite calcular las incógnitas.
            </p>

            <div class="se-formula">

                X = A<sup>−1</sup>B

            </div>

            <h3>Regla</h3>

            <ol class="se-regla">

                <li>
                    Representar el sistema como AX = B.
                </li>

                <li>
                    Verificar que la matriz A tenga inversa.
                </li>

                <li>
                    Calcular la matriz inversa A<sup>−1</sup>.
                </li>

                <li>
                    Multiplicar la inversa por el vector B.
                </li>

                <li>
                    Interpretar y comprobar los resultados.
                </li>

            </ol>

            <h3>Ejemplo</h3>

            <div class="se-paso">

                <p>2x + y = 5</p>

                <p>x − y = 1</p>

            </div>

            <h3>Paso 1. Representación matricial</h3>

            <div class="se-operacion">

                ${seDibujar([[2, 1], [1, -1]])}

                ${seDibujar([['x'], ['y']])}

                =

                ${seDibujar([[5], [1]])}

            </div>

            <h3>Paso 2. Obtener la matriz inversa</h3>

            <div class="se-operacion">

                A<sup>−1</sup> =

                ${seDibujar([
                    ['1/3', '1/3'],
                    ['1/3', '−2/3']
                ])}

            </div>

            <h3>Paso 3. Multiplicar por B</h3>

            <div class="se-operacion">

                X =

                ${seDibujar([
                    ['1/3', '1/3'],
                    ['1/3', '−2/3']
                ])}

                ×

                ${seDibujar([[5], [1]])}

            </div>

            <div class="se-paso">

                <p class="se-etiqueta">
                    Primera incógnita
                </p>

                <p>

                    x = (1/3)(5) + (1/3)(1)

                </p>

                <p>

                    x = 5/3 + 1/3 = 6/3

                </p>

                <p><strong>x = 2</strong></p>

            </div>

            <div class="se-paso">

                <p class="se-etiqueta">
                    Segunda incógnita
                </p>

                <p>

                    y = (1/3)(5) + (−2/3)(1)

                </p>

                <p>

                    y = 5/3 − 2/3 = 3/3

                </p>

                <p><strong>y = 1</strong></p>

            </div>

            <h3>Resultado</h3>

            <div class="se-operacion">

                X =

                ${seDibujar([[2], [1]])}

            </div>

            <div class="se-formula">

                x = 2, y = 1

            </div>

            <h3>Comprobación</h3>

            <div class="se-paso">

                <p>2(2) + 1 = 5 ✓</p>

                <p>2 − 1 = 1 ✓</p>

            </div>

            <p class="se-ok">

                La solución coincide con el resultado
                obtenido mediante la regla de Cramer.

            </p>

            <div class="se-error">
                Error común: el orden de multiplicación
                de las matrices es importante. La fórmula
                correcta es X = A⁻¹B, no X = BA⁻¹.
                Este método tampoco es aplicable si A
                no tiene inversa.
            </div>

            <div class="se-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="se-pista">
                    Introduce los coeficientes y términos
                    independientes de tu sistema.
                    Se calculará la inversa y se mostrará
                    la multiplicación necesaria para
                    obtener las incógnitas.
                </span>

                <div class="se-entradas">

                    <label>

                        Matriz A

                        <textarea id="se-sistema-a">2 1
1 -1</textarea>

                    </label>

                    <label>

                        Vector B

                        <textarea id="se-sistema-b">5
1</textarea>

                    </label>

                </div>

                <button class="se-btn"
                        onclick="seSistemaInversa()">

                    Resolver

                </button>

                <div class="se-resultado"
                     id="se-sistema-res"></div>

            </div>
        </div>
    </div>


    <!-- 6. Comparación de métodos -->

    <div class="se-card" id="se-c6">

        <button class="se-head" onclick="seToggle('se-c6')">
            <span class="se-num">6</span>
            Comparación de métodos
            <span class="se-flecha">▾</span>
        </button>

        <div class="se-body">

            <p>
                La elección de un método depende del
                tipo de ecuaciones, la cantidad de
                incógnitas y las características de
                la matriz de coeficientes.
            </p>

            <div class="se-tabla-contenedor">

                <table class="se-tabla">

                    <thead>

                        <tr>

                            <th>Método</th>

                            <th>Procedimiento</th>

                            <th>Condiciones</th>

                        </tr>

                    </thead>

                    <tbody>

                        <tr>

                            <td>Gauss</td>

                            <td>
                                Escalonamiento y
                                sustitución regresiva.
                            </td>

                            <td>
                                Sistemas lineales cuadrados
                                o rectangulares.
                            </td>

                        </tr>

                        <tr>

                            <td>Gauss-Jordan</td>

                            <td>
                                Reducción completa
                                de la matriz.
                            </td>

                            <td>
                                Permite identificar los
                                tres tipos de soluciones.
                            </td>

                        </tr>

                        <tr>

                            <td>Cramer</td>

                            <td>
                                División de determinantes.
                            </td>

                            <td>
                                Matriz cuadrada con
                                determinante distinto de cero.
                            </td>

                        </tr>

                        <tr>

                            <td>Matriz inversa</td>

                            <td>
                                Multiplicación A⁻¹B.
                            </td>

                            <td>
                                Matriz cuadrada invertible.
                            </td>

                        </tr>

                        <tr>

                            <td>Fórmula general</td>

                            <td>
                                Cálculo del discriminante
                                y de las raíces.
                            </td>

                            <td>
                                Ecuaciones cuadráticas
                                con a distinto de cero.
                            </td>

                        </tr>

                    </tbody>

                </table>

            </div>

            <h3>¿Cuándo utilizar cada método?</h3>

            <ul class="se-regla">

                <li>
                    <strong>Cramer:</strong>
                    es conveniente para sistemas pequeños
                    cuando los determinantes son fáciles
                    de calcular.
                </li>

                <li>
                    <strong>Matriz inversa:</strong>
                    resulta útil cuando varios sistemas
                    comparten la misma matriz A, pero
                    tienen diferentes vectores B.
                </li>

                <li>
                    <strong>Gauss:</strong>
                    suele ser más eficiente para resolver
                    sistemas lineales grandes.
                </li>

                <li>
                    <strong>Gauss-Jordan:</strong>
                    facilita la identificación de variables
                    libres y los tipos de soluciones.
                </li>

                <li>
                    <strong>Fórmula general:</strong>
                    permite resolver ecuaciones de segundo
                    grado, incluso cuando no se pueden
                    factorizar fácilmente.
                </li>

            </ul>

            <div class="se-formula">

                Cramer: x<sub>i</sub> = D<sub>i</sub>/D<br>

                Inversa: X = A<sup>−1</sup>B<br>

                Cuadrática: x = (−b ± √Δ) / 2a

            </div>

        </div>
    </div>

</section>`;


/* Abrir y cerrar tarjetas */

function seToggle(id) {

    document.getElementById(id)
        .classList.toggle('abierto');
}

function seTodo(abrir) {

    document.querySelectorAll('.se .se-card')
        .forEach(function (card) {

            card.classList.toggle('abierto', abrir);
        });
}


/* Formatear números */

function seNumero(numero) {

    if (!Number.isFinite(numero)) {

        throw new Error(
            'El resultado supera el rango numérico permitido.'
        );
    }

    if (numero === 0) {

        return '0';
    }

    return String(Number(numero.toPrecision(10)));
}


/* Representar fracciones */

function seFraccion(numerador, denominador) {

    return '<span class="se-fraccion">' +

        '<span class="se-numerador">' +

        numerador +

        '</span>' +

        '<span class="se-denominador">' +

        denominador +

        '</span></span>';
}


/* Representación gráfica de matrices */

function seDibujar(A, columna, determinante, division) {

    var html = '<div class="se-matriz' +

        (determinante ? ' se-determinante' : '') +

        '" style="grid-template-columns:repeat(' +

        A[0].length + ',auto)">';

    for (var i = 0; i < A.length; i++) {

        for (var j = 0; j < A[i].length; j++) {

            var clase = 'se-celda';

            if (j === columna) {

                clase += ' se-destacado';
            }

            if (j === division) {

                clase += ' se-aumentada';
            }

            var valor = typeof A[i][j] === 'number'

                ? seNumero(A[i][j])

                : A[i][j];

            html += '<span class="' + clase + '">' +

                valor +

                '</span>';
        }
    }

    return html + '</div>';
}


/* Obtener nombres de las incógnitas */

function seVariable(indice) {

    var variables = ['x', 'y', 'z', 'w', 'v'];

    return variables[indice] ||
        'x<sub>' + (indice + 1) + '</sub>';
}


/* Leer valores numéricos */

function seValor(texto) {

    texto = texto.trim();

    var numero = Number(texto);

    if (texto === '' || !Number.isFinite(numero)) {

        throw new Error(
            'Introduce únicamente valores numéricos válidos.'
        );
    }

    if (
        Math.abs(numero) > 1e6 ||
        (numero !== 0 && Math.abs(numero) < 1e-6)
    ) {

        throw new Error(
            'Utiliza valores no nulos entre 0.000001 y ' +
            '1000000 en valor absoluto.'
        );
    }

    return numero;
}


/* Leer una matriz cuadrada */

function seLeerMatriz(id) {

    var texto = document.getElementById(id)
        .value.trim();

    if (texto === '') {

        throw new Error('Introduce una matriz.');
    }

    var A = texto.split(/\r?\n/).map(function (fila) {

        return fila.trim().split(/[\s,]+/)
            .map(seValor);
    });

    var n = A.length;

    if (n < 2 || n > 5) {

        throw new Error(
            'Utiliza matrices de orden 2 × 2 hasta 5 × 5.'
        );
    }

    for (var i = 0; i < n; i++) {

        if (A[i].length !== n) {

            throw new Error(
                'La matriz debe ser cuadrada.'
            );
        }
    }

    return A;
}


/* Leer el vector de términos independientes */

function seLeerVector(id, n) {

    var texto = document.getElementById(id)
        .value.trim();

    if (texto === '') {

        throw new Error(
            'Introduce los términos independientes.'
        );
    }

    var B = texto.split(/[\s,]+/).map(seValor);

    if (B.length !== n) {

        throw new Error(
            'La cantidad de términos independientes ' +
            'debe coincidir con el número de ecuaciones.'
        );
    }

    return B;
}


/* Obtener una submatriz */

function seMenor(A, fila, columna) {

    return A.filter(function (_, i) {

        return i !== fila;

    }).map(function (r) {

        return r.filter(function (_, j) {

            return j !== columna;
        });
    });
}


/* Obtener el signo de un cofactor */

function seSigno(i, j) {

    return (i + j) % 2 === 0 ? 1 : -1;
}


/* Calcular determinantes */

function seDeterminante(A) {

    var n = A.length;

    if (n === 1) {

        return A[0][0];
    }

    if (n === 2) {

        return A[0][0] * A[1][1] -
               A[0][1] * A[1][0];
    }

    var resultado = 0;

    for (var j = 0; j < n; j++) {

        resultado +=

            A[0][j] *

            seSigno(0, j) *

            seDeterminante(seMenor(A, 0, j));
    }

    return resultado;
}


/* Validar si una matriz es invertible */

function seValidarDeterminante(A, D) {

    var escala = A.reduce(function (producto, fila) {

        var maximo = Math.max.apply(

            null,

            fila.map(function (v) {

                return Math.abs(v);
            })
        );

        return producto * maximo;

    }, 1);

    if (
        D === 0 ||
        Math.abs(D) <= 1e-12 * escala
    ) {

        throw new Error(

            'El determinante es cero o demasiado ' +

            'cercano a cero para la precisión de esta ' +

            'calculadora. No es posible aplicar este ' +

            'método de forma fiable. Utiliza Gauss-Jordan ' +

            'para estudiar el sistema.'
        );
    }
}


/* Mostrar el desarrollo de un determinante */

function seDesarrolloDet(A) {

    if (A.length === 1) {

        return '<p>Determinante = ' +

            seNumero(A[0][0]) +

            '</p>';
    }

    if (A.length === 2) {

        return '<p>(' +

            seNumero(A[0][0]) + ')(' +

            seNumero(A[1][1]) + ') − (' +

            seNumero(A[0][1]) + ')(' +

            seNumero(A[1][0]) + ') = ' +

            seNumero(seDeterminante(A)) +

            '</p>';
    }

    var productos = [];

    for (var j = 0; j < A.length; j++) {

        var menor = seMenor(A, 0, j);

        productos.push(

            '(' + seNumero(A[0][j]) + ')(' +

            seSigno(0, j) + ')(' +

            seNumero(seDeterminante(menor)) + ')'
        );
    }

    return '<p>Expansión por cofactores:</p>' +

        '<p>' + productos.join(' + ') +

        ' = ' + seNumero(seDeterminante(A)) +

        '</p>';
}


/* Mostrar mensajes de error */

function seMostrarError(id, error) {

    var resultado = document.getElementById(id);

    resultado.innerHTML = '';

    var mensaje = document.createElement('div');

    mensaje.className = 'se-error';

    mensaje.textContent = error.message;

    resultado.appendChild(mensaje);
}


/* Sustituir una columna por el vector B */

function seSustituirColumna(A, B, columna) {

    return A.map(function (fila, i) {

        return fila.map(function (valor, j) {

            return j === columna ? B[i] : valor;
        });
    });
}


/* Mostrar las incógnitas */

function seMostrarSolucion(X) {

    return '<div class="se-formula">' +

        X.map(function (valor, i) {

            return seVariable(i) + ' = ' +

                seNumero(valor);

        }).join('<br>') +

        '</div>';
}


/* Comprobar las soluciones */

function seComprobar(A, B, X) {

    var html = '<h3>Comprobación</h3>';

    var correcta = true;

    for (var i = 0; i < A.length; i++) {

        var suma = 0;

        var terminos = [];

        for (var j = 0; j < X.length; j++) {

            suma += A[i][j] * X[j];

            terminos.push(

                '(' + seNumero(A[i][j]) +

                ')(' + seNumero(X[j]) + ')'
            );
        }

        var coincide =

            Math.abs(suma - B[i]) <=

            1e-8 * Math.max(1, Math.abs(B[i]));

        if (!coincide) {

            correcta = false;
        }

        html += '<div class="se-paso">' +

            '<p class="se-etiqueta">Ecuación ' +

            (i + 1) + '</p>' +

            '<p>' + terminos.join(' + ') +

            ' = ' + seNumero(suma) +

            '</p>' +

            '<p>Valor esperado: ' +

            seNumero(B[i]) +

            (coincide ? ' ✓' : ' — No coincide') +

            '</p></div>';
    }

    if (correcta) {

        html += '<p class="se-ok">' +

            '¡Las soluciones satisfacen todas las ecuaciones ' +

            'dentro de la tolerancia numérica!</p>';

    } else {

        html += '<div class="se-error">' +

            'La comprobación presenta diferencias numéricas.' +

            '</div>';
    }

    return html;
}


/* Calculadora de Cramer */

function seCramer() {

    try {

        var A = seLeerMatriz('se-cramer-a');

        var B = seLeerVector(

            'se-cramer-b',

            A.length
        );

        var D = seDeterminante(A);

        var X = [];

        var html =

            '<h3>Paso 1. Determinante principal</h3>' +

            '<div class="se-operacion">D = ' +

            seDibujar(A, -1, true) +

            '</div>';

        html += seDesarrolloDet(A);

        html += '<div class="se-formula">D = ' +

            seNumero(D) + '</div>';

        try {

            seValidarDeterminante(A, D);

        } catch (e) {

            var salida = document.getElementById(
                'se-cramer-res'
            );

            salida.innerHTML = html;

            var aviso = document.createElement('div');

            aviso.className = 'se-error';

            aviso.textContent = e.message;

            salida.appendChild(aviso);

            return;
        }

        for (var i = 0; i < A.length; i++) {

            var nuevaMatriz =

                seSustituirColumna(A, B, i);

            var Di = seDeterminante(nuevaMatriz);

            var variable = seVariable(i);

            X[i] = Di / D;

            html += '<h3>Paso ' + (i + 2) +

                '. Determinante de ' + variable +

                '</h3>';

            html += '<p>Sustituimos la columna ' +

                (i + 1) +

                ' por el vector B.</p>';

            html += '<div class="se-operacion">' +

                'D<sub>' + variable + '</sub> = ' +

                seDibujar(nuevaMatriz, i, true) +

                '</div>';

            html += seDesarrolloDet(nuevaMatriz);

            html += '<div class="se-formula">' +

                variable + ' = ' +

                seFraccion(

                    seNumero(Di),

                    seNumero(D)

                ) +

                ' = ' + seNumero(X[i]) +

                '</div>';
        }

        html += '<h3>Resultado</h3>';

        html += seMostrarSolucion(X);

        html += seComprobar(A, B, X);

        document.getElementById('se-cramer-res')
            .innerHTML = html;

    } catch (e) {

        seMostrarError('se-cramer-res', e);
    }
}


/* Calculadora de ecuaciones cuadráticas */

function seCuadratica() {

    try {

        var a = seValor(

            document.getElementById('se-cuad-a').value
        );

        var b = seValor(

            document.getElementById('se-cuad-b').value
        );

        var c = seValor(

            document.getElementById('se-cuad-c').value
        );

        if (a === 0) {

            throw new Error(

                'El coeficiente a debe ser distinto de cero. ' +

                'De lo contrario, no es una ecuación cuadrática.'
            );
        }

        var D = b * b - 4 * a * c;

        var escala = b * b + Math.abs(4 * a * c);

        if (Math.abs(D) <= 1e-12 * escala) {

            D = 0;
        }

        var html = '<h3>Paso 1. Discriminante</h3>';

        html += '<div class="se-paso">' +

            '<p>Δ = (' + b + ')<sup>2</sup> − 4(' +

            a + ')(' + c + ')</p>' +

            '<p>Δ = ' + seNumero(b * b) +

            ' − (' + seNumero(4 * a * c) + ')</p>' +

            '<p><strong>Δ = ' + seNumero(D) +

            '</strong></p></div>';

        html += '<h3>Paso 2. Sustituir en la fórmula</h3>';

        html += '<div class="se-formula">x = ' +

            seFraccion(

                '−(' + b + ') ± √(' + seNumero(D) + ')',

                '2(' + a + ')'

            ) +

            '</div>';

        var raices = [];

        if (D > 0) {

            var raiz = Math.sqrt(D);

            /* Forma equivalente que reduce
               errores de cancelación numérica */

            var q = -0.5 *

                (b + (b >= 0 ? raiz : -raiz));

            var x1 = q / a;

            var x2 = c / q;

            raices = [x1, x2];

            html += '<h3>Paso 3. Raíces reales</h3>';

            html += '<p>El discriminante es positivo. ' +

                'Existen dos raíces reales distintas.</p>';

            html += '<div class="se-formula">' +

                'x<sub>1</sub> = ' + seNumero(x1) +

                '<br>x<sub>2</sub> = ' + seNumero(x2) +

                '</div>';

        } else if (D === 0) {

            var x = -b / (2 * a);

            raices = [x];

            html += '<h3>Paso 3. Raíz doble</h3>';

            html += '<p>El discriminante es cero.</p>';

            html += '<div class="se-formula">' +

                'x<sub>1</sub> = x<sub>2</sub> = ' +

                seNumero(x) +

                '</div>';

        } else {

            var real = -b / (2 * a);

            var imaginaria =

                Math.sqrt(-D) / Math.abs(2 * a);

            html += '<h3>Paso 3. Raíces complejas</h3>';

            html += '<p>El discriminante es negativo. ' +

                'No existen raíces reales.</p>';

            html += '<p>Utilizamos i = √(−1).</p>';

            html += '<div class="se-formula">' +

                'x<sub>1</sub> = ' +

                seNumero(real) + ' + ' +

                seNumero(imaginaria) + 'i' +

                '<br>x<sub>2</sub> = ' +

                seNumero(real) + ' − ' +

                seNumero(imaginaria) + 'i' +

                '</div>';
        }

        html += '<h3>Representación gráfica</h3>';

        html += seGraficaCuadratica(a, b, c, raices);

        if (raices.length > 0) {

            html += '<h3>Comprobación</h3>';

            raices.forEach(function (x) {

                var resultado = a * x * x + b * x + c;

                html += '<div class="se-paso">' +

                    '<p>(' + a + ')(' +

                    seNumero(x) + ')<sup>2</sup> + (' +

                    b + ')(' + seNumero(x) + ') + (' +

                    c + ')</p>' +

                    '<p>Resultado ≈ ' +

                    seNumero(resultado) +

                    '</p></div>';
            });
        }

        document.getElementById('se-cuad-res')
            .innerHTML = html;

    } catch (e) {

        seMostrarError('se-cuad-res', e);
    }
}


/* Transponer una matriz */

function seTransponer(A) {

    return A[0].map(function (_, j) {

        return A.map(function (fila) {

            return fila[j];
        });
    });
}


/* Multiplicar dos matrices */

function seMultiplicar(A, B) {

    if (A[0].length !== B.length) {

        throw new Error(

            'Las dimensiones de las matrices no son compatibles.'
        );
    }

    return A.map(function (fila) {

        return B[0].map(function (_, j) {

            return fila.reduce(function (suma, valor, k) {

                return suma + valor * B[k][j];

            }, 0);
        });
    });
}


/* Calcular la inversa mediante la adjunta */

function seCalcularInversa(A) {

    var D = seDeterminante(A);

    seValidarDeterminante(A, D);

    var cofactores = [];

    for (var i = 0; i < A.length; i++) {

        cofactores[i] = [];

        for (var j = 0; j < A.length; j++) {

            cofactores[i][j] =

                seSigno(i, j) *

                seDeterminante(seMenor(A, i, j));
        }
    }

    var adjunta = seTransponer(cofactores);

    var inversa = adjunta.map(function (fila) {

        return fila.map(function (valor) {

            return valor / D;
        });
    });

    return {

        determinante: D,

        cofactores: cofactores,

        adjunta: adjunta,

        inversa: inversa
    };
}


/* Mostrar el procedimiento de la matriz inversa */

function seDesarrolloInversa(A, r) {

    var html = '<h3>Paso 1. Determinante</h3>';

    html += '<div class="se-operacion">det(A) = ' +

        seDibujar(A, -1, true) +

        '</div>';

    html += seDesarrolloDet(A);

    html += '<div class="se-formula">det(A) = ' +

        seNumero(r.determinante) +

        '</div>';

    html += '<h3>Paso 2. Calcular cofactores</h3>';

    for (var i = 0; i < A.length; i++) {

        for (var j = 0; j < A.length; j++) {

            var menor = seMenor(A, i, j);

            var Dm = seDeterminante(menor);

            html += '<div class="se-paso">' +

                '<p class="se-etiqueta">Cofactor C<sub>' +

                (i + 1) + ',' + (j + 1) +

                '</sub></p>';

            html += '<p>Eliminamos la fila ' +

                (i + 1) + ' y la columna ' +

                (j + 1) + '.</p>';

            html += '<div class="se-operacion">' +

                seDibujar(menor, -1, true) +

                '</div>';

            html += seDesarrolloDet(menor);

            html += '<p>C<sub>' +

                (i + 1) + ',' + (j + 1) +

                '</sub> = (' +

                seSigno(i, j) + ')(' +

                seNumero(Dm) + ') = ' +

                seNumero(r.cofactores[i][j]) +

                '</p></div>';
        }
    }

    html += '<h3>Matriz de cofactores</h3>';

    html += '<div class="se-operacion">C = ' +

        seDibujar(r.cofactores) +

        '</div>';

    html += '<h3>Paso 3. Matriz adjunta</h3>';

    html += '<p>Intercambiamos filas por columnas ' +

        'en la matriz de cofactores.</p>';

    html += '<div class="se-operacion">Adj(A) = ' +

        seDibujar(r.adjunta) +

        '</div>';

    html += '<h3>Paso 4. Obtener la inversa</h3>';

    html += '<div class="se-operacion">' +

        'A<sup>−1</sup> = ' +

        seFraccion('1', seNumero(r.determinante)) +

        seDibujar(r.adjunta) +

        '</div>';

    html += '<div class="se-operacion">' +

        'A<sup>−1</sup> = ' +

        seDibujar(r.inversa) +

        '</div>';

    return html;
}


/* Comprobar que el producto es la identidad */

function seComprobarInversa(A, inversa) {

    var producto = seMultiplicar(A, inversa);

    var correcta = true;

    for (var i = 0; i < producto.length; i++) {

        for (var j = 0; j < producto[i].length; j++) {

            var esperado = i === j ? 1 : 0;

            if (

                Math.abs(producto[i][j] - esperado) >

                1e-8

            ) {

                correcta = false;
            }
        }
    }

    var html = '<h3>Comprobación</h3>';

    html += '<div class="se-operacion">' +

        'AA<sup>−1</sup> ≈ ' +

        seDibujar(producto) +

        '</div>';

    if (correcta) {

        html += '<p class="se-ok">' +

            '¡El producto coincide con la matriz identidad ' +

            'dentro de la tolerancia numérica!</p>';

    } else {

        html += '<div class="se-error">' +

            'El producto presenta diferencias numéricas ' +

            'respecto a la matriz identidad.</div>';
    }

    return html;
}


/* Calculadora de la matriz inversa */

function seInversa() {

    try {

        var A = seLeerMatriz('se-inversa-a');

        var r = seCalcularInversa(A);

        var html = seDesarrolloInversa(A, r);

        html += seComprobarInversa(A, r.inversa);

        document.getElementById('se-inversa-res')
            .innerHTML = html;

    } catch (e) {

        seMostrarError('se-inversa-res', e);
    }
}


/* Resolver un sistema mediante la matriz inversa */

function seSistemaInversa() {

    try {

        var A = seLeerMatriz('se-sistema-a');

        var B = seLeerVector(

            'se-sistema-b',

            A.length
        );

        var r = seCalcularInversa(A);

        var columnaB = B.map(function (valor) {

            return [valor];
        });

        var producto = seMultiplicar(

            r.inversa,

            columnaB
        );

        var X = producto.map(function (fila) {

            return fila[0];
        });

        var html = '<h3>Paso 1. Matriz original</h3>';

        html += '<div class="se-operacion">A = ' +

            seDibujar(A) +

            '</div>';

        html += '<p>det(A) = ' +

            seNumero(r.determinante) +

            '</p>';

        html += '<h3>Paso 2. Obtener la inversa</h3>';

        html += '<div class="se-operacion">' +

            'A<sup>−1</sup> = ' +

            seFraccion('1', seNumero(r.determinante)) +

            seDibujar(r.adjunta) +

            '</div>';

        html += '<div class="se-operacion">' +

            'A<sup>−1</sup> = ' +

            seDibujar(r.inversa) +

            '</div>';

        html += '<h3>Paso 3. Multiplicar por B</h3>';

        html += '<div class="se-operacion">X = ' +

            seDibujar(r.inversa) +

            ' × ' +

            seDibujar(columnaB) +

            '</div>';

        for (var i = 0; i < X.length; i++) {

            var terminos = [];

            for (var j = 0; j < B.length; j++) {

                terminos.push(

                    '(' + seNumero(r.inversa[i][j]) +

                    ')(' + seNumero(B[j]) + ')'
                );
            }

            html += '<div class="se-paso">' +

                '<p class="se-etiqueta">Incógnita ' +

                seVariable(i) + '</p>' +

                '<p>' + seVariable(i) + ' = ' +

                terminos.join(' + ') +

                '</p>' +

                '<p><strong>' + seVariable(i) +

                ' = ' + seNumero(X[i]) +

                '</strong></p></div>';
        }

        html += '<h3>Resultado</h3>';

        html += seMostrarSolucion(X);

        html += seComprobar(A, B, X);

        document.getElementById('se-sistema-res')
            .innerHTML = html;

    } catch (e) {

        seMostrarError('se-sistema-res', e);
    }
}


/* Representación gráfica de sistemas lineales */

function seGraficaLineal() {

    return seGrafica(

        [
            {
                funcion: function (x) {
                    return 5 - 2 * x;
                },
                color: '#1d7fb8'
            },
            {
                funcion: function (x) {
                    return x - 1;
                },
                color: '#d65b45'
            }
        ],

        -2, 6, -4, 8,

        [[2, 1]]
    );
}


/* Representación gráfica de una cuadrática */

function seGraficaCuadratica(a, b, c, raices) {

    var verticeX = -b / (2 * a);

    var verticeY =

        a * verticeX * verticeX +

        b * verticeX + c;

    var amplitud = 3;

    raices.forEach(function (x) {

        amplitud = Math.max(

            amplitud,

            Math.abs(x - verticeX) * 1.5
        );
    });

    var xmin = verticeX - amplitud;

    var xmax = verticeX + amplitud;

    function f(x) {

        return a * x * x + b * x + c;
    }

    var valores = [

        0,

        verticeY,

        f(xmin),

        f(xmax)
    ];

    var ymin = Math.min.apply(null, valores);

    var ymax = Math.max.apply(null, valores);

    var margen = Math.max(

        (ymax - ymin) * 0.15,

        1e-9
    );

    ymin -= margen;

    ymax += margen;

    var puntos = raices.map(function (x) {

        return [x, 0];
    });

    return seGrafica(

        [
            {
                funcion: f,
                color: '#1d7fb8'
            }
        ],

        xmin, xmax, ymin, ymax,

        puntos
    );
}


/* Generar gráficas SVG */

function seGrafica(
    funciones,
    xmin,
    xmax,
    ymin,
    ymax,
    puntos
) {

    var ancho = 400;

    var alto = 270;

    var margen = 35;

    var areaW = ancho - 2 * margen;

    var areaH = alto - 2 * margen;

    function px(x) {

        return margen +

            (x - xmin) / (xmax - xmin) * areaW;
    }

    function py(y) {

        return alto - margen -

            (y - ymin) / (ymax - ymin) * areaH;
    }

    var html =

        '<svg class="se-grafica" ' +

        'viewBox="0 0 400 270" ' +

        'role="img" aria-label="Gráfica de ecuaciones">';

    /* Cuadrícula */

    for (var i = 0; i <= 8; i++) {

        var x = margen + i * areaW / 8;

        html += '<line x1="' + x +

            '" y1="' + margen +

            '" x2="' + x +

            '" y2="' + (alto - margen) +

            '" stroke="#dcecf2" />';

        var valorX = xmin + i * (xmax - xmin) / 8;

        if (i % 2 === 0) {

            html += '<text x="' + x +

                '" y="' + (alto - margen + 17) +

                '" font-size="10" text-anchor="middle" ' +

                'fill="#4d6a7c">' +

                Number(valorX.toPrecision(3)) +

                '</text>';
        }
    }

    for (var i = 0; i <= 6; i++) {

        var y = margen + i * areaH / 6;

        html += '<line x1="' + margen +

            '" y1="' + y +

            '" x2="' + (ancho - margen) +

            '" y2="' + y +

            '" stroke="#dcecf2" />';

        var valorY = ymax - i * (ymax - ymin) / 6;

        if (i % 2 === 0) {

            html += '<text x="' + (margen - 5) +

                '" y="' + (y + 3) +

                '" font-size="9" text-anchor="end" ' +

                'fill="#4d6a7c">' +

                Number(valorY.toPrecision(3)) +

                '</text>';
        }
    }

    /* Eje horizontal */

    if (ymin <= 0 && ymax >= 0) {

        html += '<line x1="' + margen +

            '" y1="' + py(0) +

            '" x2="' + (ancho - margen) +

            '" y2="' + py(0) +

            '" stroke="#0b3c5d" stroke-width="1.5"/>';

        html += '<text x="' + (ancho - margen + 8) +

            '" y="' + (py(0) - 5) +

            '" fill="#0b3c5d" font-size="12">x</text>';
    }

    /* Eje vertical */

    if (xmin <= 0 && xmax >= 0) {

        html += '<line x1="' + px(0) +

            '" y1="' + margen +

            '" x2="' + px(0) +

            '" y2="' + (alto - margen) +

            '" stroke="#0b3c5d" stroke-width="1.5"/>';

        html += '<text x="' + (px(0) + 7) +

            '" y="' + (margen - 8) +

            '" fill="#0b3c5d" font-size="12">y</text>';
    }

    /* Dibujar funciones dentro del área visible */

    funciones.forEach(function (item) {

        var trayectoria = '';

        var conectado = false;

        for (var i = 0; i <= 300; i++) {

            var x = xmin +

                (xmax - xmin) * i / 300;

            var y = item.funcion(x);

            if (

                !Number.isFinite(y) ||

                y < ymin ||

                y > ymax

            ) {

                conectado = false;

                continue;
            }

            trayectoria +=

                (conectado ? ' L ' : ' M ') +

                px(x).toFixed(2) + ' ' +

                py(y).toFixed(2);

            conectado = true;
        }

        html += '<path d="' + trayectoria +

            '" fill="none" stroke="' +

            item.color +

            '" stroke-width="2.5" ' +

            'stroke-linecap="round"/>';
    });

    /* Marcar soluciones */

    puntos.forEach(function (punto) {

        var x = px(punto[0]);

        var y = py(punto[1]);

        html += '<circle cx="' + x +

            '" cy="' + y +

            '" r="5" fill="#1a8a6a" ' +

            'stroke="#fff" stroke-width="1.5"/>';

        html += '<text x="' + (x + 5) +

            '" y="' + (y - 10) +

            '" font-size="11" fill="#1a8a6a" ' +

            'font-weight="700">(' +

            seNumero(punto[0]) + ', ' +

            seNumero(punto[1]) +

            ')</text>';
    });

    return html + '</svg>';
}