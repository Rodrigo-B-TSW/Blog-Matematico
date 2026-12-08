contenidoEntrada = `
<style>
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&family=Quicksand:wght@500;700&display=swap');

    .mt {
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

    .mt h2, .mt h3, .mt .mt-head {
        font-family: 'Quicksand', 'Nunito', sans-serif;
    }

    .mt h2 {
        color: var(--oceano);
        margin-bottom: 4px;
    }

    .mt h3 {
        color: var(--azul);
        margin: 18px 0 6px;
        font-size: 16px;
    }

    .mt p {
        background: none;
        padding: 0;
        margin: 6px 0;
        font-size: 15px;
    }

    .mt .mt-intro {
        color: #4d6a7c;
    }

    .mt .mt-acciones {
        margin: 12px 0 16px;
    }

    .mt .mt-link {
        background: none;
        border: none;
        color: var(--azul);
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        padding: 0;
        margin-right: 14px;
    }

    .mt .mt-link:hover {
        color: var(--aqua);
        text-decoration: underline;
    }

    /* Tarjetas desplegables */

    .mt .mt-card {
        border: 1px solid var(--borde);
        border-radius: 10px;
        margin-bottom: 12px;
        overflow: hidden;
        background: #fff;
    }

    .mt .mt-head {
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

    .mt .mt-head:hover {
        background: #d6eff6;
    }

    .mt .mt-num {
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

    .mt .mt-flecha {
        margin-left: auto;
        transition: transform 0.25s;
        color: var(--aqua);
    }

    .mt .mt-card.abierto .mt-flecha {
        transform: rotate(180deg);
    }

    .mt .mt-body {
        display: none;
        padding: 6px 18px 18px;
    }

    .mt .mt-card.abierto .mt-body {
        display: block;
    }

    /* Fórmulas destacadas */

    .mt .mt-formula {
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

    .mt .mt-regla {
        padding-left: 20px;
        margin: 6px 0;
        font-size: 15px;
    }

    .mt .mt-error {
        border-left: 4px solid var(--coral);
        background: #fff4f1;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 14px;
        margin: 10px 0;
    }

    /* Representación de matrices */

    .mt .mt-operacion {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        margin: 14px 0;
        color: var(--oceano);
        font-weight: 700;
        font-size: 17px;
    }

    .mt .mt-matriz {
        display: inline-flex;
        flex-direction: column;
        border-left: 2px solid var(--oceano);
        border-right: 2px solid var(--oceano);
        border-radius: 5px;
        padding: 6px 10px;
        width: max-content;
        vertical-align: middle;
    }

    .mt .mt-fila {
        display: flex;
        justify-content: center;
    }

    .mt .mt-celda {
        min-width: 34px;
        padding: 3px 6px;
        text-align: center;
    }

    .mt .mt-dimension {
        font-size: 13px;
        color: #4d6a7c;
        font-weight: 400;
    }

    /* Mini calculadoras */

    .mt .mt-calc {
        border: 1px dashed var(--aqua);
        border-radius: 8px;
        padding: 12px 14px;
        margin-top: 14px;
    }

    .mt .mt-calc strong {
        color: var(--azul);
    }

    .mt .mt-pista {
        display: block;
        font-size: 13px;
        color: #4d6a7c;
        margin: 4px 0 8px;
    }

    .mt .mt-entradas {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        margin: 10px 0;
    }

    .mt .mt-calc textarea,
    .mt .mt-calc input {
        padding: 6px 8px;
        border: 1px solid var(--borde);
        border-radius: 6px;
        font-family: inherit;
        font-size: 15px;
        color: var(--oceano);
        background: #fff;
    }

    .mt .mt-calc textarea {
        display: block;
        width: 145px;
        height: 65px;
        resize: vertical;
        margin-top: 4px;
    }

    .mt .mt-calc input {
        width: 70px;
    }

    .mt .mt-calc textarea:focus,
    .mt .mt-calc input:focus {
        outline: 2px solid var(--aqua);
    }

    .mt .mt-btn {
        background: var(--azul);
        color: #fff;
        border: none;
        border-radius: 6px;
        padding: 6px 14px;
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
    }

    .mt .mt-btn:hover {
        background: var(--aqua);
    }

    .mt .mt-resultado {
        margin-top: 10px;
        font-size: 15px;
        color: var(--oceano);
        overflow-x: auto;
    }

    .mt .mt-ok {
        color: #1a8a6a;
        font-weight: 700;
    }
</style>

<section class="mt">

    <h2>Matrices: Suma, Resta y Multiplicación</h2>

    <p class="mt-intro">
        Las matrices son arreglos rectangulares de números
        organizados en filas y columnas. Permiten representar
        información y realizar operaciones matemáticas de
        manera ordenada.
    </p>

    <div class="mt-acciones">
        <button class="mt-link" onclick="mtTodo(true)">
            ＋ Abrir todo
        </button>

        <button class="mt-link" onclick="mtTodo(false)">
            － Cerrar todo
        </button>
    </div>


    <!-- 1. Introducción a las matrices -->

    <div class="mt-card abierto" id="mt-c1">

        <button class="mt-head" onclick="mtToggle('mt-c1')">
            <span class="mt-num">1</span>
            Introducción a las matrices
            <span class="mt-flecha">▾</span>
        </button>

        <div class="mt-body">

            <p>
                Una matriz es un conjunto de elementos
                distribuidos en filas horizontales y
                columnas verticales.
            </p>

            <div class="mt-formula">
                A = (a<sub>ij</sub>)<sub>m × n</sub>
            </div>

            <h3>Elementos de una matriz</h3>

            <ul class="mt-regla">
                <li>
                    <strong>Filas (m):</strong>
                    agrupaciones horizontales.
                </li>

                <li>
                    <strong>Columnas (n):</strong>
                    agrupaciones verticales.
                </li>

                <li>
                    <strong>Elemento a<sub>ij</sub>:</strong>
                    número ubicado en la fila i y columna j.
                </li>

                <li>
                    <strong>Dimensión:</strong>
                    cantidad de filas por cantidad de columnas.
                </li>
            </ul>

            <h3>Ejemplo</h3>

            <div class="mt-operacion">

                A =

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">1</span>
                        <span class="mt-celda">2</span>
                        <span class="mt-celda">3</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">4</span>
                        <span class="mt-celda">5</span>
                        <span class="mt-celda">6</span>
                    </div>
                </div>

                <span class="mt-dimension">
                    Dimensión: 2 × 3
                </span>

            </div>

            <p>
                Esta matriz tiene 2 filas y 3 columnas.
                El elemento a<sub>23</sub> es 6, porque
                se encuentra en la segunda fila y tercera
                columna.
            </p>

            <h3>Tipos de matrices</h3>

            <ul class="mt-regla">
                <li>
                    <strong>Matriz fila:</strong>
                    tiene una sola fila.
                </li>

                <li>
                    <strong>Matriz columna:</strong>
                    tiene una sola columna.
                </li>

                <li>
                    <strong>Matriz cuadrada:</strong>
                    tiene el mismo número de filas y columnas.
                </li>

                <li>
                    <strong>Matriz rectangular:</strong>
                    tiene diferente número de filas y columnas.
                </li>

                <li>
                    <strong>Matriz nula:</strong>
                    todos sus elementos son cero.
                </li>

                <li>
                    <strong>Matriz identidad:</strong>
                    matriz cuadrada con unos en la diagonal
                    principal y ceros en las demás posiciones.
                </li>
            </ul>

            <div class="mt-error">
                Error común: la dimensión de una matriz se
                escribe primero con las filas y después con
                las columnas, no al revés.
            </div>

        </div>
    </div>


    <!-- 2. Suma de matrices -->

    <div class="mt-card" id="mt-c2">

        <button class="mt-head" onclick="mtToggle('mt-c2')">
            <span class="mt-num">2</span>
            Suma de matrices
            <span class="mt-flecha">▾</span>
        </button>

        <div class="mt-body">

            <p>
                Consiste en sumar los elementos que se
                encuentran en la misma posición de dos
                matrices.
            </p>

            <div class="mt-formula">
                C = A + B<br>
                c<sub>ij</sub> =
                a<sub>ij</sub> + b<sub>ij</sub>
            </div>

            <h3>Regla</h3>

            <ul class="mt-regla">
                <li>
                    Ambas matrices deben tener las mismas
                    dimensiones.
                </li>

                <li>
                    Se suman los elementos correspondientes
                    de cada posición.
                </li>

                <li>
                    La matriz resultante conserva las
                    dimensiones originales.
                </li>
            </ul>

            <h3>Ejemplo</h3>

            <div class="mt-operacion">

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">1</span>
                        <span class="mt-celda">2</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">3</span>
                        <span class="mt-celda">4</span>
                    </div>
                </div>

                +

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">5</span>
                        <span class="mt-celda">6</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">7</span>
                        <span class="mt-celda">8</span>
                    </div>
                </div>

                =

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">6</span>
                        <span class="mt-celda">8</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">10</span>
                        <span class="mt-celda">12</span>
                    </div>
                </div>

            </div>

            <h3>Procedimiento</h3>

            <p>c<sub>11</sub> = 1 + 5 = 6</p>
            <p>c<sub>12</sub> = 2 + 6 = 8</p>
            <p>c<sub>21</sub> = 3 + 7 = 10</p>
            <p>c<sub>22</sub> = 4 + 8 = 12</p>

            <p>
                La suma de matrices es conmutativa:
                <strong>A + B = B + A.</strong>
            </p>

            <div class="mt-error">
                Error común: no se pueden sumar matrices
                de dimensiones diferentes, aunque tengan
                la misma cantidad total de elementos.
            </div>

            <div class="mt-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="mt-pista">
                    Escribe una fila por línea y separa
                    los números con espacios o comas.
                    Puedes utilizar números negativos y decimales.
                </span>

                <div class="mt-entradas">

                    <label>
                        Matriz A
                        <textarea id="mt-suma-a">1 2
3 4</textarea>
                    </label>

                    <label>
                        Matriz B
                        <textarea id="mt-suma-b">5 6
7 8</textarea>
                    </label>

                </div>

                <button class="mt-btn" onclick="mtSuma()">
                    Calcular
                </button>

                <div class="mt-resultado"
                     id="mt-suma-res"></div>

            </div>
        </div>
    </div>


    <!-- 3. Resta de matrices -->

    <div class="mt-card" id="mt-c3">

        <button class="mt-head" onclick="mtToggle('mt-c3')">
            <span class="mt-num">3</span>
            Resta de matrices
            <span class="mt-flecha">▾</span>
        </button>

        <div class="mt-body">

            <p>
                Consiste en restar los elementos de la
                segunda matriz a los elementos correspondientes
                de la primera.
            </p>

            <div class="mt-formula">
                C = A − B<br>
                c<sub>ij</sub> =
                a<sub>ij</sub> − b<sub>ij</sub>
            </div>

            <h3>Regla</h3>

            <ul class="mt-regla">
                <li>
                    Las matrices deben tener las mismas
                    dimensiones.
                </li>

                <li>
                    Se resta cada elemento de B al elemento
                    correspondiente de A.
                </li>

                <li>
                    El resultado conserva las dimensiones
                    originales.
                </li>
            </ul>

            <h3>Ejemplo</h3>

            <div class="mt-operacion">

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">8</span>
                        <span class="mt-celda">5</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">6</span>
                        <span class="mt-celda">3</span>
                    </div>
                </div>

                −

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">2</span>
                        <span class="mt-celda">4</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">1</span>
                        <span class="mt-celda">5</span>
                    </div>
                </div>

                =

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">6</span>
                        <span class="mt-celda">1</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">5</span>
                        <span class="mt-celda">−2</span>
                    </div>
                </div>

            </div>

            <h3>Procedimiento</h3>

            <p>c<sub>11</sub> = 8 − 2 = 6</p>
            <p>c<sub>12</sub> = 5 − 4 = 1</p>
            <p>c<sub>21</sub> = 6 − 1 = 5</p>
            <p>c<sub>22</sub> = 3 − 5 = −2</p>

            <p>
                A diferencia de la suma, la resta no es
                conmutativa. Generalmente,
                <strong>A − B ≠ B − A.</strong>
            </p>

            <div class="mt-error">
                Error común: al restar un número negativo,
                los signos se convierten en una suma.
                Por ejemplo: 5 − (−3) = 8.
            </div>

            <div class="mt-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="mt-pista">
                    Escribe una fila por línea y separa
                    los elementos con espacios o comas.
                </span>

                <div class="mt-entradas">

                    <label>
                        Matriz A
                        <textarea id="mt-resta-a">8 5
6 3</textarea>
                    </label>

                    <label>
                        Matriz B
                        <textarea id="mt-resta-b">2 4
1 5</textarea>
                    </label>

                </div>

                <button class="mt-btn" onclick="mtResta()">
                    Calcular
                </button>

                <div class="mt-resultado"
                     id="mt-resta-res"></div>

            </div>
        </div>
    </div>


    <!-- 4. Multiplicación por un escalar -->

    <div class="mt-card" id="mt-c4">

        <button class="mt-head" onclick="mtToggle('mt-c4')">
            <span class="mt-num">4</span>
            Multiplicación por un escalar
            <span class="mt-flecha">▾</span>
        </button>

        <div class="mt-body">

            <p>
                Consiste en multiplicar todos los elementos
                de una matriz por un mismo número,
                denominado escalar.
            </p>

            <div class="mt-formula">
                C = kA<br>
                c<sub>ij</sub> = k · a<sub>ij</sub>
            </div>

            <h3>Regla</h3>

            <ul class="mt-regla">
                <li>Identificar el valor del escalar k.</li>

                <li>
                    Multiplicar cada elemento de la matriz
                    por dicho valor.
                </li>

                <li>
                    Conservar las dimensiones de la matriz.
                </li>
            </ul>

            <h3>Ejemplo</h3>

            <div class="mt-operacion">

                3 ×

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">2</span>
                        <span class="mt-celda">−1</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">4</span>
                        <span class="mt-celda">3</span>
                    </div>
                </div>

                =

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">6</span>
                        <span class="mt-celda">−3</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">12</span>
                        <span class="mt-celda">9</span>
                    </div>
                </div>

            </div>

            <h3>Procedimiento</h3>

            <p>c<sub>11</sub> = 3(2) = 6</p>
            <p>c<sub>12</sub> = 3(−1) = −3</p>
            <p>c<sub>21</sub> = 3(4) = 12</p>
            <p>c<sub>22</sub> = 3(3) = 9</p>

            <p>
                Si el escalar es cero, el resultado será
                una matriz nula. Si es uno, la matriz
                permanecerá igual.
            </p>

            <div class="mt-error">
                Error común: el escalar debe multiplicar
                todos los elementos de la matriz, no
                solamente los de la diagonal principal.
            </div>

            <div class="mt-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="mt-pista">
                    Introduce un escalar y una matriz de
                    cualquier dimensión admitida.
                </span>

                <div class="mt-entradas">

                    <label>
                        Escalar k =
                        <input type="number"
                               id="mt-escalar-k"
                               step="any"
                               value="3">
                    </label>

                    <label>
                        Matriz A
                        <textarea id="mt-escalar-a">2 -1
4 3</textarea>
                    </label>

                </div>

                <button class="mt-btn" onclick="mtEscalar()">
                    Calcular
                </button>

                <div class="mt-resultado"
                     id="mt-escalar-res"></div>

            </div>
        </div>
    </div>


    <!-- 5. Multiplicación entre matrices -->

    <div class="mt-card" id="mt-c5">

        <button class="mt-head" onclick="mtToggle('mt-c5')">
            <span class="mt-num">5</span>
            Multiplicación entre matrices
            <span class="mt-flecha">▾</span>
        </button>

        <div class="mt-body">

            <p>
                La multiplicación entre matrices consiste
                en combinar las filas de la primera matriz
                con las columnas de la segunda, multiplicando
                sus elementos correspondientes y sumando
                los productos.
            </p>

            <div class="mt-formula">
                A<sub>m × n</sub> · B<sub>n × p</sub>
                = C<sub>m × p</sub>
            </div>

            <div class="mt-formula">
                c<sub>ij</sub> =
                Σ<sub>k=1</sub><sup>n</sup>
                a<sub>ik</sub>b<sub>kj</sub>
            </div>

            <h3>Regla</h3>

            <ul class="mt-regla">
                <li>
                    El número de columnas de A debe ser
                    igual al número de filas de B.
                </li>

                <li>
                    Se multiplica cada elemento de una fila
                    de A por el correspondiente de una
                    columna de B.
                </li>

                <li>
                    Se suman los productos obtenidos.
                </li>

                <li>
                    Se repite el procedimiento para todas
                    las combinaciones de filas y columnas.
                </li>
            </ul>

            <h3>Dimensiones del resultado</h3>

            <div class="mt-formula">

                (2 × <span style="color:var(--aqua)">3</span>)
                ·
                (<span style="color:var(--aqua)">3</span> × 4)
                = (2 × 4)

            </div>

            <p>
                Las dimensiones internas deben coincidir
                y las externas determinan el tamaño
                de la matriz resultante.
            </p>

            <h3>Ejemplo</h3>

            <div class="mt-operacion">

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">1</span>
                        <span class="mt-celda">2</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">3</span>
                        <span class="mt-celda">4</span>
                    </div>
                </div>

                ×

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">5</span>
                        <span class="mt-celda">6</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">7</span>
                        <span class="mt-celda">8</span>
                    </div>
                </div>

                =

                <div class="mt-matriz">
                    <div class="mt-fila">
                        <span class="mt-celda">19</span>
                        <span class="mt-celda">22</span>
                    </div>

                    <div class="mt-fila">
                        <span class="mt-celda">43</span>
                        <span class="mt-celda">50</span>
                    </div>
                </div>

            </div>

            <h3>Procedimiento</h3>

            <p>
                c<sub>11</sub> =
                (1)(5) + (2)(7) = 19
            </p>

            <p>
                c<sub>12</sub> =
                (1)(6) + (2)(8) = 22
            </p>

            <p>
                c<sub>21</sub> =
                (3)(5) + (4)(7) = 43
            </p>

            <p>
                c<sub>22</sub> =
                (3)(6) + (4)(8) = 50
            </p>

            <h3>Propiedades</h3>

            <ul class="mt-regla">
                <li>
                    <strong>Asociativa:</strong>
                    (AB)C = A(BC).
                </li>

                <li>
                    <strong>Distributiva:</strong>
                    A(B + C) = AB + AC.
                </li>

                <li>
                    <strong>Elemento identidad:</strong>
                    AI = IA = A, utilizando matrices identidad
                    de dimensiones compatibles.
                </li>

                <li>
                    <strong>No conmutativa:</strong>
                    generalmente AB ≠ BA.
                </li>
            </ul>

            <div class="mt-error">
                Error común: multiplicar matrices no
                significa multiplicar directamente los
                elementos de la misma posición.
                Se deben combinar filas con columnas.
            </div>

            <div class="mt-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="mt-pista">
                    Introduce matrices compatibles.
                    No es necesario que ambas tengan
                    las mismas dimensiones.
                </span>

                <div class="mt-entradas">

                    <label>
                        Matriz A
                        <textarea id="mt-mult-a">1 2
3 4</textarea>
                    </label>

                    <label>
                        Matriz B
                        <textarea id="mt-mult-b">5 6
7 8</textarea>
                    </label>

                </div>

                <button class="mt-btn" onclick="mtMultiplicar()">
                    Calcular
                </button>

                <div class="mt-resultado"
                     id="mt-mult-res"></div>

            </div>
        </div>
    </div>

</section>`;


