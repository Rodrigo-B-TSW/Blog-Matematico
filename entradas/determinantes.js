contenidoEntrada = `
<style>
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&family=Quicksand:wght@500;700&display=swap');

    .dt {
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

    .dt h2, .dt h3, .dt .dt-head {
        font-family: 'Quicksand', 'Nunito', sans-serif;
    }

    .dt h2 {
        color: var(--oceano);
        margin-bottom: 4px;
    }

    .dt h3 {
        color: var(--azul);
        margin: 18px 0 6px;
        font-size: 16px;
    }

    .dt p {
        background: none;
        padding: 0;
        margin: 6px 0;
        font-size: 15px;
    }

    .dt .dt-intro {
        color: #4d6a7c;
    }

    .dt .dt-acciones {
        margin: 12px 0 16px;
    }

    .dt .dt-link {
        background: none;
        border: none;
        color: var(--azul);
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        padding: 0;
        margin-right: 14px;
    }

    .dt .dt-link:hover {
        color: var(--aqua);
        text-decoration: underline;
    }

    /* Tarjetas desplegables */

    .dt .dt-card {
        border: 1px solid var(--borde);
        border-radius: 10px;
        margin-bottom: 12px;
        overflow: hidden;
        background: #fff;
    }

    .dt .dt-head {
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

    .dt .dt-head:hover {
        background: #d6eff6;
    }

    .dt .dt-num {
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

    .dt .dt-flecha {
        margin-left: auto;
        transition: transform 0.25s;
        color: var(--aqua);
    }

    .dt .dt-card.abierto .dt-flecha {
        transform: rotate(180deg);
    }

    .dt .dt-body {
        display: none;
        padding: 6px 18px 18px;
    }

    .dt .dt-card.abierto .dt-body {
        display: block;
    }

    /* Fórmulas destacadas */

    .dt .dt-formula {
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

    .dt .dt-regla {
        padding-left: 20px;
        margin: 6px 0;
        font-size: 15px;
    }

    .dt .dt-error {
        border-left: 4px solid var(--coral);
        background: #fff4f1;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 14px;
        margin: 10px 0;
    }

    /* Representación de determinantes */

    .dt .dt-operacion {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        margin: 14px 0;
        color: var(--oceano);
        font-weight: 700;
        font-size: 17px;
    }

    .dt .dt-matriz {
        display: inline-grid;
        grid-auto-rows: minmax(32px, auto);
        border-left: 2px solid var(--oceano);
        border-right: 2px solid var(--oceano);
        padding: 6px 10px;
        vertical-align: middle;
        width: max-content;
    }

    .dt .dt-celda {
        min-width: 34px;
        padding: 3px 8px;
        text-align: center;
    }

    .dt .dt-orden2 {
        grid-template-columns: repeat(2, auto);
    }

    .dt .dt-orden3 {
        grid-template-columns: repeat(3, auto);
    }

    .dt .dt-positivo {
        color: #1a8a6a;
        font-weight: 700;
    }

    .dt .dt-negativo {
        color: #d65b45;
        font-weight: 700;
    }

    /* Representación de Sarrus */

    .dt .dt-sarrus {
        display: inline-grid;
        grid-template-columns: repeat(5, 42px);
        grid-template-rows: repeat(3, 38px);
        position: relative;
        padding: 6px;
        margin: 10px 0;
        background: #fff;
        border: 1px solid var(--borde);
        border-radius: 8px;
        isolation: isolate;
    }

    .dt .dt-sarrus span {
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 17px;
        z-index: 1;
    }

    .dt .dt-repetida {
        background: var(--espuma);
        color: var(--azul);
    }

    .dt .dt-diagonales {
        position: absolute;
        top: 6px;
        left: 6px;
        width: 210px;
        height: 114px;
        pointer-events: none;
        z-index: 2;
    }

    .dt .dt-leyenda {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        font-size: 13px;
        margin: 8px 0;
    }

    /* Procedimientos */

    .dt .dt-paso {
        background: #f7fbfd;
        border: 1px solid var(--borde);
        border-radius: 6px;
        padding: 10px 12px;
        margin: 8px 0;
    }

    .dt .dt-eliminado {
        background: #fff0ec;
        color: #d65b45;
        text-decoration: line-through;
    }

    .dt .dt-seleccionado {
        background: var(--espuma);
        color: var(--azul);
    }

    /* Mini calculadoras */

    .dt .dt-calc {
        border: 1px dashed var(--aqua);
        border-radius: 8px;
        padding: 12px 14px;
        margin-top: 14px;
    }

    .dt .dt-calc strong {
        color: var(--azul);
    }

    .dt .dt-pista {
        display: block;
        font-size: 13px;
        color: #4d6a7c;
        margin: 4px 0 8px;
    }

    .dt .dt-calc textarea,
    .dt .dt-calc select {
        padding: 6px 8px;
        border: 1px solid var(--borde);
        border-radius: 6px;
        font-family: inherit;
        font-size: 15px;
        color: var(--oceano);
        background: #fff;
    }

    .dt .dt-calc textarea {
        display: block;
        width: 180px;
        height: 90px;
        resize: vertical;
        margin: 8px 0;
    }

    .dt .dt-calc textarea:focus,
    .dt .dt-calc select:focus {
        outline: 2px solid var(--aqua);
    }

    .dt .dt-btn {
        background: var(--azul);
        color: #fff;
        border: none;
        border-radius: 6px;
        padding: 6px 14px;
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
    }

    .dt .dt-btn:hover {
        background: var(--aqua);
    }

    .dt .dt-resultado {
        margin-top: 10px;
        font-size: 15px;
        color: var(--oceano);
        overflow-x: auto;
    }

    .dt .dt-ok {
        color: #1a8a6a;
        font-weight: 700;
    }
</style>

<section class="dt">

    <h2>Determinantes: Método de Sarrus y Cofactores</h2>

    <p class="dt-intro">
        El determinante es un valor numérico asociado a una
        matriz cuadrada. Permite conocer si una matriz tiene
        inversa, analizar sistemas de ecuaciones y estudiar
        determinadas propiedades de las matrices.
    </p>

    <div class="dt-acciones">
        <button class="dt-link" onclick="dtTodo(true)">
            ＋ Abrir todo
        </button>

        <button class="dt-link" onclick="dtTodo(false)">
            － Cerrar todo
        </button>
    </div>


    <!-- 1. Introducción a los determinantes -->

    <div class="dt-card abierto" id="dt-c1">

        <button class="dt-head" onclick="dtToggle('dt-c1')">
            <span class="dt-num">1</span>
            Introducción a los determinantes
            <span class="dt-flecha">▾</span>
        </button>

        <div class="dt-body">

            <p>
                El determinante es un número que se obtiene
                al realizar determinadas operaciones con los
                elementos de una matriz cuadrada.
            </p>

            <div class="dt-formula">
                det(A) = |A|
            </div>

            <h3>Características</h3>

            <ul class="dt-regla">
                <li>
                    Solo se puede calcular en matrices cuadradas.
                </li>

                <li>
                    Su resultado es un número, no una matriz.
                </li>

                <li>
                    Puede ser positivo, negativo o cero.
                </li>

                <li>
                    Se representa mediante barras verticales
                    o utilizando la expresión det(A).
                </li>
            </ul>

            <h3>¿Para qué sirve?</h3>

            <ul class="dt-regla">
                <li>Determinar si una matriz tiene inversa.</li>
                <li>Resolver sistemas de ecuaciones lineales.</li>
                <li>Identificar la dependencia lineal.</li>
                <li>Calcular áreas y volúmenes.</li>
            </ul>

            <div class="dt-formula">
                Si det(A) ≠ 0, la matriz tiene inversa.<br>
                Si det(A) = 0, la matriz no tiene inversa.
            </div>

            <h3>Métodos de cálculo</h3>

            <ul class="dt-regla">
                <li>
                    <strong>Orden 1 × 1:</strong>
                    el determinante es su único elemento.
                </li>

                <li>
                    <strong>Orden 2 × 2:</strong>
                    diferencia de productos diagonales.
                </li>

                <li>
                    <strong>Orden 3 × 3:</strong>
                    método de Sarrus o cofactores.
                </li>

                <li>
                    <strong>Órdenes superiores:</strong>
                    método de cofactores, entre otros.
                </li>
            </ul>

            <div class="dt-error">
                Error común: no todas las matrices tienen
                determinante. Una matriz rectangular de
                dimensión 2 × 3, por ejemplo, no tiene
                determinante.
            </div>

        </div>
    </div>


    <!-- 2. Determinantes de orden 2 × 2 -->

    <div class="dt-card" id="dt-c2">

        <button class="dt-head" onclick="dtToggle('dt-c2')">
            <span class="dt-num">2</span>
            Determinantes de orden 2 × 2
            <span class="dt-flecha">▾</span>
        </button>

        <div class="dt-body">

            <p>
                Para calcular el determinante de una matriz
                de orden 2 × 2, se resta el producto de la
                diagonal secundaria al producto de la
                diagonal principal.
            </p>

            <div class="dt-operacion">

                |A| =

                <div class="dt-matriz dt-orden2">
                    <span class="dt-celda dt-positivo">a</span>
                    <span class="dt-celda dt-negativo">b</span>
                    <span class="dt-celda dt-negativo">c</span>
                    <span class="dt-celda dt-positivo">d</span>
                </div>

            </div>

            <div class="dt-formula">
                det(A) = ad − bc
            </div>

            <h3>Regla</h3>

            <ul class="dt-regla">
                <li>
                    Multiplicar la diagonal principal: a · d.
                </li>

                <li>
                    Multiplicar la diagonal secundaria: b · c.
                </li>

                <li>
                    Restar el segundo producto al primero.
                </li>
            </ul>

            <h3>Ejemplo</h3>

            <div class="dt-operacion">

                |A| =

                <div class="dt-matriz dt-orden2">
                    <span class="dt-celda dt-positivo">3</span>
                    <span class="dt-celda dt-negativo">2</span>
                    <span class="dt-celda dt-negativo">1</span>
                    <span class="dt-celda dt-positivo">4</span>
                </div>

            </div>

            <h3>Procedimiento</h3>

            <p class="dt-positivo">
                Diagonal principal: (3)(4) = 12
            </p>

            <p class="dt-negativo">
                Diagonal secundaria: (2)(1) = 2
            </p>

            <div class="dt-formula">
                det(A) = 12 − 2 = 10
            </div>

            <div class="dt-error">
                Error común: no se deben sumar los productos
                de ambas diagonales. La fórmula correcta
                es ad − bc.
            </div>

            <div class="dt-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="dt-pista">
                    Introduce una matriz de orden 2 × 2.
                    Escribe una fila por línea y separa
                    los números con espacios o comas.
                </span>

                <label>
                    Matriz A
                    <textarea id="dt-dos-a">3 2
1 4</textarea>
                </label>

                <button class="dt-btn" onclick="dtOrdenDos()">
                    Calcular
                </button>

                <div class="dt-resultado"
                     id="dt-dos-res"></div>

            </div>
        </div>
    </div>


    <!-- 3. Método de Sarrus -->

    <div class="dt-card" id="dt-c3">

        <button class="dt-head" onclick="dtToggle('dt-c3')">
            <span class="dt-num">3</span>
            Método de Sarrus
            <span class="dt-flecha">▾</span>
        </button>

        <div class="dt-body">

            <p>
                La regla de Sarrus es un procedimiento
                utilizado exclusivamente para calcular
                determinantes de matrices de orden 3 × 3.
                Se basa en multiplicar los elementos de
                seis diagonales.
            </p>

            <div class="dt-operacion">

                |A| =

                <div class="dt-matriz dt-orden3">
                    <span class="dt-celda">a</span>
                    <span class="dt-celda">b</span>
                    <span class="dt-celda">c</span>

                    <span class="dt-celda">d</span>
                    <span class="dt-celda">e</span>
                    <span class="dt-celda">f</span>

                    <span class="dt-celda">g</span>
                    <span class="dt-celda">h</span>
                    <span class="dt-celda">i</span>
                </div>

            </div>

            <div class="dt-formula">
                det(A) = (aei + bfg + cdh)
                − (ceg + afh + bdi)
            </div>

            <h3>Regla</h3>

            <ol class="dt-regla">
                <li>
                    Copiar las dos primeras columnas
                    a la derecha de la matriz.
                </li>

                <li>
                    Multiplicar los elementos de las tres
                    diagonales descendentes.
                </li>

                <li>
                    Sumar los tres productos obtenidos.
                </li>

                <li>
                    Multiplicar los elementos de las tres
                    diagonales ascendentes.
                </li>

                <li>
                    Sumar estos últimos tres productos.
                </li>

                <li>
                    Restar la suma de las diagonales
                    ascendentes a la suma de las descendentes.
                </li>
            </ol>

            <h3>Representación gráfica</h3>

            <div class="dt-sarrus">

                <span>a</span>
                <span>b</span>
                <span>c</span>
                <span class="dt-repetida">a</span>
                <span class="dt-repetida">b</span>

                <span>d</span>
                <span>e</span>
                <span>f</span>
                <span class="dt-repetida">d</span>
                <span class="dt-repetida">e</span>

                <span>g</span>
                <span>h</span>
                <span>i</span>
                <span class="dt-repetida">g</span>
                <span class="dt-repetida">h</span>

                <svg class="dt-diagonales"
                     viewBox="0 0 210 114">

                    <!-- Diagonales descendentes -->

                    <g stroke="#1a8a6a"
                       stroke-width="3"
                       opacity="0.55">

                        <line x1="21" y1="19"
                              x2="105" y2="95"/>

                        <line x1="63" y1="19"
                              x2="147" y2="95"/>

                        <line x1="105" y1="19"
                              x2="189" y2="95"/>
                    </g>

                    <!-- Diagonales ascendentes -->

                    <g stroke="#d65b45"
                       stroke-width="3"
                       stroke-dasharray="5 4"
                       opacity="0.65">

                        <line x1="21" y1="95"
                              x2="105" y2="19"/>

                        <line x1="63" y1="95"
                              x2="147" y2="19"/>

                        <line x1="105" y1="95"
                              x2="189" y2="19"/>
                    </g>

                </svg>
            </div>

            <div class="dt-leyenda">

                <span class="dt-positivo">
                    ↘ Diagonales que se suman
                </span>

                <span class="dt-negativo">
                    ↗ Diagonales que se restan
                </span>

            </div>

            <p>
                Las columnas con fondo azul claro corresponden
                a las dos primeras columnas repetidas.
            </p>

            <h3>Ejemplo</h3>

            <div class="dt-operacion">

                |A| =

                <div class="dt-matriz dt-orden3">

                    <span class="dt-celda">1</span>
                    <span class="dt-celda">2</span>
                    <span class="dt-celda">3</span>

                    <span class="dt-celda">0</span>
                    <span class="dt-celda">4</span>
                    <span class="dt-celda">5</span>

                    <span class="dt-celda">1</span>
                    <span class="dt-celda">0</span>
                    <span class="dt-celda">6</span>

                </div>

            </div>

            <h3>Paso 1. Diagonales descendentes</h3>

            <div class="dt-paso">

                <p>(1)(4)(6) = 24</p>
                <p>(2)(5)(1) = 10</p>
                <p>(3)(0)(0) = 0</p>

                <p class="dt-positivo">
                    Suma = 24 + 10 + 0 = 34
                </p>

            </div>

            <h3>Paso 2. Diagonales ascendentes</h3>

            <div class="dt-paso">

                <p>(3)(4)(1) = 12</p>
                <p>(1)(5)(0) = 0</p>
                <p>(2)(0)(6) = 0</p>

                <p class="dt-negativo">
                    Suma = 12 + 0 + 0 = 12
                </p>

            </div>

            <h3>Paso 3. Restar los resultados</h3>

            <div class="dt-formula">
                det(A) = 34 − 12 = 22
            </div>

            <div class="dt-error">
                Error común: el método de Sarrus solo
                funciona para matrices de orden 3 × 3.
                No se puede extender directamente a matrices
                de orden 4 × 4 o superiores.
            </div>

            <div class="dt-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="dt-pista">
                    Introduce una matriz de orden 3 × 3.
                    Puedes utilizar números negativos y
                    decimales con punto.
                </span>

                <label>
                    Matriz A
                    <textarea id="dt-sarrus-a">1 2 3
0 4 5
1 0 6</textarea>
                </label>

                <button class="dt-btn" onclick="dtSarrus()">
                    Calcular
                </button>

                <div class="dt-resultado"
                     id="dt-sarrus-res"></div>

            </div>
        </div>
    </div>


    <!-- 4. Método de cofactores -->

    <div class="dt-card" id="dt-c4">

        <button class="dt-head" onclick="dtToggle('dt-c4')">
            <span class="dt-num">4</span>
            Método de cofactores
            <span class="dt-flecha">▾</span>
        </button>

        <div class="dt-body">

            <p>
                El método de cofactores, también conocido
                como expansión de Laplace, permite calcular
                el determinante de una matriz cuadrada
                reduciéndola a determinantes de menor orden.
            </p>

            <h3>¿Qué es un menor?</h3>

            <p>
                El menor M<sub>ij</sub> es el determinante
                de la submatriz que se obtiene al eliminar
                la fila i y la columna j de un elemento.
            </p>

            <h3>¿Qué es un cofactor?</h3>

            <p>
                Es el menor de un elemento multiplicado por
                un signo positivo o negativo, dependiendo de
                su posición dentro de la matriz.
            </p>

            <div class="dt-formula">
                C<sub>ij</sub> =
                (−1)<sup>i+j</sup> M<sub>ij</sub>
            </div>

            <h3>Distribución de signos</h3>

            <div class="dt-operacion">

                <div class="dt-matriz dt-orden3">

                    <span class="dt-celda dt-positivo">+</span>
                    <span class="dt-celda dt-negativo">−</span>
                    <span class="dt-celda dt-positivo">+</span>

                    <span class="dt-celda dt-negativo">−</span>
                    <span class="dt-celda dt-positivo">+</span>
                    <span class="dt-celda dt-negativo">−</span>

                    <span class="dt-celda dt-positivo">+</span>
                    <span class="dt-celda dt-negativo">−</span>
                    <span class="dt-celda dt-positivo">+</span>

                </div>

            </div>

            <p>
                Si la suma de la fila y la columna es par,
                el signo es positivo. Si es impar,
                el signo es negativo.
            </p>

            <h3>Fórmula general</h3>

            <div class="dt-formula">

                det(A) =
                Σ<sub>j=1</sub><sup>n</sup>
                a<sub>ij</sub>C<sub>ij</sub>

            </div>

            <p>
                Esta expresión representa la expansión
                del determinante a través de la fila i.
                También es posible realizarla por columnas.
            </p>

            <h3>Regla</h3>

            <ol class="dt-regla">

                <li>
                    Elegir una fila o columna de la matriz.
                </li>

                <li>
                    Seleccionar uno de sus elementos.
                </li>

                <li>
                    Eliminar la fila y columna
                    correspondientes al elemento.
                </li>

                <li>
                    Calcular el determinante de la
                    submatriz obtenida.
                </li>

                <li>
                    Aplicar el signo correspondiente
                    para obtener el cofactor.
                </li>

                <li>
                    Multiplicar el elemento original
                    por su cofactor.
                </li>

                <li>
                    Repetir el procedimiento y sumar
                    todos los productos.
                </li>

            </ol>

            <h3>Ejemplo</h3>

            <p>
                Utilizaremos la misma matriz del método
                de Sarrus para comprobar que ambos
                métodos producen el mismo resultado.
            </p>

            <div class="dt-operacion">

                |A| =

                <div class="dt-matriz dt-orden3">

                    <span class="dt-celda dt-seleccionado">1</span>
                    <span class="dt-celda dt-seleccionado">2</span>
                    <span class="dt-celda dt-seleccionado">3</span>

                    <span class="dt-celda">0</span>
                    <span class="dt-celda">4</span>
                    <span class="dt-celda">5</span>

                    <span class="dt-celda">1</span>
                    <span class="dt-celda">0</span>
                    <span class="dt-celda">6</span>

                </div>

            </div>

            <p>
                Elegimos la primera fila para desarrollar
                el determinante.
            </p>

            <div class="dt-formula">

                det(A) =
                a<sub>11</sub>C<sub>11</sub> +
                a<sub>12</sub>C<sub>12</sub> +
                a<sub>13</sub>C<sub>13</sub>

            </div>

            <h3>Paso 1. Cofactor C<sub>11</sub></h3>

            <div class="dt-paso">

                <p>
                    Eliminamos la primera fila
                    y la primera columna.
                </p>

                <div class="dt-operacion">

                    <div class="dt-matriz dt-orden3">

                        <span class="dt-celda dt-eliminado">1</span>
                        <span class="dt-celda dt-eliminado">2</span>
                        <span class="dt-celda dt-eliminado">3</span>

                        <span class="dt-celda dt-eliminado">0</span>
                        <span class="dt-celda">4</span>
                        <span class="dt-celda">5</span>

                        <span class="dt-celda dt-eliminado">1</span>
                        <span class="dt-celda">0</span>
                        <span class="dt-celda">6</span>

                    </div>

                    →

                    <div class="dt-matriz dt-orden2">
                        <span class="dt-celda">4</span>
                        <span class="dt-celda">5</span>
                        <span class="dt-celda">0</span>
                        <span class="dt-celda">6</span>
                    </div>

                </div>

                <p>
                    M<sub>11</sub> = (4)(6) − (5)(0) = 24
                </p>

                <p>
                    C<sub>11</sub> =
                    (−1)<sup>1+1</sup>(24) = 24
                </p>

                <p class="dt-positivo">
                    a<sub>11</sub>C<sub>11</sub> =
                    (1)(24) = 24
                </p>

            </div>

            <h3>Paso 2. Cofactor C<sub>12</sub></h3>

            <div class="dt-paso">

                <p>
                    Eliminamos la primera fila
                    y la segunda columna.
                </p>

                <div class="dt-operacion">

                    <div class="dt-matriz dt-orden3">

                        <span class="dt-celda dt-eliminado">1</span>
                        <span class="dt-celda dt-eliminado">2</span>
                        <span class="dt-celda dt-eliminado">3</span>

                        <span class="dt-celda">0</span>
                        <span class="dt-celda dt-eliminado">4</span>
                        <span class="dt-celda">5</span>

                        <span class="dt-celda">1</span>
                        <span class="dt-celda dt-eliminado">0</span>
                        <span class="dt-celda">6</span>

                    </div>

                    →

                    <div class="dt-matriz dt-orden2">
                        <span class="dt-celda">0</span>
                        <span class="dt-celda">5</span>
                        <span class="dt-celda">1</span>
                        <span class="dt-celda">6</span>
                    </div>

                </div>

                <p>
                    M<sub>12</sub> = (0)(6) − (5)(1) = −5
                </p>

                <p>
                    C<sub>12</sub> =
                    (−1)<sup>1+2</sup>(−5) = 5
                </p>

                <p class="dt-positivo">
                    a<sub>12</sub>C<sub>12</sub> =
                    (2)(5) = 10
                </p>

            </div>

            <h3>Paso 3. Cofactor C<sub>13</sub></h3>

            <div class="dt-paso">

                <p>
                    Eliminamos la primera fila
                    y la tercera columna.
                </p>

                <div class="dt-operacion">

                    <div class="dt-matriz dt-orden3">

                        <span class="dt-celda dt-eliminado">1</span>
                        <span class="dt-celda dt-eliminado">2</span>
                        <span class="dt-celda dt-eliminado">3</span>

                        <span class="dt-celda">0</span>
                        <span class="dt-celda">4</span>
                        <span class="dt-celda dt-eliminado">5</span>

                        <span class="dt-celda">1</span>
                        <span class="dt-celda">0</span>
                        <span class="dt-celda dt-eliminado">6</span>

                    </div>

                    →

                    <div class="dt-matriz dt-orden2">
                        <span class="dt-celda">0</span>
                        <span class="dt-celda">4</span>
                        <span class="dt-celda">1</span>
                        <span class="dt-celda">0</span>
                    </div>

                </div>

                <p>
                    M<sub>13</sub> = (0)(0) − (4)(1) = −4
                </p>

                <p>
                    C<sub>13</sub> =
                    (−1)<sup>1+3</sup>(−4) = −4
                </p>

                <p class="dt-negativo">
                    a<sub>13</sub>C<sub>13</sub> =
                    (3)(−4) = −12
                </p>

            </div>

            <h3>Paso 4. Sumar los productos</h3>

            <div class="dt-formula">
                det(A) = 24 + 10 − 12 = 22
            </div>

            <p class="dt-ok">
                El resultado coincide con el obtenido
                mediante el método de Sarrus.
            </p>

            <h3>Recomendación</h3>

            <p>
                Conviene elegir la fila o columna que
                tenga la mayor cantidad de ceros, ya que
                los productos asociados a esos elementos
                serán cero y no será necesario calcular
                sus cofactores para obtener el determinante.
            </p>

            <div class="dt-error">
                Error común: confundir el menor con el
                cofactor. El cofactor incluye el signo
                (−1)<sup>i+j</sup>, mientras que el menor
                es únicamente el determinante de la
                submatriz.
            </div>

            <div class="dt-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="dt-pista">
                    Introduce una matriz cuadrada de orden
                    2 × 2 hasta 5 × 5. Puedes elegir la fila
                    o columna por la que deseas desarrollar
                    el determinante.
                </span>

                <label>
                    Matriz A

                    <textarea id="dt-cofactor-a">1 2 3
0 4 5
1 0 6</textarea>
                </label>

                <p>
                    Desarrollar por:

                    <select id="dt-cofactor-tipo">
                        <option value="fila">Fila</option>
                        <option value="columna">Columna</option>
                    </select>

                    <select id="dt-cofactor-indice">
                        <option value="0">1</option>
                        <option value="1">2</option>
                        <option value="2">3</option>
                        <option value="3">4</option>
                        <option value="4">5</option>
                    </select>

                </p>

                <button class="dt-btn" onclick="dtCofactores()">
                    Calcular
                </button>

                <div class="dt-resultado"
                     id="dt-cofactor-res"></div>

            </div>
        </div>
    </div>


    <!-- 5. Propiedades de los determinantes -->

    <div class="dt-card" id="dt-c5">

        <button class="dt-head" onclick="dtToggle('dt-c5')">
            <span class="dt-num">5</span>
            Propiedades de los determinantes
            <span class="dt-flecha">▾</span>
        </button>

        <div class="dt-body">

            <p>
                Los determinantes tienen propiedades
                que permiten simplificar su cálculo
                y conocer características de una matriz
                sin desarrollar todas las operaciones.
            </p>

            <h3>1. Matriz identidad</h3>

            <p>
                El determinante de cualquier matriz
                identidad es igual a uno.
            </p>

            <div class="dt-formula">
                det(I) = 1
            </div>

            <h3>2. Filas o columnas iguales</h3>

            <p>
                Si una matriz tiene dos filas o columnas
                iguales o proporcionales, su determinante
                es igual a cero.
            </p>

            <div class="dt-operacion">

                <div class="dt-matriz dt-orden2">
                    <span class="dt-celda">2</span>
                    <span class="dt-celda">3</span>
                    <span class="dt-celda">2</span>
                    <span class="dt-celda">3</span>
                </div>

                = 0

            </div>

            <h3>3. Intercambio de filas o columnas</h3>

            <p>
                Si se intercambian dos filas o columnas,
                el determinante cambia de signo.
            </p>

            <div class="dt-formula">
                det(B) = −det(A)
            </div>

            <h3>4. Fila o columna de ceros</h3>

            <p>
                Si todos los elementos de una fila o
                columna son cero, el determinante
                también será cero.
            </p>

            <div class="dt-operacion">

                <div class="dt-matriz dt-orden2">
                    <span class="dt-celda">3</span>
                    <span class="dt-celda">5</span>
                    <span class="dt-celda">0</span>
                    <span class="dt-celda">0</span>
                </div>

                = 0

            </div>

            <h3>5. Matrices triangulares</h3>

            <p>
                El determinante de una matriz triangular
                superior o inferior es igual al producto
                de los elementos de su diagonal principal.
            </p>

            <div class="dt-operacion">

                <div class="dt-matriz dt-orden3">

                    <span class="dt-celda dt-positivo">2</span>
                    <span class="dt-celda">3</span>
                    <span class="dt-celda">1</span>

                    <span class="dt-celda">0</span>
                    <span class="dt-celda dt-positivo">4</span>
                    <span class="dt-celda">5</span>

                    <span class="dt-celda">0</span>
                    <span class="dt-celda">0</span>
                    <span class="dt-celda dt-positivo">3</span>

                </div>

                = (2)(4)(3) = 24

            </div>

            <h3>6. Producto de matrices</h3>

            <p>
                El determinante del producto de dos matrices
                cuadradas del mismo orden es igual al
                producto de sus determinantes.
            </p>

            <div class="dt-formula">
                det(AB) = det(A) · det(B)
            </div>

            <h3>7. Matriz transpuesta</h3>

            <p>
                El determinante de una matriz es igual
                al determinante de su transpuesta.
            </p>

            <div class="dt-formula">
                det(A<sup>T</sup>) = det(A)
            </div>

            <h3>8. Multiplicación por un escalar</h3>

            <p>
                Si una matriz de orden n × n se multiplica
                por un escalar k, su determinante se
                multiplica por k elevado a n.
            </p>

            <div class="dt-formula">
                det(kA) = k<sup>n</sup> · det(A)
            </div>

            <h3>9. Suma de múltiplos de filas</h3>

            <p>
                Si a una fila se le suma un múltiplo de
                otra fila, el determinante no cambia.
                Esta propiedad también se aplica a columnas.
            </p>

            <div class="dt-error">
                Error común: el determinante de una suma
                de matrices no es necesariamente igual a
                la suma de sus determinantes.
                det(A + B) ≠ det(A) + det(B), en general.
            </div>

        </div>
    </div>

</section>`;


