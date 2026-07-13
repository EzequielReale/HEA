document.write("<script type='text/javascript' src='js/arbolB/vista.js'></script>");
document.write("<script type='text/javascript' src='js/arbolB/vistaInsertar.js'></script>");
document.write("<script type='text/javascript' src='js/arbolB/vistaEliminar.js'></script>");
document.write("<script type='text/javascript' src='js/arbolB/vistaEliminarFusion.js'></script>");

function encolarVectorReseteo(operacion) {
    sharedEncolarVectorReseteo(operacion);
}

function ejecutarRollBack() {
    sharedEjecutarRollBack();
}

function ejecutarProximoRollBack() {
    sharedEjecutarProximoRollBack();
}

function encolarOperacion(operacion) {
    sharedEncolarOperacion(operacion);
}

function ejecutarAnimacion() {
    sharedEjecutarAnimacion();
}

function ejecutarProximaAnimacion() {
    sharedEjecutarProximaAnimacion(habilitarBotones);
}