/* Abrir y cerrar tarjetas */

function mtToggle(id) {
    document.getElementById(id).classList.toggle('abierto');
}

function mtTodo(abrir) {
    document.querySelectorAll('.mt .mt-card').forEach(function (card) {
        card.classList.toggle('abierto', abrir);
    });
}


/* Leer y validar matrices */

function mtLeer(id) {

    var texto = document.getElementById(id).value.trim();

    if (texto === '') {
        throw new Error('Completa todos los campos.');
    }

    var matriz = texto.split(/\r?\n/).map(function (fila) {

        return fila.trim().split(/[\s,]+/).map(function (valor) {

            var numero = Number(valor);

            if (valor === '' || !Number.isFinite(numero)) {
                throw new Error(
                    'Introduce únicamente valores numéricos válidos.'
                );
            }

            return numero;
        });
    });

    var columnas = matriz[0].length;

    for (var i = 0; i < matriz.length; i++) {

        if (matriz[i].length !== columnas) {
            throw new Error(
                'Todas las filas deben tener la misma cantidad de columnas.'
            );
        }
    }

    if (matriz.length > 10 || columnas > 10) {
        throw new Error(
            'Utiliza matrices de hasta 10 × 10.'
        );
    }

    return matriz;
}


/* Formatear números */

function mtNumero(numero) {

    if (!Number.isFinite(numero)) {
        throw new Error(
            'El resultado supera el rango numérico permitido.'
        );
    }

    return Number(numero.toPrecision(12));
}


