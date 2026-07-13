document.write("<script type='text/javascript' src='js/arbolBEstrella/vista.js'></script>");
document.write("<script type='text/javascript' src='js/arbolBEstrella/vistaInsertar.js'></script>");
document.write("<script type='text/javascript' src='js/arbolBEstrella/vistaPartir.js'></script>");
document.write("<script type='text/javascript' src='js/arbolBEstrella/vistaEliminar.js'></script>");
document.write("<script type='text/javascript' src='js/arbolBEstrella/vistaEliminarFusion.js'></script>");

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