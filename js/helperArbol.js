// Shared execution queue state
var vectorDeOperaciones = new Array();
var operacionEnCurso = false;
var vectorRollBack = new Array();
var rollBackActivo = false;

// Queue controllers
function sharedEncolarVectorReseteo(operacion) {
    vectorRollBack.push(operacion);
}

function sharedEjecutarRollBack() {
    if (rollBackActivo === false) {
        rollBackActivo = true;
        var roll = vectorRollBack.shift();
        eval(roll);
    }
}

function sharedEjecutarProximoRollBack() {
    if (vectorRollBack.length !== 0) {
        rollBackActivo = true;
        var roll = vectorRollBack.shift();
        eval(roll);
    } else {
        rollBackActivo = false;
    }
}

function sharedEncolarOperacion(operacion) {
    vectorDeOperaciones.push(operacion);
}

function sharedEjecutarAnimacion() {
    if (operacionEnCurso === false) {
        operacionEnCurso = true;
        var operacion = vectorDeOperaciones.shift();
        eval(operacion);
    }
}

function sharedEjecutarProximaAnimacion(habilitarBotonesFn) {
    if (vectorDeOperaciones.length !== 0) {
        operacionEnCurso = true;
        var operacion = vectorDeOperaciones.shift();
        eval(operacion);
    } else {
        operacionEnCurso = false;
        if (typeof habilitarBotonesFn === "function") {
            habilitarBotonesFn();
        }
    }
}

// Graphic & DOM layout helper functions
function position(element) {
    if (!element) return { x: 0, y: 0, left: 0, top: 0 };
    var left = 0;
    var top = 0;
    while (element.offsetParent) {
        left += element.offsetLeft;
        top += element.offsetTop;
        element = element.offsetParent;
    }
    left += element.offsetLeft;
    top += element.offsetTop;
    return { x: left, y: top, left: left, top: top };
}

function sharedBorrarEnlaces() {
    if (window.divCanvas) {
        borrarEnlacesConAjuste(divCanvas);
    }
}

function sharedMostrarMensajeOperacion(mensaje, proximaAnimacionFn) {
    var divExplicacion = document.getElementById('explicacionHistorial');
    var parrafoNuevo = document.createElement('p');
    parrafoNuevo.appendChild(document.createTextNode(mensaje));
    if (divExplicacion.hasChildNodes()) {
        divExplicacion.insertBefore(parrafoNuevo, divExplicacion.firstChild);
    } else {
        divExplicacion.appendChild(parrafoNuevo);
    }
    proximaAnimacionFn();
}

// Version that shows the message but does NOT advance the animation queue.
// Used in partirNodo where finalizarPartirNodo is deferred via setTimeout
// and must complete before the next queued operation runs.
function sharedMostrarMensajeSinAvanzar(mensaje) {
    var divExplicacion = document.getElementById('explicacionHistorial');
    var parrafoNuevo = document.createElement('p');
    parrafoNuevo.appendChild(document.createTextNode(mensaje));
    if (divExplicacion.hasChildNodes()) {
        divExplicacion.insertBefore(parrafoNuevo, divExplicacion.firstChild);
    } else {
        divExplicacion.appendChild(parrafoNuevo);
    }
}

function sharedEfectoTitilacion(idNodoATitilar, proximaAnimacionFn) {
    $("#" + idNodoATitilar).effect("pulsate", { times: 5 }, 700, proximaAnimacionFn);
}

function sharedCalcularAnchoADerechoRama(div) {
    var raiz = document.getElementById("N00");
    var divParcial = div;
    var ancho = parseFloat(raiz.style.left) + parseFloat(divParcial.style.left);
    while (divParcial.childNodes.length > 1) {
        ancho = ancho + parseFloat(divParcial.lastChild.style.left);
        divParcial = divParcial.lastChild;
    }
    ancho = ancho + anchoTotalNodo;
    return ancho;
}

function sharedCalcularAnchoAIzquierdoRama(div) {
    var raiz = document.getElementById("N00");
    var divParcial = div;
    var ancho = parseFloat(raiz.style.left) + parseFloat(divParcial.style.left);
    while (divParcial.childNodes.length > 1) {
        ancho = ancho + parseFloat(divParcial.firstChild.nextSibling.style.left);
        divParcial = divParcial.firstChild.nextSibling;
    }
    return ancho;
}