/* Representación gráfica de matrices */

function mtDibujar(matriz) {

    var html = '<div class="mt-matriz">';

    matriz.forEach(function (fila) {

        html += '<div class="mt-fila">';

        fila.forEach(function (valor) {

            html += '<span class="mt-celda">' +
                mtNumero(valor) +
                '</span>';
        });

        html += '</div>';
    });

    html += '</div>';

    return html;
}


/* Mostrar resultado y procedimiento */

function mtMostrar(id, operacion, resultado, pasos) {

    var html = operacion;

    html += '<h3>Procedimiento</h3>';

    pasos.forEach(function (paso) {
        html += '<p>' + paso + '</p>';
    });

    html += '<h3>Resultado</h3>';

    html += '<div class="mt-operacion">' +
        mtDibujar(resultado) +
        '</div>';

    html += '<p>Dimensión: ' +
        resultado.length + ' × ' +
        resultado[0].length +
        '</p>';

    html += '<span class="mt-ok">' +
        '¡Operación realizada correctamente!' +
        '</span>';

    document.getElementById(id).innerHTML = html;
}


/* Mostrar errores */

function mtMostrarError(id, error) {

    var resultado = document.getElementById(id);

    resultado.innerHTML = '';

    var mensaje = document.createElement('div');

    mensaje.className = 'mt-error';
    mensaje.textContent = error.message;

    resultado.appendChild(mensaje);
}


