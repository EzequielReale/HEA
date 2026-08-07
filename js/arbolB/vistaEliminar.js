function borrarElementoDeRaiz(altura,nodo,posicionElemento)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar);
	}
	var mensaje="- Eliminaci\u00f3n del elemento "+elementoAEliminar+" de la ra\u00edz.";
	mostrarMensajeOperacion(mensaje);
}

/*FUNCION QUE BORRA UN ELEMENTO DE UN NODO HOJA SIN PRODUCIR UNDERFLOW*/
function borrarElementoDeNodoHojaSinUnder(altura,nodo,posicionElemento,noMensaje)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	if(divElementoAEliminar.nextSibling.nextSibling!=undefined)
	{
		var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
		if(divPosterior.hasChildNodes())
		{
			ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar);
		}
	}
	if(!noMensaje)
	{
		var idNodoMensaje="N"+altura+nodo;
		var nodoMensaje=obtenerElementoPorIdConAjusteDeAltura(idNodoMensaje);
		var numeroNodoMensaje=nodoMensaje.style.zIndex;
		var mensaje="- Eliminaci\u00f3n del elemento "+elementoAEliminar+" del nodo "+numeroNodoMensaje+".";
		mostrarMensajeOperacion(mensaje);
	}
}

/*FUNCION QUE DEJA EL NODO ORDENADO LUEGO DE ELIMINAR UN ELEMENTO*/
function ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var contenedorElementos=divElementoAEliminar.parentNode;
	var divElemento=contenedorElementos.firstChild.nextSibling;
	for(var x=1;x<=maxElementos;x++)
	{
		if(divElemento.hasChildNodes())
		{
			if(parseInt(divElemento.firstChild.nodeValue) > parseInt(elementoAEliminar) )
			{
				var elemento=divElemento.firstChild.nodeValue;
				divElemento.removeChild(divElemento.lastChild);
				var divElementoAnterior=divElemento.previousSibling.previousSibling;
				divElementoAnterior.appendChild(document.createTextNode(elemento));
			}
			
		}
		if(divElemento.nextSibling!=undefined)
		{
				var divElemento=divElemento.nextSibling.nextSibling;
		}
	}
}

/*FUNCION QUE BORRA UN ELEMENTO PRODUCIENDOSE UNDERFLOW Y EL HERMANO IZQUIERDO PUEDE CEDER UN ELEMENTO*/
function borrarElementoDeNodoIntermedioConUnderADer(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	//me quedo con the nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano izquierdo del nodo donde se produce underflow
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHeremanoIzquierdo=nodoHermanoIzquierdo.id;
	//me quedo con el padre de los nodos que estan redistribuyendo
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//realizo la redistribucion
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	var idContenedorElementos=contenedorElementos.id;
	//me quedo con el contenedor de elementos del hermano izquierdo
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
	//me quedo con el div del elemento del padre que pasa al nodo en underflow
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	//me quedo con el div del elemento del hermano Izquierdo que pasa al padre
	var divElementoHermanoIzquierdo=obtenerUltimoElementoDeNodo(contenedorElementosHermanoIzquierdo);
	var elementoHermanoIzquierdo=divElementoHermanoIzquierdo.firstChild.nodeValue;
	var idElementoHermanoIzquierdo=divElementoHermanoIzquierdo.id;
	var alturaDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo[0];
	var nodoDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(1,idElementoHermanoIzquierdo.length-2);
	var posicionDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(idElementoHermanoIzquierdo.length-1);
	
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar);
	}
	
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},700);
	$("#"+idContenedorElementosHermanoIzquierdo+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacion);	
}

/*FUNCION QUE BORRA UN ELEMENTO PRODUCIENDOSE UNDERFLOW Y EL HERMANO DERECHO PUEDE CEDERLE UN ELEMENTO*/
function borrarElementoDeNodoIntermedioConUnderAIzq(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano derecho del nodo donde se produce underflow
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHeremanoDerecho=nodoHermanoDerecho.id;
	//me quedo con el padre de los nodos que estan redistribuyendo
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//realizo la redistribucion
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	var idContenedorElementos=contenedorElementos.id;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	var idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
	//me quedo con el div del elemento del padre que pasa al nodo en underflow
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	//me quedo con el div del elemento del hermano derecho que pasa al padre
	var divElementoHermanoDerecho=contenedorElementosHermanoDerecho.firstChild.nextSibling;
	var elementoHermanoDerecho=divElementoHermanoDerecho.firstChild.nodeValue;
	var idElementoHermanoDerecho=divElementoHermanoDerecho.id;
	var alturaDivElementoHermanoDerecho=idElementoHermanoDerecho[0];
	var nodoDivElementoHeramnoDerecho=idElementoHermanoDerecho.substr(1,idElementoHermanoDerecho.length-2);
	var posicionDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(idElementoHermanoDerecho.length-1);
	
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar);
	}
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},700);
	$("#"+idContenedorElementosHermanoDerecho+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacion);
	var idNodoMensaje="N"+altura+nodo;
	var nodoMensaje=obtenerElementoPorIdConAjusteDeAltura(idNodoMensaje);
	var numeroNodoMensaje=nodoMensaje.style.zIndex;
	var mensaje="- Eliminaci\u00f3n del elemento "+elementoAEliminar+". Underflow del nodo "+numeroNodoMensaje+". Redistribuci\u00f3n a Izquierda";
	mostrarMensajeOperacion(mensaje);
}

