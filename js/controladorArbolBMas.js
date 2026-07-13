document.write("<script type='text/javascript' src='js/arbolBMas/vista.js'></script>");
document.write("<script type='text/javascript' src='js/arbolBMas/vistaInsertar.js'></script>");
document.write("<script type='text/javascript' src='js/arbolBMas/vistaPartir.js'></script>");
document.write("<script type='text/javascript' src='js/arbolBMas/vistaEliminar.js'></script>");
document.write("<script type='text/javascript' src='js/arbolBMas/vistaEliminarFusion.js'></script>");

function encolarVectorReseteoBMas(operacion) {
    sharedEncolarVectorReseteo(operacion);
}

function ejecutarRollBack() {
    sharedEjecutarRollBack();
}

function ejecutarProximoRollBack() {
    sharedEjecutarProximoRollBack();
}

function encolarOperacionBMas(operacion) {
    sharedEncolarOperacion(operacion);
}

function ejecutarAnimacionBMas() {
    sharedEjecutarAnimacion();
}

function ejecutarProximaAnimacionBMas() {
    sharedEjecutarProximaAnimacion(habilitarBotonesBMas);
}