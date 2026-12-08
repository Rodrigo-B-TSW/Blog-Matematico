contenidoEntrada = `
<style>
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&family=Quicksand:wght@500;700&display=swap');

    .gj {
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

    .gj h2, .gj h3, .gj .gj-head {
        font-family: 'Quicksand', 'Nunito', sans-serif;
    }

    .gj h2 {
        color: var(--oceano);
        margin-bottom: 4px;
    }

    .gj h3 {
        color: var(--azul);
        margin: 18px 0 6px;
        font-size: 16px;
    }

    .gj p {
        background: none;
        padding: 0;
        margin: 6px 0;
        font-size: 15px;
    }

    .gj .gj-intro {
        color: #4d6a7c;
    }

    .gj .gj-acciones {
        margin: 12px 0 16px;
    }

    .gj .gj-link {
        background: none;
        border: none;
        color: var(--azul);
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        padding: 0;
        margin-right: 14px;
    }

    .gj .gj-link:hover {
        color: var(--aqua);
        text-decoration: underline;
    }

    /* Tarjetas desplegables */

    .gj .gj-card {
        border: 1px solid var(--borde);
        border-radius: 10px;
        margin-bottom: 12px;
        overflow: hidden;
        background: #fff;
    }

    .gj .gj-head {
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

    .gj .gj-head:hover {
        background: #d6eff6;
    }

    .gj .gj-num {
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

    .gj .gj-flecha {
        margin-left: auto;
        transition: transform 0.25s;
        color: var(--aqua);
    }

    .gj .gj-card.abierto .gj-flecha {
        transform: rotate(180deg);
    }

    .gj .gj-body {
        display: none;
        padding: 6px 18px 18px;
    }

    .gj .gj-card.abierto .gj-body {
        display: block;
    }

    /* Fórmulas destacadas */

    .gj .gj-formula {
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

    .gj .gj-regla {
        padding-left: 20px;
        margin: 6px 0;
        font-size: 15px;
    }

    .gj .gj-error {
        border-left: 4px solid var(--coral);
        background: #fff4f1;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 14px;
        margin: 10px 0;
    }

    /* Representación de matrices aumentadas */

    .gj .gj-operacion {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        margin: 14px 0;
        color: var(--oceano);
        font-size: 17px;
        font-weight: 700;
    }

    .gj .gj-matriz {
        display: inline-grid;
        border-left: 2px solid var(--oceano);
        border-right: 2px solid var(--oceano);
        border-radius: 4px;
        padding: 6px 8px;
        width: max-content;
        vertical-align: middle;
    }

    .gj .gj-celda {
        min-width: 34px;
        padding: 4px 9px;
        text-align: center;
    }

    .gj .gj-aumentada {
        border-left: 2px solid var(--aqua);
        background: #f3fafc;
        color: var(--azul);
    }

    .gj .gj-pivote {
        background: #c5edf4;
        color: var(--oceano);
        font-weight: 700;
        border-radius: 4px;
    }

    .gj .gj-fila-activa {
        background: var(--espuma);
    }

    .gj .gj-cero {
        color: #91a9b6;
    }

    .gj .gj-orden3 {
        grid-template-columns: repeat(3, auto);
    }

    .gj .gj-orden4 {
        grid-template-columns: repeat(4, auto);
    }

    .gj .gj-paso {
        background: #f7fbfd;
        border: 1px solid var(--borde);
        border-radius: 8px;
        padding: 10px 14px;
        margin: 10px 0;
        overflow-x: auto;
    }

    .gj .gj-etiqueta {
        color: var(--azul);
        font-size: 14px;
        font-weight: 700;
    }

    .gj .gj-ok {
        color: #1a8a6a;
        font-weight: 700;
    }

    /* Tipos de soluciones */

    .gj .gj-solucion {
        border: 1px solid var(--borde);
        border-radius: 8px;
        padding: 12px 14px;
        margin: 12px 0;
    }

    .gj .gj-unica {
        border-left: 4px solid #1a8a6a;
    }

    .gj .gj-infinita {
        border-left: 4px solid var(--azul);
    }

    .gj .gj-ninguna {
        border-left: 4px solid var(--coral);
    }

    /* Tabla comparativa */

    .gj .gj-tabla {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
        margin: 14px 0;
    }

    .gj .gj-tabla th {
        background: var(--espuma);
        color: var(--oceano);
        padding: 10px;
        text-align: left;
        border: 1px solid var(--borde);
    }

    .gj .gj-tabla td {
        padding: 10px;
        border: 1px solid var(--borde);
        vertical-align: top;
    }

    /* Mini calculadoras */

    .gj .gj-calc {
        border: 1px dashed var(--aqua);
        border-radius: 8px;
        padding: 12px 14px;
        margin-top: 14px;
    }

    .gj .gj-calc strong {
        color: var(--azul);
    }

    .gj .gj-pista {
        display: block;
        font-size: 13px;
        color: #4d6a7c;
        margin: 4px 0 8px;
    }

    .gj .gj-calc textarea,
    .gj .gj-calc select {
        padding: 6px 8px;
        border: 1px solid var(--borde);
        border-radius: 6px;
        font-family: inherit;
        font-size: 15px;
        color: var(--oceano);
        background: #fff;
    }

    .gj .gj-calc textarea {
        display: block;
        width: 210px;
        max-width: 90%;
        height: 95px;
        resize: vertical;
        margin: 8px 0;
    }

    .gj .gj-calc textarea:focus,
    .gj .gj-calc select:focus {
        outline: 2px solid var(--aqua);
    }

    .gj .gj-btn {
        background: var(--azul);
        color: #fff;
        border: none;
        border-radius: 6px;
        padding: 6px 14px;
        font-family: inherit;
        font-size: 14px;
        cursor: pointer;
        margin: 6px 4px 6px 0;
    }

    .gj .gj-btn:hover {
        background: var(--aqua);
    }

    .gj .gj-resultado {
        margin-top: 10px;
        font-size: 15px;
        color: var(--oceano);
        overflow-x: auto;
    }

    .gj .gj-leyenda {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
        font-size: 13px;
        margin: 8px 0;
    }

    .gj .gj-muestra {
        display: inline-block;
        width: 13px;
        height: 13px;
        border-radius: 3px;
        background: #c5edf4;
        vertical-align: middle;
        margin-right: 4px;
    }
</style>

<section class="gj">

    <h2>Matrices: Método de Gauss y Gauss-Jordan</h2>

    <p class="gj-intro">
        Los métodos de Gauss y Gauss-Jordan son procedimientos
        algebraicos utilizados para resolver sistemas de
        ecuaciones lineales mediante transformaciones
        sucesivas de una matriz aumentada.
    </p>

    <div class="gj-acciones">

        <button class="gj-link" onclick="gjTodo(true)">
            ＋ Abrir todo
        </button>

        <button class="gj-link" onclick="gjTodo(false)">
            － Cerrar todo
        </button>

    </div>


    <!-- 1. Sistemas de ecuaciones y matrices aumentadas -->

    <div class="gj-card abierto" id="gj-c1">

        <button class="gj-head" onclick="gjToggle('gj-c1')">
            <span class="gj-num">1</span>
            Sistemas de ecuaciones y matrices aumentadas
            <span class="gj-flecha">▾</span>
        </button>

        <div class="gj-body">

            <p>
                Un sistema de ecuaciones lineales es un
                conjunto de ecuaciones que comparten
                incógnitas y deben cumplirse simultáneamente.
            </p>

            <p>
                Para resolverlo mediante Gauss o Gauss-Jordan,
                primero debemos representar sus coeficientes
                y términos independientes en una matriz.
            </p>

            <div class="gj-formula">
                AX = B
            </div>

            <h3>Elementos del sistema</h3>

            <ul class="gj-regla">

                <li>
                    <strong>A:</strong>
                    matriz de coeficientes.
                </li>

                <li>
                    <strong>X:</strong>
                    vector de incógnitas.
                </li>

                <li>
                    <strong>B:</strong>
                    vector de términos independientes.
                </li>

            </ul>

            <h3>¿Qué es una matriz aumentada?</h3>

            <p>
                Es una matriz que reúne los coeficientes
                de las incógnitas y los términos independientes
                de un sistema de ecuaciones.
            </p>

            <div class="gj-formula">
                [A | B]
            </div>

            <h3>Ejemplo</h3>

            <div class="gj-paso">

                <p>x + y + z = 6</p>
                <p>2x + y − z = 1</p>
                <p>x − y + 2z = 5</p>

            </div>

            <p>
                Extraemos los coeficientes de x, y, z
                y los términos independientes.
            </p>

            <div class="gj-operacion">

                [A | B] =

                <div class="gj-matriz gj-orden4">

                    <span class="gj-celda">1</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda gj-aumentada">6</span>

                    <span class="gj-celda">2</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda">−1</span>
                    <span class="gj-celda gj-aumentada">1</span>

                    <span class="gj-celda">1</span>
                    <span class="gj-celda">−1</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda gj-aumentada">5</span>

                </div>

            </div>

            <p>
                Cada fila representa una ecuación y cada
                columna, excepto la última, corresponde
                a una incógnita.
            </p>

            <p>
                La última columna contiene los términos
                independientes y está separada mediante
                una línea vertical.
            </p>

            <h3>¿Qué es un pivote?</h3>

            <p>
                Un pivote es el primer elemento distinto
                de cero de una fila en una matriz escalonada.
                Durante la eliminación se utiliza como
                referencia para generar ceros en su columna.
            </p>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden4">

                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda">3</span>
                    <span class="gj-celda gj-aumentada">4</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">2</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda gj-aumentada">5</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">3</span>
                    <span class="gj-celda gj-aumentada">6</span>

                </div>

            </div>

            <div class="gj-leyenda">

                <span>
                    <span class="gj-muestra"></span>
                    Elementos pivote
                </span>

            </div>

            <div class="gj-error">
                Error común: si una incógnita no aparece
                en una ecuación, su coeficiente es cero.
                No se debe eliminar su columna.
            </div>

        </div>
    </div>


    <!-- 2. Operaciones elementales por filas -->

    <div class="gj-card" id="gj-c2">

        <button class="gj-head" onclick="gjToggle('gj-c2')">
            <span class="gj-num">2</span>
            Operaciones elementales por filas
            <span class="gj-flecha">▾</span>
        </button>

        <div class="gj-body">

            <p>
                Son transformaciones que podemos aplicar
                a las filas de una matriz aumentada sin
                modificar el conjunto de soluciones del
                sistema de ecuaciones original.
            </p>

            <h3>1. Intercambio de filas</h3>

            <div class="gj-formula">
                F<sub>i</sub> ↔ F<sub>j</sub>
            </div>

            <p>
                Consiste en intercambiar la posición
                de dos filas completas.
            </p>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden3">

                    <span class="gj-celda">0</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda gj-aumentada">4</span>

                    <span class="gj-celda">1</span>
                    <span class="gj-celda">3</span>
                    <span class="gj-celda gj-aumentada">5</span>

                </div>

                →

                <div class="gj-matriz gj-orden3">

                    <span class="gj-celda">1</span>
                    <span class="gj-celda">3</span>
                    <span class="gj-celda gj-aumentada">5</span>

                    <span class="gj-celda">0</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda gj-aumentada">4</span>

                </div>

            </div>

            <p>
                Operación realizada:
                F<sub>1</sub> ↔ F<sub>2</sub>.
            </p>

            <h3>2. Multiplicación de una fila por un escalar</h3>

            <div class="gj-formula">
                F<sub>i</sub> ← kF<sub>i</sub>,
                con k ≠ 0
            </div>

            <p>
                Consiste en multiplicar todos los elementos
                de una fila por un mismo número distinto
                de cero.
            </p>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden3">
                    <span class="gj-celda">2</span>
                    <span class="gj-celda">4</span>
                    <span class="gj-celda gj-aumentada">6</span>
                </div>

                →

                <div class="gj-matriz gj-orden3">
                    <span class="gj-celda">1</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda gj-aumentada">3</span>
                </div>

            </div>

            <p>
                Operación realizada:
                F<sub>1</sub> ← F<sub>1</sub> / 2.
            </p>

            <h3>3. Suma de un múltiplo de otra fila</h3>

            <div class="gj-formula">
                F<sub>i</sub> ←
                F<sub>i</sub> + kF<sub>j</sub>,
                con i ≠ j
            </div>

            <p>
                Consiste en sumar o restar a una fila
                un múltiplo de otra fila para modificar
                sus elementos y generar ceros.
            </p>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden3">

                    <span class="gj-celda">1</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda gj-aumentada">3</span>

                    <span class="gj-celda">2</span>
                    <span class="gj-celda">5</span>
                    <span class="gj-celda gj-aumentada">8</span>

                </div>

                →

                <div class="gj-matriz gj-orden3">

                    <span class="gj-celda">1</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda gj-aumentada">3</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda gj-aumentada">2</span>

                </div>

            </div>

            <p>
                Operación realizada:
                F<sub>2</sub> ← F<sub>2</sub> − 2F<sub>1</sub>.
            </p>

            <h3>Procedimiento</h3>

            <div class="gj-paso">

                <p>2 − 2(1) = 0</p>
                <p>5 − 2(2) = 1</p>
                <p>8 − 2(3) = 2</p>

            </div>

            <div class="gj-error">
                Error común: las operaciones deben aplicarse
                a todos los elementos de la fila, incluyendo
                el término independiente. Tampoco se puede
                multiplicar una fila por cero.
            </div>

        </div>
    </div>


    <!-- 3. Método de Gauss -->

    <div class="gj-card" id="gj-c3">

        <button class="gj-head" onclick="gjToggle('gj-c3')">
            <span class="gj-num">3</span>
            Método de eliminación de Gauss
            <span class="gj-flecha">▾</span>
        </button>

        <div class="gj-body">

            <p>
                El método de Gauss, también conocido como
                eliminación gaussiana, consiste en transformar
                una matriz aumentada en una matriz escalonada
                mediante operaciones elementales por filas.
            </p>

            <p>
                Su objetivo es generar ceros debajo de
                cada pivote y resolver posteriormente
                las incógnitas mediante sustitución regresiva.
            </p>

            <h3>Forma escalonada</h3>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden4">

                    <span class="gj-celda gj-pivote">a</span>
                    <span class="gj-celda">b</span>
                    <span class="gj-celda">c</span>
                    <span class="gj-celda gj-aumentada">d</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">e</span>
                    <span class="gj-celda">f</span>
                    <span class="gj-celda gj-aumentada">g</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">h</span>
                    <span class="gj-celda gj-aumentada">i</span>

                </div>

            </div>

            <p>
                En este ejemplo de tres pivotes, los
                elementos a, e y h deben ser distintos
                de cero.
            </p>

            <h3>Regla</h3>

            <ol class="gj-regla">

                <li>
                    Representar el sistema en una
                    matriz aumentada.
                </li>

                <li>
                    Seleccionar un pivote distinto de cero.
                </li>

                <li>
                    Generar ceros debajo del pivote.
                </li>

                <li>
                    Repetir el procedimiento en las
                    siguientes filas y columnas.
                </li>

                <li>
                    Identificar el tipo de solución.
                </li>

                <li>
                    Aplicar sustitución regresiva para
                    encontrar las incógnitas cuando
                    el sistema sea compatible.
                </li>

            </ol>

            <h3>Fórmula de eliminación</h3>

            <div class="gj-formula">

                F<sub>i</sub> ← F<sub>i</sub> −
                (a<sub>ij</sub> / a<sub>pj</sub>)
                F<sub>p</sub>

            </div>

            <p>
                F<sub>p</sub> es la fila del pivote,
                a<sub>pj</sub> es su valor y
                a<sub>ij</sub> es el elemento que
                queremos convertir en cero.
            </p>

            <h3>Ejemplo</h3>

            <div class="gj-paso">

                <p>x + y + z = 6</p>
                <p>2x + y − z = 1</p>
                <p>x − y + 2z = 5</p>

            </div>

            <h3>Paso 1. Matriz aumentada</h3>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden4">

                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda gj-aumentada">6</span>

                    <span class="gj-celda">2</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda">−1</span>
                    <span class="gj-celda gj-aumentada">1</span>

                    <span class="gj-celda">1</span>
                    <span class="gj-celda">−1</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda gj-aumentada">5</span>

                </div>

            </div>

            <h3>Paso 2. Eliminar debajo del primer pivote</h3>

            <div class="gj-paso">

                <p class="gj-etiqueta">
                    F<sub>2</sub> ←
                    F<sub>2</sub> − 2F<sub>1</sub>
                </p>

                <p class="gj-etiqueta">
                    F<sub>3</sub> ←
                    F<sub>3</sub> − F<sub>1</sub>
                </p>

                <div class="gj-operacion">

                    <div class="gj-matriz gj-orden4">

                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda">1</span>
                        <span class="gj-celda">1</span>
                        <span class="gj-celda gj-aumentada">6</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda">−1</span>
                        <span class="gj-celda">−3</span>
                        <span class="gj-celda gj-aumentada">−11</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda">−2</span>
                        <span class="gj-celda">1</span>
                        <span class="gj-celda gj-aumentada">−1</span>

                    </div>

                </div>

            </div>

            <h3>Paso 3. Eliminar debajo del segundo pivote</h3>

            <div class="gj-paso">

                <p class="gj-etiqueta">
                    F<sub>3</sub> ←
                    F<sub>3</sub> − 2F<sub>2</sub>
                </p>

                <div class="gj-operacion">

                    <div class="gj-matriz gj-orden4">

                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda">1</span>
                        <span class="gj-celda">1</span>
                        <span class="gj-celda gj-aumentada">6</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">−1</span>
                        <span class="gj-celda">−3</span>
                        <span class="gj-celda gj-aumentada">−11</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">7</span>
                        <span class="gj-celda gj-aumentada">21</span>

                    </div>

                </div>

            </div>

            <p>
                La matriz ya se encuentra en forma
                escalonada. No es necesario generar
                ceros encima de los pivotes.
            </p>

            <h3>Paso 4. Recuperar las ecuaciones</h3>

            <div class="gj-paso">

                <p>x + y + z = 6</p>
                <p>−y − 3z = −11</p>
                <p>7z = 21</p>

            </div>

            <h3>Paso 5. Sustitución regresiva</h3>

            <div class="gj-paso">

                <p class="gj-etiqueta">Despejamos z:</p>

                <p>7z = 21</p>
                <p>z = 21 / 7</p>
                <p><strong>z = 3</strong></p>

            </div>

            <div class="gj-paso">

                <p class="gj-etiqueta">Sustituimos z para obtener y:</p>

                <p>−y − 3(3) = −11</p>
                <p>−y − 9 = −11</p>
                <p>−y = −2</p>
                <p><strong>y = 2</strong></p>

            </div>

            <div class="gj-paso">

                <p class="gj-etiqueta">Sustituimos y y z para obtener x:</p>

                <p>x + 2 + 3 = 6</p>
                <p>x + 5 = 6</p>
                <p><strong>x = 1</strong></p>

            </div>

            <h3>Resultado</h3>

            <div class="gj-formula">
                x = 1, y = 2, z = 3
            </div>

            <h3>Comprobación</h3>

            <div class="gj-paso">

                <p>1 + 2 + 3 = 6 ✓</p>
                <p>2(1) + 2 − 3 = 1 ✓</p>
                <p>1 − 2 + 2(3) = 5 ✓</p>

            </div>

            <p class="gj-ok">
                Los valores satisfacen las tres ecuaciones.
            </p>

            <div class="gj-error">
                Error común: en el método de Gauss no
                basta con obtener una matriz escalonada.
                Todavía es necesario realizar la
                sustitución regresiva para obtener
                las incógnitas.
            </div>

            <div class="gj-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="gj-pista">
                    Introduce una matriz aumentada.
                    Escribe una ecuación por fila,
                    incluyendo al final su término
                    independiente. Separa los números
                    con espacios o comas.
                </span>

                <label>

                    Matriz aumentada

                    <textarea id="gj-gauss-a">1 1 1 6
2 1 -1 1
1 -1 2 5</textarea>

                </label>

                <button class="gj-btn" onclick="gjGauss()">
                    Resolver
                </button>

                <button class="gj-btn"
                        onclick="gjLimpiar('gj-gauss-a', 'gj-gauss-res')">
                    Limpiar
                </button>

                <div class="gj-resultado"
                     id="gj-gauss-res"></div>

            </div>
        </div>
    </div>


    <!-- 4. Método de Gauss-Jordan -->

    <div class="gj-card" id="gj-c4">

        <button class="gj-head" onclick="gjToggle('gj-c4')">
            <span class="gj-num">4</span>
            Método de Gauss-Jordan
            <span class="gj-flecha">▾</span>
        </button>

        <div class="gj-body">

            <p>
                El método de Gauss-Jordan es una extensión
                del método de Gauss. Consiste en transformar
                la matriz aumentada en su forma escalonada
                reducida por filas.
            </p>

            <p>
                A diferencia de Gauss, se generan ceros
                tanto debajo como encima de los pivotes,
                y cada pivote debe ser igual a uno.
            </p>

            <h3>Forma escalonada reducida</h3>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden4">

                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-aumentada">x</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-aumentada">y</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda gj-aumentada">z</span>

                </div>

            </div>

            <p>
                Cuando un sistema cuadrado tiene solución
                única, la matriz de coeficientes se
                transforma en una matriz identidad.
            </p>

            <div class="gj-formula">
                [A | B] → [I | X]
            </div>

            <h3>Regla</h3>

            <ol class="gj-regla">

                <li>
                    Construir la matriz aumentada.
                </li>

                <li>
                    Seleccionar un pivote distinto de cero.
                </li>

                <li>
                    Dividir la fila entre el valor del pivote
                    para convertirlo en uno.
                </li>

                <li>
                    Generar ceros debajo y encima
                    del pivote.
                </li>

                <li>
                    Repetir el procedimiento con
                    los demás pivotes.
                </li>

                <li>
                    Leer e interpretar las soluciones
                    directamente desde la matriz reducida.
                </li>

            </ol>

            <h3>Fórmulas</h3>

            <p>Normalización del pivote:</p>

            <div class="gj-formula">
                F<sub>p</sub> ←
                F<sub>p</sub> / a<sub>pj</sub>
            </div>

            <p>Eliminación con el pivote normalizado:</p>

            <div class="gj-formula">
                F<sub>i</sub> ←
                F<sub>i</sub> − a<sub>ij</sub>F<sub>p</sub>
            </div>

            <h3>Ejemplo</h3>

            <p>
                Utilizaremos el mismo sistema del método
                de Gauss, partiendo de la matriz escalonada
                que obtuvimos anteriormente.
            </p>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden4">

                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda gj-aumentada">6</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">−1</span>
                    <span class="gj-celda">−3</span>
                    <span class="gj-celda gj-aumentada">−11</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">7</span>
                    <span class="gj-celda gj-aumentada">21</span>

                </div>

            </div>

            <h3>Paso 1. Convertir los pivotes en uno</h3>

            <div class="gj-paso">

                <p class="gj-etiqueta">
                    F<sub>2</sub> ← F<sub>2</sub> / (−1)
                </p>

                <p class="gj-etiqueta">
                    F<sub>3</sub> ← F<sub>3</sub> / 7
                </p>

                <div class="gj-operacion">

                    <div class="gj-matriz gj-orden4">

                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda">1</span>
                        <span class="gj-celda">1</span>
                        <span class="gj-celda gj-aumentada">6</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda">3</span>
                        <span class="gj-celda gj-aumentada">11</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda gj-aumentada">3</span>

                    </div>

                </div>

            </div>

            <h3>Paso 2. Eliminar encima del tercer pivote</h3>

            <div class="gj-paso">

                <p class="gj-etiqueta">
                    F<sub>2</sub> ←
                    F<sub>2</sub> − 3F<sub>3</sub>
                </p>

                <p class="gj-etiqueta">
                    F<sub>1</sub> ←
                    F<sub>1</sub> − F<sub>3</sub>
                </p>

                <div class="gj-operacion">

                    <div class="gj-matriz gj-orden4">

                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda">1</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-aumentada">3</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-aumentada">2</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda gj-aumentada">3</span>

                    </div>

                </div>

            </div>

            <h3>Paso 3. Eliminar encima del segundo pivote</h3>

            <div class="gj-paso">

                <p class="gj-etiqueta">
                    F<sub>1</sub> ←
                    F<sub>1</sub> − F<sub>2</sub>
                </p>

                <div class="gj-operacion">

                    <div class="gj-matriz gj-orden4">

                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-aumentada">1</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-aumentada">2</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda gj-aumentada">3</span>

                    </div>

                </div>

            </div>

            <h3>Paso 4. Interpretar el resultado</h3>

            <p>
                La matriz de coeficientes se ha convertido
                en la matriz identidad. Los valores de las
                incógnitas se encuentran directamente en
                la última columna.
            </p>

            <div class="gj-formula">
                x = 1, y = 2, z = 3
            </div>

            <p class="gj-ok">
                El resultado coincide con el obtenido
                mediante el método de Gauss.
            </p>

            <div class="gj-error">
                Error común: Gauss-Jordan no termina al
                generar ceros debajo de los pivotes.
                También se deben generar ceros encima
                de ellos y convertirlos en uno.
            </div>

            <div class="gj-calc">

                <strong>Compruébalo con tus datos</strong>

                <span class="gj-pista">
                    Introduce una matriz aumentada.
                    La calculadora mostrará todas las
                    operaciones realizadas hasta obtener
                    la forma escalonada reducida.
                </span>

                <label>

                    Matriz aumentada

                    <textarea id="gj-jordan-a">1 1 1 6
2 1 -1 1
1 -1 2 5</textarea>

                </label>

                <button class="gj-btn" onclick="gjJordan()">
                    Resolver
                </button>

                <button class="gj-btn"
                        onclick="gjLimpiar('gj-jordan-a', 'gj-jordan-res')">
                    Limpiar
                </button>

                <div class="gj-resultado"
                     id="gj-jordan-res"></div>

            </div>
        </div>
    </div>


    <!-- 5. Tipos de soluciones -->

    <div class="gj-card" id="gj-c5">

        <button class="gj-head" onclick="gjToggle('gj-c5')">
            <span class="gj-num">5</span>
            Tipos de soluciones
            <span class="gj-flecha">▾</span>
        </button>

        <div class="gj-body">

            <p>
                Al resolver un sistema de ecuaciones
                mediante Gauss o Gauss-Jordan, pueden
                presentarse tres tipos de resultados.
            </p>

            <div class="gj-solucion gj-unica">

                <h3>1. Sistema compatible determinado (SCD)</h3>

                <p>
                    El sistema tiene una única solución.
                    Existe un pivote en cada columna
                    correspondiente a una incógnita y
                    no aparecen contradicciones.
                </p>

                <div class="gj-operacion">

                    <div class="gj-matriz gj-orden3">

                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-aumentada">3</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda gj-aumentada">2</span>

                    </div>

                </div>

                <div class="gj-formula">
                    x = 3, y = 2
                </div>

            </div>

            <div class="gj-solucion gj-infinita">

                <h3>2. Sistema compatible indeterminado (SCI)</h3>

                <p>
                    El sistema tiene infinitas soluciones.
                    Existen una o más incógnitas libres
                    y ninguna contradicción.
                </p>

                <div class="gj-operacion">

                    <div class="gj-matriz gj-orden3">

                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda">2</span>
                        <span class="gj-celda gj-aumentada">4</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-aumentada">0</span>

                    </div>

                </div>

                <p>La primera fila representa:</p>

                <p>x + 2y = 4</p>

                <p>
                    Si asignamos y = t, obtenemos
                    x = 4 − 2t.
                </p>

                <div class="gj-formula">
                    x = 4 − 2t, y = t
                </div>

                <p>
                    El parámetro t puede tomar cualquier
                    valor real, generando diferentes
                    soluciones válidas.
                </p>

            </div>

            <div class="gj-solucion gj-ninguna">

                <h3>3. Sistema incompatible (SI)</h3>

                <p>
                    El sistema no tiene solución porque
                    existe una contradicción entre
                    sus ecuaciones.
                </p>

                <div class="gj-operacion">

                    <div class="gj-matriz gj-orden3">

                        <span class="gj-celda gj-pivote">1</span>
                        <span class="gj-celda">2</span>
                        <span class="gj-celda gj-aumentada">4</span>

                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-cero">0</span>
                        <span class="gj-celda gj-aumentada">3</span>

                    </div>

                </div>

                <p>
                    La segunda fila representa:
                </p>

                <div class="gj-formula">
                    0x + 0y = 3 → 0 = 3
                </div>

                <p>
                    Como esta igualdad es imposible,
                    no existe una solución para el sistema.
                </p>

            </div>

            <h3>Clasificación mediante rangos</h3>

            <p>
                El rango de una matriz corresponde al
                número de pivotes que contiene después
                de escalonarla.
            </p>

            <p>
                Si n es el número de incógnitas,
                podemos clasificar el sistema mediante
                el teorema de Rouché-Capelli.
            </p>

            <table class="gj-tabla">

                <thead>

                    <tr>
                        <th>Condición</th>
                        <th>Resultado</th>
                    </tr>

                </thead>

                <tbody>

                    <tr>
                        <td>rango(A) = rango([A|B]) = n</td>
                        <td>Solución única</td>
                    </tr>

                    <tr>
                        <td>rango(A) = rango([A|B]) &lt; n</td>
                        <td>Infinitas soluciones</td>
                    </tr>

                    <tr>
                        <td>rango(A) ≠ rango([A|B])</td>
                        <td>Sin solución</td>
                    </tr>

                </tbody>

            </table>

            <div class="gj-error">
                Error común: encontrar una fila de ceros
                no significa automáticamente que el sistema
                tenga infinitas soluciones. También debemos
                verificar el número de pivotes y descartar
                posibles contradicciones.
            </div>

            <div class="gj-calc">

                <strong>Identifica el tipo de solución</strong>

                <span class="gj-pista">
                    Selecciona un sistema de ejemplo
                    o introduce tu propia matriz aumentada.
                </span>

                <select id="gj-ejemplo-tipo"
                        onchange="gjCargarEjemplo()">

                    <option value="unica">
                        Solución única
                    </option>

                    <option value="infinita">
                        Infinitas soluciones
                    </option>

                    <option value="ninguna">
                        Sin solución
                    </option>

                </select>

                <textarea id="gj-tipo-a">1 1 5
2 -1 4</textarea>

                <button class="gj-btn"
                        onclick="gjResolver('gj-tipo-a', 'gj-tipo-res', true)">
                    Clasificar sistema
                </button>

                <div class="gj-resultado"
                     id="gj-tipo-res"></div>

            </div>
        </div>
    </div>


    <!-- 6. Diferencias entre Gauss y Gauss-Jordan -->

    <div class="gj-card" id="gj-c6">

        <button class="gj-head" onclick="gjToggle('gj-c6')">
            <span class="gj-num">6</span>
            Diferencias entre Gauss y Gauss-Jordan
            <span class="gj-flecha">▾</span>
        </button>

        <div class="gj-body">

            <p>
                Ambos métodos utilizan operaciones
                elementales por filas y permiten
                resolver sistemas de ecuaciones lineales.
                Su principal diferencia es la forma
                final de la matriz.
            </p>

            <h3>Método de Gauss</h3>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden4">

                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda">2</span>
                    <span class="gj-celda">3</span>
                    <span class="gj-celda gj-aumentada">8</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">2</span>
                    <span class="gj-celda">1</span>
                    <span class="gj-celda gj-aumentada">5</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">3</span>
                    <span class="gj-celda gj-aumentada">3</span>

                </div>

            </div>

            <p>
                Genera ceros debajo de los pivotes.
                Requiere sustitución regresiva.
            </p>

            <h3>Método de Gauss-Jordan</h3>

            <div class="gj-operacion">

                <div class="gj-matriz gj-orden4">

                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-aumentada">1</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-aumentada">2</span>

                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-cero">0</span>
                    <span class="gj-celda gj-pivote">1</span>
                    <span class="gj-celda gj-aumentada">1</span>

                </div>

            </div>

            <p>
                Genera ceros debajo y encima de
                los pivotes. En este caso, permite leer
                directamente las soluciones.
            </p>

            <h3>Tabla comparativa</h3>

            <table class="gj-tabla">

                <thead>

                    <tr>

                        <th>Característica</th>
                        <th>Gauss</th>
                        <th>Gauss-Jordan</th>

                    </tr>

                </thead>

                <tbody>

                    <tr>

                        <td>Forma final</td>
                        <td>Escalonada</td>
                        <td>Escalonada reducida</td>

                    </tr>

                    <tr>

                        <td>Eliminación</td>
                        <td>Debajo de los pivotes</td>
                        <td>Debajo y encima de los pivotes</td>

                    </tr>

                    <tr>

                        <td>Valor de los pivotes</td>
                        <td>Cualquier valor distinto de cero</td>
                        <td>Siempre igual a uno</td>

                    </tr>

                    <tr>

                        <td>Sustitución regresiva</td>
                        <td>Necesaria para despejar</td>
                        <td>No necesaria</td>

                    </tr>

                    <tr>

                        <td>Cantidad de operaciones</td>
                        <td>Generalmente menor</td>
                        <td>Generalmente mayor</td>

                    </tr>

                    <tr>

                        <td>Aplicaciones</td>
                        <td>Sistemas de ecuaciones y determinantes</td>
                        <td>Sistemas de ecuaciones y matriz inversa</td>

                    </tr>

                </tbody>

            </table>

            <h3>¿Cuál método conviene utilizar?</h3>

            <p>
                Gauss suele ser más eficiente cuando
                únicamente se desea resolver un sistema
                de ecuaciones, especialmente si es grande.
            </p>

            <p>
                Gauss-Jordan resulta conveniente cuando
                queremos obtener la forma escalonada
                reducida, identificar variables libres
                o calcular la inversa de una matriz.
            </p>

            <div class="gj-formula">
                Gauss: escalonar y sustituir.<br>
                Gauss-Jordan: escalonar y reducir.
            </div>

        </div>
    </div>

</section>`;