/* Abrir y cerrar tarjetas */

function dtToggle(id) {

    document.getElementById(id)
        .classList.toggle('abierto');
}

function dtTodo(abrir) {

    document.querySelectorAll('.dt .dt-card')
        .forEach(function (card) {

            card.classList.toggle('abierto', abrir);
        });
}


/* Leer y validar matrices */

function dtLeer(id) {

    var texto = document.getElementById(id).value.trim();

    if (texto === '') {
        throw new Error('Introduce una matriz.');
    }

    var A = texto.split(/\r?\n/).map(function (fila) {

        return fila.trim().split(/[\s,]+/).map(function (valor) {

            var numero = Number(valor);

            if (valor === '' || !Number.isFinite(numero)) {

                throw new Error(
                    'Introduce únicamente números válidos.'
                );
            }

            return numero;
        });
    });

    var n = A.length;

    for (var i = 0; i < n; i++) {

        if (A[i].length !== n) {

            throw new Error(
                'La matriz debe ser cuadrada: debe tener ' +
                'la misma cantidad de filas y columnas.'
            );
        }
    }

    if (n < 2 || n > 5) {

        throw new Error(
            'Utiliza matrices de orden 2 × 2 hasta 5 × 5.'
        );
    }

    return A;
}


/* Formatear números */