/*FUNCION QUE BORRA UN ELEMENTO DE UN NODO HOJA PRODUCIENDOSE UNDERFLOW Y EL HERMANO IZQUIERDO PUEDE CEDERLE UN ELEMENTO*/
function borrarElementoDeNodoHojaConUnderADer(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano izquierdo del nodo donde se produce underflow
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHermanoIzquierdo=nodoHermanoIzquierdo.id;
	//me quedo con el padre de los nodos que estan redistribuyendo
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//realizo la redistribucion
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	//me quedo con el contenedor de elementos del hermano izquierdo
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	//me quedo con el div del elemento del padre que pasa al nodo en underflow
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	//me quedo con el div del elemento del hermano Izquierdo que pasa al padre
	var divElementoHermanoIzquierdo=obtenerUltimoElementoDeNodo(contenedorElementosHermanoIzquierdo);
	var elementoHermanoIzquierdo=divElementoHermanoIzquierdo.firstChild.nodeValue;
	var idElementoHermanoIzquierdo=divElementoHermanoIzquierdo.id;
	var alturaDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo[0];
	var nodoDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(1,idElementoHermanoIzquierdo.length-2);
	var posicionDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(idElementoHermanoIzquierdo.length-1);
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar);
	}
	$("#"+idNodoElementos+"").effect("pulsate",{times:5},700);
	$("#"+idNodoHermanoIzquierdo+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacion);
}

/*FUNCION QUE BORRA UN ELEMENTO DE UN NODO HOJA PRODUCIENDOSE UNDERFLOW Y EL HERMANO DERECHO PUEDE CEDERLE UN ELEMENTO*/
function borrarElementoDeNodoHojaConUnderAIzq(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano derecho del nodo donde se produce underflow
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHermanoDerecho=nodoHermanoDerecho.id;
	//me quedo con el padre de los nodos que estan redistribuyendo
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//realizo la redistribucion
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	//me quedo con el div del elemento del padre que pasa al nodo en underflow
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	//me quedo con el div del elemento del hermano derecho que pasa al padre
	var divElementoHermanoDerecho=contenedorElementosHermanoDerecho.firstChild.nextSibling;
	var elementoHermanoDerecho=divElementoHermanoDerecho.firstChild.nodeValue;
	var idElementoHermanoDerecho=divElementoHermanoDerecho.id;
	var alturaDivElementoHermanoDerecho=idElementoHermanoDerecho[0];
	var nodoDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(1,idElementoHermanoDerecho.length-2);
	var posicionDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(idElementoHermanoDerecho.length-1);
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar);
	}
	$("#"+idNodoElementos+"").effect("pulsate",{times:5},700);
	$("#"+idNodoHermanoDerecho+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacion);
}

