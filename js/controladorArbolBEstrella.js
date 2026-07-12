document.write("<script type='text/javascript' src='js/vistaArbolBEstrella.js'></script>");

function encolarVectorReseteo(operacion) {
    sharedEncolarVectorReseteo(operacion);
}

// Rollback actions use global shared status
function ejecutarRollBack() {
    sharedEjecutarRollBack();
}

function ejecutarProximoRollBack() {
    sharedEjecutarProximoRollBack();
}

function encolarOperacionEstrella(operacion) {
    sharedEncolarOperacion(operacion);
}

function ejecutarAnimacionEstrella() {
    sharedEjecutarAnimacion();
}

function ejecutarProximaAnimacionEstrella() {
    sharedEjecutarProximaAnimacion(habilitarBotonesEstrella);
}