function sharedDecrementarAltura(nodo, selfFn) {
    var idNodo = nodo.id;
    var alturaActual = idNodo[1];
    var alturaDecrementada = parseInt(alturaActual) - 1;
    nodo.id = "N" + alturaDecrementada + idNodo.substr(2, idNodo.length - 2);
    idNodo = nodo.id;
    $("#" + idNodo).find("div").each(function () {
        var idActual = $(this).attr("id");
        var primerPos = idActual[0];
        if (primerPos === "E") {
            var alturaElemento = idActual[1];
            var alturaElementoDecrementada = parseInt(alturaElemento) - 1;
            var valor = "E" + alturaElementoDecrementada + idActual.substr(2, idActual.length - 2);
            $(this).attr("id", valor);
        } else if (primerPos === "P") {
            var alturaPuntero = idActual[1];
            var alturaPunteroDecrementada = parseInt(alturaPuntero) - 1;
            var valor = "P" + alturaPunteroDecrementada + idActual.substr(2, idActual.length - 3) + idActual.substr(idActual.length - 1);
            $(this).attr("id", valor);
        } else if (primerPos === "N") {
            var alturaActualNode = idActual[1];
            var alturaDecrementadaNode = parseInt(alturaActualNode) - 1;
            var valor = "N" + alturaDecrementadaNode + idActual.substr(2, idActual.length - 2);
            $(this).attr("id", valor);
        } else {
            var alturaContenido = idActual[0];
            var alturaContenidoDecrementada = parseInt(alturaContenido) - 1;
            var valor = alturaContenidoDecrementada + idActual.substr(1, idActual.length - 2) + idActual.substr(idActual.length - 1);
            $(this).attr("id", valor);
        }
    });

    for (var j = 0; j <= nodo.childNodes.length - 1; j++) {
        if (nodo.childNodes[j].nodeName === "DIV") {
            selfFn(nodo.childNodes[j]);
        }
    }
}

function sharedModificarAlturaHijosRaiz(nodo, selfFn) {
    var idNodo = nodo.id;
    var alturaActual = idNodo[1];
    var alturaIncrementada = parseInt(alturaActual) + 1;
    nodo.id = "N" + alturaIncrementada + idNodo.substr(2, idNodo.length - 2);
    idNodo = nodo.id;
    $("#" + idNodo).find("div").each(function () {
        var idActual = $(this).attr("id");
        var primerPos = idActual[0];
        if (primerPos === "E") {
            var alturaElemento = idActual[1];
            var alturaElementoIncrementada = parseInt(alturaElemento) + 1;
            var valor = "E" + alturaElementoIncrementada + idActual.substr(2, idActual.length - 2);
            $(this).attr("id", valor);
        } else if (primerPos === "P") {
            var alturaPuntero = idActual[1];
            var alturaPunteroIncrementada = parseInt(alturaPuntero) + 1;
            var valor = "P" + alturaPunteroIncrementada + idActual.substr(2, idActual.length - 3) + idActual.substr(idActual.length - 1);
            $(this).attr("id", valor);
        } else if (primerPos === "N") {
            var alturaActualNode = idActual[1];
            var alturaIncrementadaNode = parseInt(alturaActualNode) + 1;
            var valor = "N" + alturaIncrementadaNode + idActual.substr(2, idActual.length - 2);
            $(this).attr("id", valor);
        } else {
            var alturaContenido = idActual[0];
            var alturaContenidoIncrementada = parseInt(alturaContenido) + 1;
            var valor = alturaContenidoIncrementada + idActual.substr(1, idActual.length - 2) + idActual.substr(idActual.length - 1);
            $(this).attr("id", valor);
        }
    });

    for (var j = 0; j <= nodo.childNodes.length - 1; j++) {
        if (nodo.childNodes[j].nodeName === "DIV") {
            selfFn(nodo.childNodes[j]);
        }
    }
}

function sharedMoverArbolParaScroll(obtenerHijoMasIzquierdoFn, dibujarEnlacesFn) {
    var conteiner = document.getElementById("contenedor");
    var posicionContenedor = position(conteiner);
    var limiteIzquierdoPantalla = ((posicionContenedor.left) + (anchoTotalNodo / 2));
    var contenedor = document.getElementById("wrapperContenedor");
    var hijoIzquierdo = document.getElementById("N10");
    var idHijoExtremoIzquierdo = obtenerHijoMasIzquierdoFn(hijoIzquierdo);
    var posicionReal = $('#' + idHijoExtremoIzquierdo).offset();
    var posicionConDezplasamiento = parseInt(posicionReal.left) + parseInt(contenedor.scrollLeft);
    var callback = dibujarEnlacesFn ? function () { dibujarEnlacesFn(); } : undefined;

    if (parseInt(posicionConDezplasamiento) < limiteIzquierdoPantalla) {
        var movimientoArbolCompleto = (limiteIzquierdoPantalla - parseInt(posicionConDezplasamiento)) + anchoElemento;
        $('#N00').animate({ left: "+=" + movimientoArbolCompleto + "px" }, 1250, callback);
    } else {
        var movimientoArbolCompleto = parseInt(posicionConDezplasamiento) - limiteIzquierdoPantalla - anchoElemento;
        $('#N00').animate({ left: "-=" + movimientoArbolCompleto + "px" }, 1250, callback);
    }
    return true;
}