/* Validar dimensiones iguales */

function mtMismaDimension(A, B) {

    if (
        A.length !== B.length ||
        A[0].length !== B[0].length
    ) {
        throw new Error(
            'Las matrices deben tener las mismas dimensiones.'
        );
    }
}


/* Suma y resta de matrices */

function mtOperarElementos(A, B, signo) {

    mtMismaDimension(A, B);

    var resultado = [];
    var pasos = [];

    for (var i = 0; i < A.length; i++) {

        resultado[i] = [];

        for (var j = 0; j < A[i].length; j++) {

            var valor;

            if (signo === '+') {
                valor = A[i][j] + B[i][j];
            } else {
                valor = A[i][j] - B[i][j];
            }

            resultado[i][j] = valor;

            pasos.push(
                'c<sub>' + (i + 1) + ',' + (j + 1) +
                '</sub> = (' + A[i][j] + ') ' +
                signo + ' (' + B[i][j] + ') = ' +
                mtNumero(valor)
            );
        }
    }

    return {
        resultado: resultado,
        pasos: pasos
    };
}


/* Calculadora de suma */

function mtSuma() {

    try {

        var A = mtLeer('mt-suma-a');
        var B = mtLeer('mt-suma-b');

        var r = mtOperarElementos(A, B, '+');

        var operacion =
            '<div class="mt-operacion">' +
            mtDibujar(A) + ' + ' +
            mtDibujar(B) + ' = ' +
            mtDibujar(r.resultado) +
            '</div>';

        mtMostrar(
            'mt-suma-res',
            operacion,
            r.resultado,
            r.pasos
        );

    } catch (e) {

        mtMostrarError('mt-suma-res', e);
    }
}