function dtNumero(numero) {

    if (!Number.isFinite(numero)) {

        throw new Error(
            'El resultado supera el rango numérico permitido.'
        );
    }

    return Number(numero.toPrecision(12));
}


/* Representación gráfica de matrices */

function dtDibujar(A, filaEliminar, columnaEliminar) {

    var html =
        '<div class="dt-matriz" style="' +
        'grid-template-columns:repeat(' +
        A[0].length + ',auto)">';

    for (var i = 0; i < A.length; i++) {

        for (var j = 0; j < A[i].length; j++) {

            var clase = 'dt-celda';

            if (i === filaEliminar || j === columnaEliminar) {

                clase += ' dt-eliminado';
            }

            html += '<span class="' + clase + '">' +
                dtNumero(A[i][j]) +
                '</span>';
        }
    }

    html += '</div>';

    return html;
}


/* Mostrar mensajes de error */

function dtMostrarError(id, error) {

    var resultado = document.getElementById(id);

    resultado.innerHTML = '';

    var mensaje = document.createElement('div');

    mensaje.className = 'dt-error';

    mensaje.textContent = error.message;

    resultado.appendChild(mensaje);
}


/* Mostrar el resultado final */

function dtResultado(valor) {

    return '<h3>Resultado</h3>' +

        '<div class="dt-formula">det(A) = ' +
        dtNumero(valor) +
        '</div>' +

        '<span class="dt-ok">' +
        '¡Determinante calculado correctamente!' +
        '</span>';
}