// Tree model calculation helper namespace
var TreeHelpers = {
    buscarPosicionDeElemento: function (me, elemento) {
        if (me.elementos.length !== 0) {
            var posicion = me.elementos.length;
            var encontrado = false;
            var i = 0;
            while ((i <= me.elementos.length - 1) && (encontrado === false)) {
                if (elemento < me.elementos[i]) {
                    posicion = i;
                    encontrado = true;
                }
                i++;
            }
            return posicion;
        } else {
            return 0;
        }
    },

    calcularAlturaParaGrafico: function (expresionCompleta) {
        var hijos = expresionCompleta.substr(3, expresionCompleta.length - 16);
        if (hijos === "") {
            return 0; // la altura es 0 por tratarse de la raiz
        } else {
            return parseInt(hijos.length / 8);
        }
    },

    calcularNodoParaGrafico: function (me, expresionCompleta, alturaGrafico, posicionNodoPadre) {
        if ((alturaGrafico === 0) || (alturaGrafico === 1)) {
            if (expresionCompleta.substr(0, expresionCompleta.length - 3) === "me.elementos") {
                return 0;
            } else {
                return (expresionCompleta.substr(expresionCompleta.length - 15, 1));
            }
        } else {
            if (alturaGrafico === 2) {
                var nodoAInsertar = expresionCompleta.substr(expresionCompleta.length - 15, 1);
                var expresionEnAltura = expresionCompleta.substr(0, expresionCompleta.length - 25);
                var cantidadNodosEnAltura = 0;
                for (var i = 0; i <= parseInt(posicionNodoPadre); i++) {
                    var cantidadHijos = parseInt(eval(expresionEnAltura + "[" + i + "].hijos.length"));
                    var restaHijos = cantidadHijos - nodoAInsertar;
                    if (i === parseInt(posicionNodoPadre)) {
                        cantidadNodosEnAltura = cantidadNodosEnAltura + cantidadHijos - restaHijos;
                    } else {
                        cantidadNodosEnAltura = cantidadNodosEnAltura + cantidadHijos;
                    }
                }
                cantidadNodosEnAltura = parseInt(cantidadNodosEnAltura);
                return cantidadNodosEnAltura;
            } else {
                if (alturaGrafico === 3) {
                    var cantidadNodosEnAltura = 0;
                    var primerPos = expresionCompleta.substr(expresionCompleta.length - 33, 1);
                    if (primerPos > 0) {
                        for (var i = 0; i <= primerPos - 1; i++) {
                            cantidadNodosEnAltura = cantidadNodosEnAltura + me.calcularHijosRama("me.hijos[" + i + "]", 1);
                        }
                    }
                    var primerCorteExpresion = expresionCompleta.substr(0, 11);
                    var segundaPos = expresionCompleta.substr(expresionCompleta.length - 24, 1);
                    if (segundaPos > 0) {
                        for (var j = 0; j <= segundaPos - 1; j++) {
                            cantidadNodosEnAltura = cantidadNodosEnAltura + me.calcularHijosRama(primerCorteExpresion + ".hijos[" + j + "]", 2);
                        }
                    }
                    var tercerPos = expresionCompleta.substr(expresionCompleta.length - 15, 1);
                    cantidadNodosEnAltura = cantidadNodosEnAltura + parseInt(tercerPos);
                    return cantidadNodosEnAltura;
                } else {
                    var cantidadNodosEnAltura = 0;
                    var primerPos = expresionCompleta.substr(expresionCompleta.length - 42, 1);
                    if (primerPos > 0) {
                        for (var i = 0; i <= primerPos - 1; i++) {
                            cantidadNodosEnAltura = cantidadNodosEnAltura + me.calcularHijosRama("me.hijos[" + i + "]", 3);
                        }
                    }
                    var primerCorteExpresion = expresionCompleta.substr(0, 11);
                    var segundaPos = expresionCompleta.substr(expresionCompleta.length - 33, 1);
                    if (segundaPos > 0) {
                        for (var j = 0; j <= segundaPos - 1; j++) {
                            cantidadNodosEnAltura = cantidadNodosEnAltura + me.calcularHijosRama(primerCorteExpresion + ".hijos[" + j + "]", 4);
                        }
                    }
                    var segundoCorteExpresion = expresionCompleta.substr(0, 20);
                    var tercerPos = expresionCompleta.substr(expresionCompleta.length - 24, 1);
                    if (tercerPos > 0) {
                        for (var j = 0; j <= tercerPos - 1; j++) {
                            cantidadNodosEnAltura = cantidadNodosEnAltura + me.calcularHijosRama(segundoCorteExpresion + ".hijos[" + j + "]", 2);
                        }
                    }
                    var cuartaPos = expresionCompleta.substr(expresionCompleta.length - 15, 1);
                    cantidadNodosEnAltura = cantidadNodosEnAltura + parseInt(cuartaPos);
                    return cantidadNodosEnAltura;
                }
            }
        }
    },

    calcularHijosRama: function (me, expresionRama, altura) {
        var cantidad = 0;
        if (altura === 1) {
            for (var x = 0; x <= eval(expresionRama + ".hijos.length") - 1; x++) {
                cantidad = cantidad + eval(expresionRama + ".hijos[" + x + "].hijos.length");
            }
        } else {
            if (altura === 2) {
                cantidad = cantidad + eval(expresionRama + ".hijos.length");
            } else {
                if (altura === 3) {
                    for (var x = 0; x <= eval(expresionRama + ".hijos.length") - 1; x++) {
                        var hijo = expresionRama + ".hijos[" + x + "]";
                        for (var y = 0; y <= eval(hijo + ".hijos.length") - 1; y++) {
                            cantidad = cantidad + eval(hijo + ".hijos[" + y + "].hijos.length");
                        }
                    }
                } else {
                    if (altura === 4) {
                        for (var x = 0; x <= eval(expresionRama + ".hijos.length") - 1; x++) {
                            cantidad = cantidad + eval(expresionRama + ".hijos[" + x + "].hijos.length");
                        }
                    }
                }
            }
        }
        return cantidad;
    },

    calcularPosicionElementoGrafico: function (expresionCompleta) {
        return (expresionCompleta.substr(expresionCompleta.length - 2, 1));
    },

    ordenarNodo: function (expresion) {
        var vectorDeElementos = eval(expresion);
        var auxiliar;
        for (var i = 0; i < vectorDeElementos.length - 1; i++) {
            for (var j = i + 1; j <= vectorDeElementos.length - 1; j++) {
                if (vectorDeElementos[i] > vectorDeElementos[j]) {
                    auxiliar = vectorDeElementos[i];
                    vectorDeElementos[i] = vectorDeElementos[j];
                    vectorDeElementos[j] = auxiliar;
                }
            }
        }
    },

    copiarVector: function (vectorOriginal, vectorCopia) {
        for (var i = 0; i <= vectorOriginal.length - 1; i++) {
            vectorCopia.push(vectorOriginal[i]);
        }
    },

    mixin: function (me) {
        me.buscarPosicionDeElemento = function (elemento) {
            return TreeHelpers.buscarPosicionDeElemento(me, elemento);
        };
        me.calcularAlturaParaGrafico = function (expresionCompleta) {
            return TreeHelpers.calcularAlturaParaGrafico(expresionCompleta);
        };
        me.calcularNodoParaGrafico = function (expresionCompleta, alturaGrafico, posicionNodoPadre) {
            return TreeHelpers.calcularNodoParaGrafico(me, expresionCompleta, alturaGrafico, posicionNodoPadre);
        };
        me.calcularHijosRama = function (expresionRama, altura) {
            return TreeHelpers.calcularHijosRama(me, expresionRama, altura);
        };
        me.calcularPosicionElementoGrafico = function (expresionCompleta) {
            return TreeHelpers.calcularPosicionElementoGrafico(expresionCompleta);
        };
        me.ordenarNodo = function (expresion) {
            TreeHelpers.ordenarNodo(expresion);
        };
        me.copiarVector = function (vectorOriginal, vectorCopia) {
            TreeHelpers.copiarVector(vectorOriginal, vectorCopia);
        };
    }
};

function obtenerElementoPorIdConAjusteDeAltura(id) {
    if (!id) return null;
    var el = document.getElementById(id);
    if (el) return el;
    
    // If not found, try to increment the height digit (which is at index 0 or 1 depending on prefix)
    var match = id.match(/^([N|E|P]?)(\d)(.*)$/);
    if (match) {
        var prefix = match[1];
        var height = parseInt(match[2]);
        var suffix = match[3];
        for (var i = 1; i <= 3; i++) {
            var newId = prefix + (height + i) + suffix;
            el = document.getElementById(newId);
            if (el) return el;
        }
    }
    return null;
}