/* Calculadora de resta */

function mtResta() {

    try {

        var A = mtLeer('mt-resta-a');
        var B = mtLeer('mt-resta-b');

        var r = mtOperarElementos(A, B, '-');

        var operacion =
            '<div class="mt-operacion">' +
            mtDibujar(A) + ' − ' +
            mtDibujar(B) + ' = ' +
            mtDibujar(r.resultado) +
            '</div>';

        mtMostrar(
            'mt-resta-res',
            operacion,
            r.resultado,
            r.pasos
        );

    } catch (e) {

        mtMostrarError('mt-resta-res', e);
    }
}


/* Calculadora de multiplicación por un escalar */

function mtEscalar() {

    try {

        var texto = document.getElementById(
            'mt-escalar-k'
        ).value.trim();

        var k = Number(texto);

        if (texto === '' || !Number.isFinite(k)) {
            throw new Error('Introduce un escalar válido.');
        }

        var A = mtLeer('mt-escalar-a');

        var resultado = [];
        var pasos = [];

        for (var i = 0; i < A.length; i++) {

            resultado[i] = [];

            for (var j = 0; j < A[i].length; j++) {

                resultado[i][j] = k * A[i][j];

                pasos.push(
                    'c<sub>' + (i + 1) + ',' + (j + 1) +
                    '</sub> = (' + k + ')(' +
                    A[i][j] + ') = ' +
                    mtNumero(resultado[i][j])
                );
            }
        }

        var operacion =
            '<div class="mt-operacion">' +
            k + ' × ' + mtDibujar(A) + ' = ' +
            mtDibujar(resultado) +
            '</div>';

        mtMostrar(
            'mt-escalar-res',
            operacion,
            resultado,
            pasos
        );

    } catch (e) {

        mtMostrarError('mt-escalar-res', e);
    }
}