/* Abrir y cerrar tarjetas */

function gjToggle(id) {

    document.getElementById(id)
        .classList.toggle('abierto');
}

function gjTodo(abrir) {

    document.querySelectorAll('.gj .gj-card')
        .forEach(function (card) {

            card.classList.toggle('abierto', abrir);
        });
}


/* Tolerancia para cálculos decimales */

var GJ_EPSILON = 1e-10;


/* Identificar valores cercanos a cero */

function gjEsCero(numero) {

    return Math.abs(numero) < GJ_EPSILON;
}


/* Formatear números */

function gjNumero(numero) {

    if (!Number.isFinite(numero)) {

        throw new Error(
            'El resultado supera el rango numérico permitido.'
        );
    }

    if (gjEsCero(numero)) {

        return '0';
    }

    return String(Number(numero.toPrecision(10)));
}


/* Obtener el nombre de una incógnita */

function gjVariable(indice) {

    var variables = ['x', 'y', 'z', 'w', 'v', 'u'];

    return variables[indice] ||
           'x<sub>' + (indice + 1) + '</sub>';
}


/* Leer y validar una matriz aumentada */

function gjLeer(id) {

    var texto = document.getElementById(id).value.trim();

    if (texto === '') {

        throw new Error(
            'Introduce una matriz aumentada.'
        );
    }

    var A = texto.split(/\r?\n/).map(function (fila) {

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

    var columnas = A[0].length;

    if (columnas < 2) {

        throw new Error(
            'La matriz debe contener al menos un coeficiente ' +
            'y una columna de términos independientes.'
        );
    }

    for (var i = 0; i < A.length; i++) {

        if (A[i].length !== columnas) {

            throw new Error(
                'Todas las filas deben tener la misma ' +
                'cantidad de columnas.'
            );
        }
    }

    if (A.length > 6 || columnas > 7) {

        throw new Error(
            'Utiliza sistemas de hasta 6 ecuaciones ' +
            'y 6 incógnitas.'
        );
    }

    return A;
}


/* Copiar una matriz */

function gjCopiar(A) {

    return A.map(function (fila) {

        return fila.slice();
    });
}


/* Representación gráfica de matrices */

function gjDibujar(A, filaActiva, filaPivote, columnaPivote) {

    var columnas = A[0].length;

    var html =
        '<div class="gj-operacion">' +

        '<div class="gj-matriz" style="' +
        'grid-template-columns:repeat(' +
        columnas + ',auto)">';

    for (var i = 0; i < A.length; i++) {

        for (var j = 0; j < columnas; j++) {

            var clase = 'gj-celda';

            if (j === columnas - 1) {

                clase += ' gj-aumentada';
            }

            if (i === filaActiva) {

                clase += ' gj-fila-activa';
            }

            if (gjEsCero(A[i][j])) {

                clase += ' gj-cero';
            }

            if (i === filaPivote && j === columnaPivote) {

                clase += ' gj-pivote';
            }

            html += '<span class="' + clase + '">' +

                gjNumero(A[i][j]) +

                '</span>';
        }
    }

    return html + '</div></div>';
}


/* Mostrar una transformación */

function gjPaso(numero, operacion, A,
                filaActiva, filaPivote, columnaPivote) {

    return '<div class="gj-paso">' +

        '<p class="gj-etiqueta">Paso ' +
        numero + '. ' + operacion +
        '</p>' +

        gjDibujar(
            A,
            filaActiva,
            filaPivote,
            columnaPivote
        ) +

        '</div>';
}


/* Intercambiar filas */

function gjIntercambiar(A, i, j) {

    var auxiliar = A[i];

    A[i] = A[j];

    A[j] = auxiliar;
}


/* Dividir una fila entre un escalar */

function gjDividirFila(A, fila, escalar) {

    if (gjEsCero(escalar)) {

        throw new Error(
            'No se puede dividir una fila entre cero.'
        );
    }

    for (var j = 0; j < A[fila].length; j++) {

        A[fila][j] /= escalar;

        if (gjEsCero(A[fila][j])) {

            A[fila][j] = 0;
        }
    }
}


/* Restar un múltiplo de otra fila */

function gjEliminar(A, fila, pivote, factor) {

    for (var j = 0; j < A[fila].length; j++) {

        A[fila][j] -= factor * A[pivote][j];

        if (gjEsCero(A[fila][j])) {

            A[fila][j] = 0;
        }
    }
}


/* Elegir el pivote de mayor valor absoluto */

function gjBuscarPivote(A, filaInicial, columna) {

    var mejorFila = filaInicial;

    for (var i = filaInicial + 1; i < A.length; i++) {

        if (
            Math.abs(A[i][columna]) >
            Math.abs(A[mejorFila][columna])
        ) {

            mejorFila = i;
        }
    }

    return mejorFila;
}


/* Mostrar la operación de eliminación */

function gjTextoEliminar(fila, pivote, factor) {

    var signo = factor < 0 ? ' + ' : ' − ';

    var valor = Math.abs(factor);

    var coeficiente =
        Math.abs(valor - 1) < GJ_EPSILON
        ? ''
        : '(' + gjNumero(valor) + ')';

    return 'F<sub>' + (fila + 1) + '</sub> ← ' +

        'F<sub>' + (fila + 1) + '</sub>' +

        signo + coeficiente +

        'F<sub>' + (pivote + 1) + '</sub>';
}


/* Eliminación gaussiana */

function gjEscalonar(A) {

    var filas = A.length;

    var columnas = A[0].length - 1;

    var filaPivote = 0;

    var pivotes = [];

    var contador = 0;

    var html = '';

    for (
        var columna = 0;
        columna < columnas && filaPivote < filas;
        columna++
    ) {

        var mejorFila = gjBuscarPivote(
            A,
            filaPivote,
            columna
        );

        if (gjEsCero(A[mejorFila][columna])) {

            continue;
        }

        /* Intercambiar filas cuando sea necesario */

        if (mejorFila !== filaPivote) {

            gjIntercambiar(A, filaPivote, mejorFila);

            contador++;

            html += gjPaso(

                contador,

                'F<sub>' + (filaPivote + 1) +
                '</sub> ↔ F<sub>' +
                (mejorFila + 1) + '</sub>',

                A,

                filaPivote,

                filaPivote,

                columna
            );
        }

        /* Registrar la posición del pivote */

        pivotes.push({

            fila: filaPivote,

            columna: columna

        });

        /* Generar ceros debajo del pivote */

        for (var i = filaPivote + 1; i < filas; i++) {

            if (gjEsCero(A[i][columna])) {

                continue;
            }

            var factor =
                A[i][columna] /
                A[filaPivote][columna];

            gjEliminar(A, i, filaPivote, factor);

            A[i][columna] = 0;

            contador++;

            html += gjPaso(

                contador,

                gjTextoEliminar(i, filaPivote, factor),

                A,

                i,

                filaPivote,

                columna
            );
        }

        filaPivote++;
    }

    return {

        matriz: A,

        pivotes: pivotes,

        contador: contador,

        html: html

    };
}


/* Reducción de Gauss-Jordan */

function gjReducir(A, pivotes, contador) {

    var html = '';

    for (var k = pivotes.length - 1; k >= 0; k--) {

        var fila = pivotes[k].fila;

        var columna = pivotes[k].columna;

        var pivote = A[fila][columna];

        /* Convertir el pivote en uno */

        if (pivote !== 1) {

            gjDividirFila(A, fila, pivote);

            A[fila][columna] = 1;

            contador++;

            html += gjPaso(

                contador,

                'F<sub>' + (fila + 1) +
                '</sub> ← F<sub>' +
                (fila + 1) + '</sub> / (' +
                gjNumero(pivote) + ')',

                A,

                fila,

                fila,

                columna
            );
        }

        /* Generar ceros encima del pivote */

        for (var i = fila - 1; i >= 0; i--) {

            var factor = A[i][columna];

            if (gjEsCero(factor)) {

                continue;
            }

            gjEliminar(A, i, fila, factor);

            A[i][columna] = 0;

            contador++;

            html += gjPaso(

                contador,

                gjTextoEliminar(i, fila, factor),

                A,

                i,

                fila,

                columna
            );
        }
    }

    return {

        matriz: A,

        contador: contador,

        html: html

    };
}


/* Clasificar el sistema de ecuaciones */

function gjClasificar(A, pivotes) {

    var n = A[0].length - 1;

    var rangoA = pivotes.length;

    var contradiccion = -1;

    for (var i = 0; i < A.length; i++) {

        var todosCero = true;

        for (var j = 0; j < n; j++) {

            if (!gjEsCero(A[i][j])) {

                todosCero = false;

                break;
            }
        }

        if (todosCero && !gjEsCero(A[i][n])) {

            contradiccion = i;

            break;
        }
    }

    if (contradiccion !== -1) {

        return {

            tipo: 'ninguna',

            rangoA: rangoA,

            rangoAB: rangoA + 1,

            fila: contradiccion

        };
    }

    if (rangoA === n) {

        return {

            tipo: 'unica',

            rangoA: rangoA,

            rangoAB: rangoA

        };
    }

    return {

        tipo: 'infinita',

        rangoA: rangoA,

        rangoAB: rangoA

    };
}


/* Completar la reducción de la columna aumentada
   cuando el sistema es incompatible */

function gjReducirContradiccion(A, fila, contador) {

    var columna = A[0].length - 1;

    var html = '';

    var pivote = A[fila][columna];

    if (pivote !== 1) {

        gjDividirFila(A, fila, pivote);

        A[fila][columna] = 1;

        contador++;

        html += gjPaso(

            contador,

            'F<sub>' + (fila + 1) +
            '</sub> ← F<sub>' +
            (fila + 1) + '</sub> / (' +
            gjNumero(pivote) + ')',

            A,

            fila,

            fila,

            columna
        );
    }

    for (var i = 0; i < A.length; i++) {

        if (i === fila) {

            continue;
        }

        var factor = A[i][columna];

        if (gjEsCero(factor)) {

            continue;
        }

        gjEliminar(A, i, fila, factor);

        A[i][columna] = 0;

        contador++;

        html += gjPaso(

            contador,

            gjTextoEliminar(i, fila, factor),

            A,

            i,

            fila,

            columna
        );
    }

    return {

        matriz: A,

        contador: contador,

        html: html

    };
}


/* Sustitución regresiva */

function gjSustituir(A, pivotes) {

    var n = A[0].length - 1;

    var X = new Array(n).fill(0);

    var html = '<h3>Sustitución regresiva</h3>';

    for (var k = pivotes.length - 1; k >= 0; k--) {

        var fila = pivotes[k].fila;

        var columna = pivotes[k].columna;

        var independiente = A[fila][n];

        var acumulado = 0;

        var terminos = [];

        for (var j = columna + 1; j < n; j++) {

            var coeficiente = A[fila][j];

            if (gjEsCero(coeficiente)) {

                continue;
            }

            acumulado += coeficiente * X[j];

            terminos.push(

                '(' + gjNumero(coeficiente) + ')(' +

                gjNumero(X[j]) + ')'
            );
        }

        X[columna] =

            (independiente - acumulado) /

            A[fila][columna];

        var numerador = gjNumero(independiente);

        if (terminos.length > 0) {

            numerador += ' − (' +
                         terminos.join(' + ') +
                         ')';
        }

        html += '<div class="gj-paso">' +

            '<p class="gj-etiqueta">Despejamos ' +

            gjVariable(columna) +

            '</p>' +

            '<p>' + gjVariable(columna) +

            ' = [' + numerador +

            '] / (' + gjNumero(A[fila][columna]) +

            ')</p>' +

            '<p><strong>' + gjVariable(columna) +

            ' = ' + gjNumero(X[columna]) +

            '</strong></p></div>';
    }

    return {

        solucion: X,

        html: html

    };
}


/* Leer solución única desde Gauss-Jordan */

function gjLeerSolucion(A, pivotes) {

    var n = A[0].length - 1;

    var X = new Array(n).fill(0);

    pivotes.forEach(function (pivote) {

        X[pivote.columna] = A[pivote.fila][n];
    });

    return X;
}


/* Mostrar las incógnitas */

function gjMostrarSolucion(X) {

    var valores = X.map(function (valor, i) {

        return gjVariable(i) + ' = ' + gjNumero(valor);
    });

    return '<div class="gj-formula">' +

        valores.join(', ') +

        '</div>';
}


/* Comprobar una solución única */

function gjComprobar(A, X) {

    var n = X.length;

    var html = '<h3>Comprobación</h3>';

    var correcta = true;

    for (var i = 0; i < A.length; i++) {

        var suma = 0;

        var terminos = [];

        for (var j = 0; j < n; j++) {

            if (gjEsCero(A[i][j])) {

                continue;
            }

            suma += A[i][j] * X[j];

            terminos.push(

                '(' + gjNumero(A[i][j]) +

                ')(' + gjNumero(X[j]) + ')'
            );
        }

        var esperado = A[i][n];

        var escala = Math.max(1, Math.abs(esperado));

        var coincide =

            Math.abs(suma - esperado) <= 1e-8 * escala;

        if (!coincide) {

            correcta = false;
        }

        html += '<div class="gj-paso">' +

            '<p class="gj-etiqueta">Ecuación ' +

            (i + 1) + '</p>' +

            '<p>' +

            (terminos.length ? terminos.join(' + ') : '0') +

            ' = ' + gjNumero(suma) +

            '</p>' +

            '<p>Valor esperado: ' +

            gjNumero(esperado) +

            (coincide ? ' ✓' : ' — No coincide') +

            '</p></div>';
    }

    if (correcta) {

        html += '<p class="gj-ok">' +

            '¡La solución satisface todas las ecuaciones ' +
            'dentro de la tolerancia numérica!' +

            '</p>';

    } else {

        html += '<div class="gj-error">' +

            'La comprobación presenta diferencias numéricas. ' +
            'Revisa los datos y la precisión del cálculo.' +

            '</div>';
    }

    return html;
}


/* Construir una expresión paramétrica */

function gjExpresion(constante, coeficientes) {

    var partes = [];

    if (!gjEsCero(constante)) {

        partes.push(gjNumero(constante));
    }

    for (var i = 0; i < coeficientes.length; i++) {

        var c = coeficientes[i];

        if (gjEsCero(c)) {

            continue;
        }

        var absoluto = Math.abs(c);

        var termino =

            (Math.abs(absoluto - 1) < GJ_EPSILON
                ? ''
                : gjNumero(absoluto) + ' · ') +

            't<sub>' + (i + 1) + '</sub>';

        if (partes.length === 0) {

            partes.push((c < 0 ? '−' : '') + termino);

        } else {

            partes.push(
                (c < 0 ? ' − ' : ' + ') + termino
            );
        }
    }

    return partes.length ? partes.join('') : '0';
}


/* Soluciones infinitas mediante parámetros */

function gjSolucionInfinita(A, pivotes) {

    var n = A[0].length - 1;

    var columnasPivote = pivotes.map(function (pivote) {

        return pivote.columna;
    });

    var libres = [];

    for (var j = 0; j < n; j++) {

        if (columnasPivote.indexOf(j) === -1) {

            libres.push(j);
        }
    }

    var expresiones = [];

    for (var i = 0; i < n; i++) {

        expresiones[i] = {

            constante: 0,

            coeficientes: new Array(libres.length).fill(0)

        };
    }

    /* Asignar un parámetro a cada variable libre */

    libres.forEach(function (columna, indice) {

        expresiones[columna].coeficientes[indice] = 1;
    });

    /* Obtener las variables dependientes */

    for (var k = pivotes.length - 1; k >= 0; k--) {

        var fila = pivotes[k].fila;

        var columna = pivotes[k].columna;

        var pivote = A[fila][columna];

        var constante = A[fila][n];

        var coeficientes =

            new Array(libres.length).fill(0);

        for (var j = columna + 1; j < n; j++) {

            var valor = A[fila][j];

            constante -=

                valor * expresiones[j].constante;

            for (var h = 0; h < libres.length; h++) {

                coeficientes[h] -=

                    valor * expresiones[j].coeficientes[h];
            }
        }

        expresiones[columna].constante =

            constante / pivote;

        expresiones[columna].coeficientes =

            coeficientes.map(function (valor) {

                return valor / pivote;
            });
    }

    var html = '<h3>Variables libres</h3>';

    libres.forEach(function (columna, indice) {

        html += '<p>' +

            gjVariable(columna) +

            ' = t<sub>' + (indice + 1) +

            '</sub></p>';
    });

    html += '<h3>Solución general</h3>';

    html += '<div class="gj-formula">';

    expresiones.forEach(function (expresion, indice) {

        html += gjVariable(indice) + ' = ' +

            gjExpresion(

                expresion.constante,

                expresion.coeficientes

            ) +

            '<br>';
    });

    html += '</div>';

    html += '<p>Los parámetros pueden tomar ' +

        'cualquier valor real.</p>';

    return html;
}


/* Mostrar la clasificación del sistema */

function gjMostrarClasificacion(clasificacion, A) {

    var html = '<h3>Clasificación del sistema</h3>';

    html += '<p>Rango de A: ' +

        clasificacion.rangoA + '</p>';

    html += '<p>Rango de [A | B]: ' +

        clasificacion.rangoAB + '</p>';

    html += '<p>Número de incógnitas: ' +

        (A[0].length - 1) + '</p>';

    if (clasificacion.tipo === 'unica') {

        html += '<div class="gj-solucion gj-unica">' +

            '<strong>Sistema compatible determinado (SCD)</strong>' +

            '<p>El sistema tiene una única solución.</p>' +

            '</div>';

    } else if (clasificacion.tipo === 'infinita') {

        html += '<div class="gj-solucion gj-infinita">' +

            '<strong>Sistema compatible indeterminado (SCI)</strong>' +

            '<p>El sistema tiene infinitas soluciones.</p>' +

            '</div>';

    } else {

        var fila = clasificacion.fila;

        var ultimo = A[0].length - 1;

        html += '<div class="gj-solucion gj-ninguna">' +

            '<strong>Sistema incompatible (SI)</strong>' +

            '<p>El sistema no tiene solución.</p>' +

            '<p>La fila ' + (fila + 1) +

            ' contiene la contradicción:</p>' +

            '<p><strong>0 = ' +

            gjNumero(A[fila][ultimo]) +

            '</strong></p></div>';
    }

    return html;
}


/* Mostrar errores */

function gjMostrarError(id, error) {

    var resultado = document.getElementById(id);

    resultado.innerHTML = '';

    var mensaje = document.createElement('div');

    mensaje.className = 'gj-error';

    mensaje.textContent = error.message;

    resultado.appendChild(mensaje);
}


/* Función principal de resolución */

function gjResolver(idEntrada, idResultado, jordan) {

    try {

        var original = gjLeer(idEntrada);

        var A = gjCopiar(original);

        var html = '<h3>Matriz aumentada original</h3>';

        html += gjDibujar(A);

        html += '<h3>Eliminación gaussiana</h3>';

        var escalonada = gjEscalonar(A);

        A = escalonada.matriz;

        html += escalonada.html;

        html += '<h3>Matriz escalonada</h3>';

        html += gjDibujar(A);

        var clasificacion = gjClasificar(

            A,

            escalonada.pivotes
        );

        /* Continuar con Gauss-Jordan si corresponde */

        if (jordan) {

            html += '<h3>Reducción de Gauss-Jordan</h3>';

            var reducida = gjReducir(

                A,

                escalonada.pivotes,

                escalonada.contador
            );

            A = reducida.matriz;

            html += reducida.html;

            /* Reducir también el pivote de la columna
               aumentada si existe una contradicción */

            if (clasificacion.tipo === 'ninguna') {

                var contradiccion = gjReducirContradiccion(

                    A,

                    clasificacion.fila,

                    reducida.contador
                );

                A = contradiccion.matriz;

                html += contradiccion.html;
            }

            html += '<h3>Matriz escalonada reducida</h3>';

            html += gjDibujar(A);
        }

        html += gjMostrarClasificacion(

            clasificacion,

            A
        );

        /* Sistema con solución única */

        if (clasificacion.tipo === 'unica') {

            var X;

            if (jordan) {

                X = gjLeerSolucion(

                    A,

                    escalonada.pivotes
                );

                html += '<h3>Lectura de las soluciones</h3>';

                html += '<p>Los valores de las incógnitas ' +

                    'se obtienen directamente de la ' +

                    'columna aumentada.</p>';

            } else {

                var sustitucion = gjSustituir(

                    A,

                    escalonada.pivotes
                );

                X = sustitucion.solucion;

                html += sustitucion.html;
            }

            html += '<h3>Resultado</h3>';

            html += gjMostrarSolucion(X);

            html += gjComprobar(original, X);
        }

        /* Sistema con infinitas soluciones */

        if (clasificacion.tipo === 'infinita') {

            html += gjSolucionInfinita(

                A,

                escalonada.pivotes
            );
        }

        document.getElementById(idResultado)
            .innerHTML = html;

    } catch (e) {

        gjMostrarError(idResultado, e);
    }
}


/* Calculadora del método de Gauss */

function gjGauss() {

    gjResolver(

        'gj-gauss-a',

        'gj-gauss-res',

        false
    );
}


/* Calculadora del método de Gauss-Jordan */

function gjJordan() {

    gjResolver(

        'gj-jordan-a',

        'gj-jordan-res',

        true
    );
}


/* Cargar ejemplos de clasificación */

function gjCargarEjemplo() {

    var tipo = document.getElementById(
        'gj-ejemplo-tipo'
    ).value;

    var entrada = document.getElementById(
        'gj-tipo-a'
    );

    if (tipo === 'unica') {

        entrada.value = '1 1 5\n2 -1 4';

    } else if (tipo === 'infinita') {

        entrada.value = '1 2 4\n2 4 8';

    } else {

        entrada.value = '1 2 4\n2 4 11';
    }

    document.getElementById(
        'gj-tipo-res'
    ).innerHTML = '';
}


/* Limpiar calculadoras */

function gjLimpiar(idEntrada, idResultado) {

    document.getElementById(idEntrada).value = '';

    document.getElementById(idResultado).innerHTML = '';
}