/* Determinante de orden 2 × 2 */

function dtDetDos(A) {

    return A[0][0] * A[1][1] -
           A[0][1] * A[1][0];
}


/* Calculadora de orden 2 × 2 */

function dtOrdenDos() {

    try {

        var A = dtLeer('dt-dos-a');

        if (A.length !== 2) {

            throw new Error(
                'Introduce una matriz de orden 2 × 2.'
            );
        }

        var principal = A[0][0] * A[1][1];

        var secundaria = A[0][1] * A[1][0];

        var resultado = dtDetDos(A);

        var html =
            '<div class="dt-operacion">|A| = ' +
            dtDibujar(A) +
            '</div>';

        html += '<h3>Procedimiento</h3>';

        html += '<p class="dt-positivo">' +
            'Diagonal principal: (' +
            A[0][0] + ')(' + A[1][1] + ') = ' +
            dtNumero(principal) +
            '</p>';

        html += '<p class="dt-negativo">' +
            'Diagonal secundaria: (' +
            A[0][1] + ')(' + A[1][0] + ') = ' +
            dtNumero(secundaria) +
            '</p>';

        html += '<div class="dt-formula">' +
            'det(A) = (' + dtNumero(principal) +
            ') − (' + dtNumero(secundaria) +
            ') = ' + dtNumero(resultado) +
            '</div>';

        html += dtResultado(resultado);

        document.getElementById('dt-dos-res')
            .innerHTML = html;

    } catch (e) {

        dtMostrarError('dt-dos-res', e);
    }
}