/*FUNCION QUE REDISTRIBUYE PORQUE UN NODO HA QUEDADO EN UNDERFLOW Y EL HERMANO DERECHO PUEDE CEDER ELEMENTOS*/
function redistribuirAIzq(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano derecho del nodo donde se produce underflow
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHeremanoDerecho=nodoHermanoDerecho.id;
	//me quedo con el padre de los nodos que estan redistribuyendo
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//realizo la redistribucion
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	//me quedo con el div del elemento del padre que pasa al nodo en underflow
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	//me quedo con el div del elemento del hermano derecho que pasa al padre
	var divElementoHermanoDerecho=contenedorElementosHermanoDerecho.firstChild.nextSibling;
	var elementoHermanoDerecho=divElementoHermanoDerecho.firstChild.nodeValue;
	var idElementoHermanoDerecho=divElementoHermanoDerecho.id;
	var alturaDivElementoHermanoDerecho=idElementoHermanoDerecho[0];
	var nodoDivElementoHeramnoDerecho=idElementoHermanoDerecho.substr(1,idElementoHermanoDerecho.length-2);
	var posicionDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(idElementoHermanoDerecho.length-1);
	//borro el elemento del hermano derecho que pasa al padre
	borrarElementoDeNodoHojaSinUnder(alturaDivElementoHermanoDerecho,nodoDivElementoHeramnoDerecho,posicionDivElementoHermanoDerecho,true);
	//borro el elemento del padre que pasa al nodo en underflow
	borrarElementoDeNodoHojaSinUnder(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	//inserto el elemento del hermano derecho en el padre
	ordenarNodo(alturaDivElementoPadre,nodoDivElementoPadre,elementoHermanoDerecho);
	//inserto el elemento del padre en el nodo en underflow
	ordenarNodo(altura,nodo,elementoIntermedioPadre);
	if(posicionNodo !== false && posicionNodo !== 'sinMensaje')
	{
		var mensaje="- Redistribuci\u00f3n a izquierda.";
		mostrarMensajeOperacion(mensaje);
	}else
	{
		ejecutarProximaAnimacion();
	}
	habilitarBotones();
}

/*FUNCION QUE REDISTRIBUYE PORQUE UN NODO HA QUEDADO EN UNDERFLOW Y EL HERMANO IZQUIERDO PUEDE CEDER ELEMENTOS*/
function redistribuirADer(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano izquierdo del nodo donde se produce underflow
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHeremanoIzquierdo=nodoHermanoIzquierdo.id;
	//me quedo con el padre de los nodos que estan redistribuyendo
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//realizo la redistribucion
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	//me quedo con el div del elemento del padre que pasa al nodo en underflow
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	//me quedo con el div del elemento del hermano derecho que pasa al padre
	var divElementoHermanoIzquierdo=obtenerUltimoElementoDeNodo(contenedorElementosHermanoIzquierdo);
	var elementoHermanoIzquierdo=divElementoHermanoIzquierdo.firstChild.nodeValue;
	var idElementoHermanoIzquierdo=divElementoHermanoIzquierdo.id;
	var alturaDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo[0];
	var nodoDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(1,idElementoHermanoIzquierdo.length-2);
	var posicionDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(idElementoHermanoIzquierdo.length-1);
	//borro el elemento del hermano izquierdo que pasa al padre
	borrarElementoDeNodoHojaSinUnder(alturaDivElementoHermanoIzquierdo,nodoDivElementoHermanoIzquierdo,posicionDivElementoHermanoIzquierdo,true);
	//borro el elemento del padre que pasa al nodo en underflow
	borrarElementoDeNodoHojaSinUnder(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	//inserto el elemento del hermano izquierdo en el padre
	ordenarNodo(alturaDivElementoPadre,nodoDivElementoPadre,elementoHermanoIzquierdo);
	//inserto el elemento del padre en el nodo en underflow
	ordenarNodo(altura,nodo,elementoIntermedioPadre);
	if(posicionNodo !== false && posicionNodo !== 'sinMensaje')
	{
		var mensaje="- Redistribuci\u00f3n a derecha.";
		mostrarMensajeOperacion(mensaje);
	}else
	{
		ejecutarProximaAnimacion();
	}
	habilitarBotones();
}

/*FUNCION QUE REDISTRIBUYE PORQUE UN NODO HA QUEDADO EN UNDERFLOW Y EL HERMANO DERECHO PUEDE CEDER ELEMENTOS. EL NODO QUE CEDE TIENE HIJOS*/
function redistribuirAIzqConHijos(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano derecho del nodo donde se produce underflow
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHeremanoDerecho=nodoHermanoDerecho.id;
	//me quedo con el padre de los nodos que estan redistribuyendo
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//realizo la redistribucion
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	//me quedo con el div del elemento del padre que pasa al nodo en underflow
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	//me quedo con el div del elemento del hermano derecho que pasa al padre
	var divElementoHermanoDerecho=contenedorElementosHermanoDerecho.firstChild.nextSibling;
	var elementoHermanoDerecho=divElementoHermanoDerecho.firstChild.nodeValue;
	var idElementoHermanoDerecho=divElementoHermanoDerecho.id;
	var alturaDivElementoHermanoDerecho=idElementoHermanoDerecho[0];
	var nodoDivElementoHeramnoDerecho=idElementoHermanoDerecho.substr(1,idElementoHermanoDerecho.length-2);
	var posicionDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(idElementoHermanoDerecho.length-1);
	//borro el elemento del hermano derecho que pasa al padre
	borrarElementoDeNodoHojaSinUnder(alturaDivElementoHermanoDerecho,nodoDivElementoHeramnoDerecho,posicionDivElementoHermanoDerecho,true);
	//borro el elemento del padre que pasa al nodo en underflow
	borrarElementoDeNodoHojaSinUnder(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	//inserto el elemento del hermano derecho en el padre
	ordenarNodo(alturaDivElementoPadre,nodoDivElementoPadre,elementoHermanoDerecho);
	//inserto el elemento del padre en el nodo en underflow
	ordenarNodo(altura,nodo,elementoIntermedioPadre);
	//borro los enlaces
	borrarEnlaces();
	//debo pasar la rama que colgaba del elemento que roto como hijo del hermano izquierdo
	//me quedo con la rama que debe rotar
	var ramaRota=nodoHermanoDerecho.firstChild.nextSibling;
	//elimino la rama del nodo que cede
	nodoHermanoDerecho.removeChild(ramaRota);
	centrarHijosEnFuncionAPadre(nodoHermanoDerecho.id);
	//inserto la rama que estaba en el nodo derecho
	nodoElementos.appendChild(ramaRota);
	centrarHijosEnFuncionAPadre(nodoElementos.id);
	//centro el arbol
	centrarArbol(padreNodos);
	setTimeout("moverArbolParaScroll()",2000);
	if(posicionNodo !== false && posicionNodo !== 'sinMensaje')
	{
		var mensaje="- Redistribuci\u00f3n a izquierda.";
		mostrarMensajeOperacion(mensaje);
	}else
	{
		ejecutarProximaAnimacion();
	}
}

/*FUNCION QUE REDISTRIBUYE PORQUE UN NODO HA QUEDADO EN UNDERFLOW Y EL HERMANO IZQUIERDO PUEDE CEDER ELEMENTOS. EL NODO QUE CEDE TIENE HIJOS*/
function redistribuirADerConHijos(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano izquierdo del nodo donde se produce underflow
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHeremanoIzquierdo=nodoHermanoIzquierdo.id;
	//me quedo con el padre de los nodos que estan redistribuyendo
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//realizo la redistribucion
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	//me quedo con el div del elemento del padre que pasa al nodo en underflow
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	//me quedo con el div del elemento del hermano izquierdo que pasa al padre
	var divElementoHermanoIzquierdo=obtenerUltimoElementoDeNodo(contenedorElementosHermanoIzquierdo);
	var elementoHermanoIzquierdo=divElementoHermanoIzquierdo.firstChild.nodeValue;
	var idElementoHermanoIzquierdo=divElementoHermanoIzquierdo.id;
	var alturaDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo[0];
	var nodoDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(1,idElementoHermanoIzquierdo.length-2);
	var posicionDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(idElementoHermanoIzquierdo.length-1);
	//borro el elemento del hermano izquierdo que pasa al padre
	borrarElementoDeNodoHojaSinUnder(alturaDivElementoHermanoIzquierdo,nodoDivElementoHermanoIzquierdo,posicionDivElementoHermanoIzquierdo,true);
	//borro el elemento del padre que pasa al nodo en underflow
	borrarElementoDeNodoHojaSinUnder(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	//inserto el elemento del hermano izquierdo en el padre
	ordenarNodo(alturaDivElementoPadre,nodoDivElementoPadre,elementoHermanoIzquierdo);
	//inserto el elemento del padre en el nodo en underflow
	ordenarNodo(altura,nodo,elementoIntermedioPadre);
	//borro los enlaces
	borrarEnlaces();
	//debo pasar la rama que colgaba del elemento que roto como hijo del hermano derecho
	//me quedo con la rama que debe rotar
	var ramaRota=nodoHermanoIzquierdo.lastChild;
	//elimino la rama del nodo que cede
	nodoHermanoIzquierdo.removeChild(ramaRota);
	centrarHijosEnFuncionAPadre(nodoHermanoIzquierdo.id);
	//me quedo con el primer hijo de la rama derecha
	var primerHijo=nodoElementos.firstChild.nextSibling;
	//inserto la rama que estaba en el nodo en underflow
	nodoElementos.insertBefore(ramaRota,primerHijo);
	centrarHijosEnFuncionAPadre(nodoElementos.id);
	centrarArbol(padreNodos);
	setTimeout("moverArbolParaScroll()",1000);
	if(posicionNodo !== false && posicionNodo !== 'sinMensaje')
	{
		var mensaje="- Redistribuci\u00f3n a derecha.";
		mostrarMensajeOperacion(mensaje);
	}else
	{
		ejecutarProximaAnimacion();
	}
}