/* Calculadora de multiplicación entre matrices */

function mtMultiplicar() {

    try {

        var A = mtLeer('mt-mult-a');
        var B = mtLeer('mt-mult-b');

        if (A[0].length !== B.length) {

            throw new Error(
                'No se pueden multiplicar: las columnas de A ' +
                'deben coincidir con las filas de B.'
            );
        }

        var resultado = [];
        var pasos = [];

        for (var i = 0; i < A.length; i++) {

            resultado[i] = [];

            for (var j = 0; j < B[0].length; j++) {

                var suma = 0;
                var productos = [];

                for (var k = 0; k < B.length; k++) {

                    suma += A[i][k] * B[k][j];

                    productos.push(
                        '(' + A[i][k] + ')(' +
                        B[k][j] + ')'
                    );
                }

                resultado[i][j] = suma;

                pasos.push(
                    'c<sub>' + (i + 1) + ',' + (j + 1) +
                    '</sub> = ' +
                    productos.join(' + ') +
                    ' = ' + mtNumero(suma)
                );
            }
        }

        var operacion =
            '<div class="mt-operacion">' +
            mtDibujar(A) + ' × ' +
            mtDibujar(B) + ' = ' +
            mtDibujar(resultado) +
            '</div>';

        mtMostrar(
            'mt-mult-res',
            operacion,
            resultado,
            pasos
        );

    } catch (e) {

        mtMostrarError('mt-mult-res', e);
    }
}