/* Representación gráfica de Sarrus */

function dtDibujarSarrus(A) {

    var html = '<div class="dt-sarrus">';

    for (var i = 0; i < 3; i++) {

        for (var j = 0; j < 5; j++) {

            var clase = j >= 3 ? 'dt-repetida' : '';

            html += '<span class="' + clase + '">' +
                dtNumero(A[i][j % 3]) +
                '</span>';
        }
    }

    html +=
        '<svg class="dt-diagonales" viewBox="0 0 210 114">' +

        '<g stroke="#1a8a6a" stroke-width="3" opacity="0.55">' +

        '<line x1="21" y1="19" x2="105" y2="95"/>' +

        '<line x1="63" y1="19" x2="147" y2="95"/>' +

        '<line x1="105" y1="19" x2="189" y2="95"/>' +

        '</g>' +

        '<g stroke="#d65b45" stroke-width="3" ' +
        'stroke-dasharray="5 4" opacity="0.65">' +

        '<line x1="21" y1="95" x2="105" y2="19"/>' +

        '<line x1="63" y1="95" x2="147" y2="19"/>' +

        '<line x1="105" y1="95" x2="189" y2="19"/>' +

        '</g></svg></div>';

    html += '<div class="dt-leyenda">' +

        '<span class="dt-positivo">' +
        '↘ Diagonales que se suman</span>' +

        '<span class="dt-negativo">' +
        '↗ Diagonales que se restan</span>' +

        '</div>';

    return html;
}


