function borrarElementoDeRaizEstrella(altura,nodo,posicionElemento)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar);
	}
	var idNodoMensaje="N"+altura+nodo;
	var nodoMensaje=document.getElementById(idNodoMensaje);
	numeroNodoMensaje=nodoMensaje.style.zIndex;
	mensaje="- Eliminaci\u00f3n del elemento "+elementoAEliminar+" del nodo "+numeroNodoMensaje;
	mostrarMensajeOperacionEstrella(mensaje);
}

function borrarElementoDeNodoHojaSinUnderEstrella(altura,nodo,posicionElemento,noMensaje)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	if(divElementoAEliminar.nextSibling.nextSibling!=undefined)
	{
		var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
		if(divPosterior.hasChildNodes())
		{
			ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar);
		}
	}
	if(!noMensaje)
	{
		var idNodoMensaje="N"+altura+nodo;
		var nodoMensaje=document.getElementById(idNodoMensaje);
		numeroNodoMensaje=nodoMensaje.style.zIndex;
		mensaje="- Eliminaci\u00f3n del elemento "+elementoAEliminar+" del nodo "+numeroNodoMensaje;
		mostrarMensajeOperacionEstrella(mensaje);
	}
}

function ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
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

function borrarElementoDeNodoIntermedioConUnderADerEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHeremanoIzquierdo=nodoHermanoIzquierdo.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var idContenedorElementos=contenedorElementos.id;
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var divElementoHermanoIzquierdo=obtenerUltimoElementoDeNodoEstrella(contenedorElementosHermanoIzquierdo);
	var elementoHermanoIzquierdo=divElementoHermanoIzquierdo.firstChild.nodeValue;
	var idElementoHermanoIzquierdo=divElementoHermanoIzquierdo.id;
	var alturaDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo[0];
	var nodoDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(1,idElementoHermanoIzquierdo.length-2);
	var posicionDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(idElementoHermanoIzquierdo.length-1);
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar);
	}
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},700);
	$("#"+idContenedorElementosHermanoIzquierdo+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacionEstrella);	
}

function borrarElementoDeNodoIntermedioConUnderAIzqEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHeremanoDerecho=nodoHermanoDerecho.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var idContenedorElementos=contenedorElementos.id;
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	var idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var divElementoHermanoDerecho=contenedorElementosHermanoDerecho.firstChild.nextSibling;
	var elementoHermanoDerecho=divElementoHermanoDerecho.firstChild.nodeValue;
	var idElementoHermanoDerecho=divElementoHermanoDerecho.id;
	var alturaDivElementoHermanoDerecho=idElementoHermanoDerecho[0];
	var nodoDivElementoHeramnoDerecho=idElementoHermanoDerecho.substr(1,idElementoHermanoDerecho.length-2);
	var posicionDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(idElementoHermanoDerecho.length-1);
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar);
	}
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},700);
	$("#"+idContenedorElementosHermanoDerecho+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacionEstrella);
	var idNodoMensaje="N"+altura+nodo;
	var divNodoMensaje=document.getElementById(idNodoMensaje);
	var numeroNodoMensaje=divNodoMensaje.style.zIndex;
	var mensaje="- Eliminaci\u00f3n del elemento "+elementoAEliminar+". Underflow del nodo "+numeroNodoMensaje+". Redistribuci\u00f3n a Izquierda";
	mostrarMensajeOperacionEstrella(mensaje);
}

function borrarElementoDeNodoHojaConUnderADerEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHermanoIzquierdo=nodoHermanoIzquierdo.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var divElementoHermanoIzquierdo=obtenerUltimoElementoDeNodoEstrella(contenedorElementosHermanoIzquierdo);
	var elementoHermanoIzquierdo=divElementoHermanoIzquierdo.firstChild.nodeValue;
	var idElementoHermanoIzquierdo=divElementoHermanoIzquierdo.id;
	var alturaDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo[0];
	var nodoDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(1,idElementoHermanoIzquierdo.length-2);
	var posicionDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(idElementoHermanoIzquierdo.length-1);
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar);
	}
	$("#"+idNodoElementos+"").effect("pulsate",{times:5},700);
	$("#"+idNodoHermanoIzquierdo+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacionEstrella);
}
 