/* Calculadora del método de Sarrus */

function dtSarrus() {

    try {

        var A = dtLeer('dt-sarrus-a');

        if (A.length !== 3) {

            throw new Error(
                'El método de Sarrus solo admite ' +
                'matrices de orden 3 × 3.'
            );
        }

        var descendentes = [];
        var ascendentes = [];

        var sumaDescendentes = 0;
        var sumaAscendentes = 0;

        var html =
            '<h3>Matriz original</h3>' +

            '<div class="dt-operacion">|A| = ' +
            dtDibujar(A) +
            '</div>';

        html += '<h3>Repetición de columnas</h3>';

        html += dtDibujarSarrus(A);

        html += '<h3>Paso 1. Diagonales descendentes</h3>';

        html += '<div class="dt-paso">';

        for (var j = 0; j < 3; j++) {

            var a = A[0][j];

            var b = A[1][(j + 1) % 3];

            var c = A[2][(j + 2) % 3];

            var producto = a * b * c;

            descendentes.push(producto);

            sumaDescendentes += producto;

            html += '<p>(' + a + ')(' +
                b + ')(' + c + ') = ' +
                dtNumero(producto) +
                '</p>';
        }

        html += '<p class="dt-positivo">Suma = ' +

            descendentes.map(function (v) {
                return '(' + dtNumero(v) + ')';
            }).join(' + ') +

            ' = ' + dtNumero(sumaDescendentes) +
            '</p></div>';


        html += '<h3>Paso 2. Diagonales ascendentes</h3>';

        html += '<div class="dt-paso">';

        for (var j = 0; j < 3; j++) {

            var a = A[2][j];

            var b = A[1][(j + 1) % 3];

            var c = A[0][(j + 2) % 3];

            var producto = a * b * c;

            ascendentes.push(producto);

            sumaAscendentes += producto;

            html += '<p>(' + a + ')(' +
                b + ')(' + c + ') = ' +
                dtNumero(producto) +
                '</p>';
        }

        html += '<p class="dt-negativo">Suma = ' +

            ascendentes.map(function (v) {
                return '(' + dtNumero(v) + ')';
            }).join(' + ') +

            ' = ' + dtNumero(sumaAscendentes) +
            '</p></div>';


        var resultado =
            sumaDescendentes - sumaAscendentes;

        html += '<h3>Paso 3. Restar los resultados</h3>';

        html += '<div class="dt-formula">' +

            'det(A) = (' +
            dtNumero(sumaDescendentes) +
            ') − (' +
            dtNumero(sumaAscendentes) +
            ') = ' +
            dtNumero(resultado) +

            '</div>';

        html += dtResultado(resultado);

        document.getElementById('dt-sarrus-res')
            .innerHTML = html;

    } catch (e) {

        dtMostrarError('dt-sarrus-res', e);
    }
}


/* Obtener una submatriz */

function dtMenor(A, fila, columna) {

    return A.filter(function (_, i) {

        return i !== fila;

    }).map(function (r) {

        return r.filter(function (_, j) {

            return j !== columna;
        });
    });
}


/* Obtener el signo de un cofactor */

function dtSigno(i, j) {

    return (i + j) % 2 === 0 ? 1 : -1;
}


/* Determinante mediante recursividad */

function dtDeterminante(A) {

    var n = A.length;

    if (n === 1) {

        return A[0][0];
    }

    if (n === 2) {

        return dtDetDos(A);
    }

    var resultado = 0;

    for (var j = 0; j < n; j++) {

        if (A[0][j] === 0) {
            continue;
        }

        var menor = dtMenor(A, 0, j);

        var signo = dtSigno(0, j);

        resultado += A[0][j] *
                     signo *
                     dtDeterminante(menor);
    }

    return resultado;
}


/* Mostrar desarrollo de un menor */

function dtDesarrollarMenor(A) {

    if (A.length === 1) {

        return '<p>Determinante = ' +
            dtNumero(A[0][0]) +
            '</p>';
    }

    if (A.length === 2) {

        return '<p>(' + A[0][0] +
            ')(' + A[1][1] +
            ') − (' + A[0][1] +
            ')(' + A[1][0] +
            ') = ' + dtNumero(dtDetDos(A)) +
            '</p>';
    }

    var productos = [];

    for (var j = 0; j < A.length; j++) {

        var menor = dtMenor(A, 0, j);

        var determinante = dtDeterminante(menor);

        productos.push(
            '(' + A[0][j] + ')(' +
            dtSigno(0, j) + ')(' +
            dtNumero(determinante) + ')'
        );
    }

    return '<p>Expansión por la primera fila:</p>' +

        '<p>' + productos.join(' + ') +
        ' = ' + dtNumero(dtDeterminante(A)) +
        '</p>';
}