function borrarElementoDeNodoHojaConUnderAIzqEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHermanoDerecho=nodoHermanoDerecho.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var divElementoHermanoDerecho=contenedorElementosHermanoDerecho.firstChild.nextSibling;
	var elementoHermanoDerecho=divElementoHermanoDerecho.firstChild.nodeValue;
	var idElementoHermanoDerecho=divElementoHermanoDerecho.id;
	var alturaDivElementoHermanoDerecho=idElementoHermanoDerecho[0];
	var nodoDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(1,idElementoHermanoDerecho.length-2);
	var posicionDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(idElementoHermanoDerecho.length-1);
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar);
	}
	$("#"+idNodoElementos+"").effect("pulsate",{times:5},700);
	$("#"+idNodoHermanoDerecho+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacionEstrella);
}

function redistribuirAIzqEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHeremanoDerecho=nodoHermanoDerecho.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var divElementoHermanoDerecho=contenedorElementosHermanoDerecho.firstChild.nextSibling;
	var elementoHermanoDerecho=divElementoHermanoDerecho.firstChild.nodeValue;
	var idElementoHermanoDerecho=divElementoHermanoDerecho.id;
	var alturaDivElementoHermanoDerecho=idElementoHermanoDerecho[0];
	var nodoDivElementoHeramnoDerecho=idElementoHermanoDerecho.substr(1,idElementoHermanoDerecho.length-2);
	var posicionDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(idElementoHermanoDerecho.length-1);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoHermanoDerecho,nodoDivElementoHeramnoDerecho,posicionDivElementoHermanoDerecho,true);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	ordenarNodoEstrella(alturaDivElementoPadre,nodoDivElementoPadre,elementoHermanoDerecho);
	ordenarNodoEstrella(altura,nodo,elementoIntermedioPadre);
	if(posicionNodo !== false && posicionNodo !== 'sinMensaje')
	{
		var mensaje="- Redistribuci\u00f3n a izquierda.";
		mostrarMensajeOperacionEstrella(mensaje);
	}else
	{
		ejecutarProximaAnimacionEstrella();
	}
	habilitarBotonesEstrella();
}

function redistribuirADerEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHeremanoIzquierdo=nodoHermanoIzquierdo.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var divElementoHermanoIzquierdo=obtenerUltimoElementoDeNodoEstrella(contenedorElementosHermanoIzquierdo);
	var elementoHermanoIzquierdo=divElementoHermanoIzquierdo.firstChild.nodeValue;
	var idElementoHermanoIzquierdo=divElementoHermanoIzquierdo.id;
	var alturaDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo[0];
	var nodoDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(1,idElementoHermanoIzquierdo.length-2);
	var posicionDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(idElementoHermanoIzquierdo.length-1);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoHermanoIzquierdo,nodoDivElementoHermanoIzquierdo,posicionDivElementoHermanoIzquierdo,true);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	ordenarNodoEstrella(alturaDivElementoPadre,nodoDivElementoPadre,elementoHermanoIzquierdo);
	ordenarNodoEstrella(altura,nodo,elementoIntermedioPadre);
	if(posicionNodo !== false && posicionNodo !== 'sinMensaje')
	{
		var mensaje="- Redistribuci\u00f3n a derecha.";
		mostrarMensajeOperacionEstrella(mensaje);
	}else
	{
		ejecutarProximaAnimacionEstrella();
	}
	habilitarBotonesEstrella();
}

function redistribuirAIzqConHijosEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHeremanoDerecho=nodoHermanoDerecho.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var divElementoHermanoDerecho=contenedorElementosHermanoDerecho.firstChild.nextSibling;
	var elementoHermanoDerecho=divElementoHermanoDerecho.firstChild.nodeValue;
	var idElementoHermanoDerecho=divElementoHermanoDerecho.id;
	var alturaDivElementoHermanoDerecho=idElementoHermanoDerecho[0];
	var nodoDivElementoHeramnoDerecho=idElementoHermanoDerecho.substr(1,idElementoHermanoDerecho.length-2);
	var posicionDivElementoHermanoDerecho=idElementoHermanoDerecho.substr(idElementoHermanoDerecho.length-1);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoHermanoDerecho,nodoDivElementoHeramnoDerecho,posicionDivElementoHermanoDerecho,true);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	ordenarNodoEstrella(alturaDivElementoPadre,nodoDivElementoPadre,elementoHermanoDerecho);
	ordenarNodoEstrella(altura,nodo,elementoIntermedioPadre);
	borrarEnlacesEstrella();
	var ramaRota=nodoHermanoDerecho.firstChild.nextSibling;
	nodoHermanoDerecho.removeChild(ramaRota);
	centrarHijosEnFuncionAPadreEstrella(nodoHermanoDerecho.id);
	nodoElementos.appendChild(ramaRota);
	centrarHijosEnFuncionAPadreEstrella(nodoElementos.id);
	centrarArbolEstrella(padreNodos);
	setTimeout("moverArbolParaScrollEstrella()",2000);
	if(posicionNodo !== false && posicionNodo !== 'sinMensaje')
	{
		var mensaje="- Redistribuci\u00f3n a izquierda.";
		mostrarMensajeOperacionEstrella(mensaje);
	}else
	{
		ejecutarProximaAnimacionEstrella();
	}
}

function redistribuirADerConHijosEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHeremanoIzquierdo=nodoHermanoIzquierdo.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var divElementoHermanoIzquierdo=obtenerUltimoElementoDeNodoEstrella(contenedorElementosHermanoIzquierdo);
	var elementoHermanoIzquierdo=divElementoHermanoIzquierdo.firstChild.nodeValue;
	var idElementoHermanoIzquierdo=divElementoHermanoIzquierdo.id;
	var alturaDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo[0];
	var nodoDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(1,idElementoHermanoIzquierdo.length-2);
	var posicionDivElementoHermanoIzquierdo=idElementoHermanoIzquierdo.substr(idElementoHermanoIzquierdo.length-1);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoHermanoIzquierdo,nodoDivElementoHermanoIzquierdo,posicionDivElementoHermanoIzquierdo,true);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	ordenarNodoEstrella(alturaDivElementoPadre,nodoDivElementoPadre,elementoHermanoIzquierdo);
	ordenarNodoEstrella(altura,nodo,elementoIntermedioPadre);
	borrarEnlacesEstrella();
	var ramaRota=nodoHermanoIzquierdo.lastChild;
	nodoHermanoIzquierdo.removeChild(ramaRota);
	centrarHijosEnFuncionAPadreEstrella(nodoHermanoIzquierdo.id);
	var primerHijo=nodoElementos.firstChild.nextSibling;
	nodoElementos.insertBefore(ramaRota,primerHijo);
	centrarHijosEnFuncionAPadreEstrella(nodoElementos.id);
	centrarArbolEstrella(padreNodos);
	setTimeout("moverArbolParaScrollEstrella()",1000);
	if(posicionNodo !== false && posicionNodo !== 'sinMensaje')
	{
		var mensaje="- Redistribuci\u00f3n a derecha.";
		mostrarMensajeOperacionEstrella(mensaje);
	}else
	{
		ejecutarProximaAnimacionEstrella();
	}
}

function intercambiarElementosEstrella(alturaGraficoMCD,nodoGraficoMCD,posicionElementoGraficoMCD,alturaGrafico,nodoGrafico,posicionElementoGrafico)
{
	var idDivElementoMCD=""+alturaGraficoMCD+nodoGraficoMCD+posicionElementoGraficoMCD;
	var divMCD=document.getElementById(idDivElementoMCD);
	var elementoMasChicoDerecho=divMCD.firstChild.nodeValue;
	var idElementoABorrar=""+alturaGrafico+nodoGrafico+posicionElementoGrafico;
	var divABorrar=document.getElementById(idElementoABorrar);
	var elementoABorrar=divABorrar.firstChild.nodeValue;
	$("#"+idDivElementoMCD+"").effect("pulsate",{times:5},500);
	$("#"+idElementoABorrar+"").effect("pulsate",{times:5},500,function(){
			divABorrar.removeChild(divABorrar.lastChild);
			divABorrar.appendChild(document.createTextNode(elementoMasChicoDerecho));
			divMCD.removeChild(divMCD.lastChild);
			divMCD.appendChild(document.createTextNode(elementoABorrar));
			setTimeout("ejecutarProximaAnimacionEstrella()",1000);
		}
	);
}