/* Calculadora del método de cofactores */

function dtCofactores() {

    try {

        var A = dtLeer('dt-cofactor-a');

        var n = A.length;

        var tipo = document.getElementById(
            'dt-cofactor-tipo'
        ).value;

        var indice = Number(
            document.getElementById(
                'dt-cofactor-indice'
            ).value
        );

        if (indice >= n) {

            throw new Error(
                'La fila o columna seleccionada ' +
                'no existe en esta matriz.'
            );
        }

        var resultado = 0;

        var productos = [];

        var html =
            '<h3>Matriz original</h3>' +

            '<div class="dt-operacion">|A| = ' +
            dtDibujar(A) +
            '</div>';

        html += '<p>Desarrollando por la ' +
            tipo + ' número ' +
            (indice + 1) +
            '.</p>';

        for (var k = 0; k < n; k++) {

            var i = tipo === 'fila' ? indice : k;

            var j = tipo === 'fila' ? k : indice;

            var elemento = A[i][j];

            var menor = dtMenor(A, i, j);

            var determinanteMenor = dtDeterminante(menor);

            var signo = dtSigno(i, j);

            var cofactor = signo * determinanteMenor;

            var producto = elemento * cofactor;

            resultado += producto;

            productos.push(producto);

            var posicion =
                (i + 1) + ',' + (j + 1);

            html += '<h3>Paso ' + (k + 1) +

                '. Cofactor C<sub>' +
                posicion +
                '</sub></h3>';

            html += '<div class="dt-paso">';

            html += '<p>Eliminamos la fila ' +
                (i + 1) + ' y la columna ' +
                (j + 1) + '.</p>';

            html += '<div class="dt-operacion">' +

                dtDibujar(A, i, j) +

                ' → ' +

                dtDibujar(menor) +

                '</div>';

            html += dtDesarrollarMenor(menor);

            html += '<p>M<sub>' +
                posicion +
                '</sub> = ' +
                dtNumero(determinanteMenor) +
                '</p>';

            html += '<p>C<sub>' +
                posicion +
                '</sub> = (−1)<sup>' +
                (i + 1) + '+' + (j + 1) +
                '</sup>(' +
                dtNumero(determinanteMenor) +
                ') = ' +
                dtNumero(cofactor) +
                '</p>';

            html += '<p class="' +

                (producto < 0
                    ? 'dt-negativo'
                    : 'dt-positivo') +

                '">a<sub>' +
                posicion +
                '</sub>C<sub>' +
                posicion +
                '</sub> = (' +
                elemento + ')(' +
                dtNumero(cofactor) +
                ') = ' +
                dtNumero(producto) +
                '</p>';

            html += '</div>';
        }

        html += '<h3>Paso ' + (n + 1) +
            '. Sumar los productos</h3>';

        html += '<div class="dt-formula">' +

            'det(A) = ' +

            productos.map(function (v) {
                return '(' + dtNumero(v) + ')';
            }).join(' + ') +

            ' = ' + dtNumero(resultado) +

            '</div>';

        html += dtResultado(resultado);

        document.getElementById('dt-cofactor-res')
            .innerHTML = html;

    } catch (e) {

        dtMostrarError('dt-cofactor-res', e);
    }
}