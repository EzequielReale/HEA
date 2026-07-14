function buscarDivElementoDivisorEstrella(contenedor,elemento)
{
	var divActual=contenedor.firstChild.nextSibling;
	var elementoADevolver;
	for(var x=1;x<=maxElementos;x++)
	{
		if(divActual && divActual.firstChild && divActual.firstChild.nodeValue == elemento)
		{
			elementoADevolver=divActual.id;
			break;
		}
		if(divActual && divActual.nextSibling!=undefined)
		{
			divActual=divActual.nextSibling.nextSibling;
		}
	}
	return elementoADevolver;
}

function obtenerUltimoElementoDeNodoEstrella(contenedor)
{
	var divActual=contenedor.firstChild.nextSibling;
	var ultimoElemento;
	for(var x=1;x<=maxElementos;x++)
	{
		if(divActual.hasChildNodes())
		{
			ultimoElemento=divActual;
		}
		if(divActual.nextSibling!=undefined)
		{
			divActual=divActual.nextSibling.nextSibling;
		}
	}
	return ultimoElemento;
}

function borrarFusionConHermanoDerechoEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar);
	}
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var contenedorElementos=nodoElementos.firstChild;
	var idContenedorElementos=contenedorElementos.id;
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHermanoDerecho=nodoHermanoDerecho.id;
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	var idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},1000);
	$("#"+idContenedorElementosHermanoDerecho+"").effect("pulsate",{times:5},1000);
	$("#"+idDivElementoPadre+"").effect("pulsate",{times:5},1000,ejecutarProximaAnimacionEstrella);
}

function borrarFusionConHermanoIzquierdoEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionEstrella(altura,nodo,posicionElemento,elementoAEliminar);
	}
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHermanoIzquierdo=nodoHermanoIzquierdo.id;
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
	var contenedorElementos=divElementoAEliminar.parentNode;
	var idContenedorElementos=contenedorElementos.id;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},1000);
	$("#"+idContenedorElementosHermanoIzquierdo+"").effect("pulsate",{times:5},1000);
	$("#"+idDivElementoPadre+"").effect("pulsate",{times:5},1000,ejecutarProximaAnimacionEstrella);
}

function fusionConHermanoDerechoEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHermanoDerecho=nodoHermanoDerecho.id;
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	if(nodoElementos.childNodes.length == 1)
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))
		{
			pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosPadre);
			pasarElementosDeNodoEstrella(contenedorElementosHermanoDerecho,contenedorElementosPadre);
			borrarEnlacesEstrella();
			vectorNumeracionEstrella.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracionEstrella.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracionEstrella.sort(function(a,b){return a-b;});
			padreNodos.style.zIndex=nodoElementos.style.zIndex;
			$('#'+idNodoElementos).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoElementos)});
			$('#'+idNodoHermanoDerecho).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoHermanoDerecho);var container=document.getElementById("contenedor"); posicionContenedor=position(container);rotularNodoEstrella(padreNodos,posicionContenedor);});
			var mensaje="- Fusi\u00f3n con hermano derecho. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacionEstrella(mensaje);
			habilitarBotonesEstrella();
		}else
		{
			pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosHermanoDerecho);
			idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
			var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
			var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
			ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
			borrarEnlacesEstrella();
			vectorNumeracionEstrella.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracionEstrella.sort(function(a,b){return a-b;});
			nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
			var movimientoAIzquierda=parseFloat(nodoElementos.style.left);
			$('#'+idNodoHermanoDerecho).animate({left:movimientoAIzquierda},1250,function()
				{	padreNodos.removeChild(nodoElementos);
					decrementarIdAHermanosPosterioresEstrella(nodo,altura);
					var divAbuelo=padreNodos.parentNode;
					centrarArbolEstrella(padreNodos);
					setTimeout("moverArbolParaScrollEstrella()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano derecho.";
			mostrarMensajeOperacionEstrella(mensaje);
			habilitarBotonesEstrella();
		}
	}else
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))
		{
			borrarEnlacesEstrella();
			pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosHermanoDerecho);
			idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
			var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
			var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
			ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
			var divHijo=nodoElementos.lastChild;
			for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
			{
				var primerHijo=nodoHermanoDerecho.firstChild.nextSibling;
				var divAuxiliar=divHijo.previousSibling;
				nodoHermanoDerecho.insertBefore(divHijo,primerHijo);
				divHijo=divAuxiliar;
			}
			vectorNumeracionEstrella.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracionEstrella.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracionEstrella.sort(function(a,b){return a-b;});
			nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
			centrarHijosEnFuncionAPadreEstrella(nodoHermanoDerecho.id);
			padreNodos.removeChild(nodoElementos);
			contenedor=document.getElementById("contenedor");
			padreNodos.removeChild(nodoHermanoDerecho);
			contenedor.appendChild(nodoHermanoDerecho);
			var topNuevo=parseFloat(padreNodos.style.top);
			var leftNuevo=parseFloat(padreNodos.style.left);
			contenedor.removeChild(padreNodos);
			$('#'+idNodoHermanoDerecho).animate({top:topNuevo,left:leftNuevo},1250,function()
				{	
					decrementarIdAHermanosPosterioresEstrella(nodo,altura);
					decrementarAlturaEstrella(nodoHermanoDerecho);
					setTimeout("moverArbolParaScrollEstrella()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano derecho. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacionEstrella(mensaje);
			habilitarBotonesEstrella();
		}else
		{
			if((padreNodos.childNodes.length==3)&&(altura!=1))
			{
				borrarEnlacesEstrella();
				pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosHermanoDerecho);
				idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
				var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
				var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
				ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
				var divHijo=nodoElementos.lastChild;
				for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
				{
					var primerHijo=nodoHermanoDerecho.firstChild.nextSibling;
					var divAuxiliar=divHijo.previousSibling;
					nodoHermanoDerecho.insertBefore(divHijo,primerHijo);
					divHijo=divAuxiliar;
				}
				vectorNumeracionEstrella.push(parseFloat(nodoHermanoDerecho.style.zIndex));
				vectorNumeracionEstrella.sort(function(a,b){return a-b;});
				nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosterioresEstrella(nodo,altura);
				nodoHermanoDerecho.style.left=0;
				centrarHijosEnFuncionAPadreEstrella(nodoHermanoDerecho.id);
				centrarArbolEstrella(padreNodos);
				setTimeout("moverArbolParaScrollEstrella()",1000);
				var mensaje="- Fusi\u00f3n con hermano derecho.";
				mostrarMensajeOperacionEstrella(mensaje);
				habilitarBotonesEstrella();
			}else
			{
				borrarEnlacesEstrella();
				pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosHermanoDerecho);
				idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
				var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
				var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
				ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
				var divHijo=nodoElementos.lastChild;
				for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
				{
					var primerHijo=nodoHermanoDerecho.firstChild.nextSibling;
					var divAuxiliar=divHijo.previousSibling;
					nodoHermanoDerecho.insertBefore(divHijo,primerHijo);
					divHijo=divAuxiliar;
				}
				vectorNumeracionEstrella.push(parseFloat(nodoHermanoDerecho.style.zIndex));
				vectorNumeracionEstrella.sort(function(a,b){return a-b;});
				nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosterioresEstrella(nodo,altura);
				centrarHijosEnFuncionAPadreEstrella(nodoHermanoDerecho.id);
				centrarArbolEstrella(padreNodos);
				setTimeout("moverArbolParaScrollEstrella()",1000);
				var mensaje="- Fusi\u00f3n con hermano derecho.";
				mostrarMensajeOperacionEstrella(mensaje);
				habilitarBotonesEstrella();
			}
		}
	}
}

function fusionConHermanoIzquierdoEstrella(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHermanoIzquierdo=nodoHermanoIzquierdo.id;
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	var contenedorElementos=nodoElementos.firstChild;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	var contenedorElementosPadre=padreNodos.firstChild;
	if(nodoElementos.childNodes.length == 1)
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))
		{
			pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosPadre);
			pasarElementosDeNodoEstrella(contenedorElementosHermanoIzquierdo,contenedorElementosPadre);
			borrarEnlacesEstrella();
			vectorNumeracionEstrella.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracionEstrella.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracionEstrella.sort(function(a,b){return a-b;});
			padreNodos.style.zIndex=nodoHermanoIzquierdo.style.zIndex;
			$('#'+idNodoElementos).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoElementos)});
			$('#'+idNodoHermanoIzquierdo).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoHermanoIzquierdo);var container=document.getElementById("contenedor"); posicionContenedor=position(container);rotularNodoEstrella(padreNodos,posicionContenedor);});
			var mensaje="- Fusi\u00f3n con hermano izquierdo. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacionEstrella(mensaje);
			habilitarBotonesEstrella();
		}else
		{
			pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosHermanoIzquierdo);
			idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
			var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
			var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
			ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
			borrarEnlacesEstrella();
			vectorNumeracionEstrella.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracionEstrella.sort(function(a,b){return a-b;});
			var movimientoAIzquierda=parseFloat(nodoHermanoIzquierdo.style.left);
			$('#'+idNodoElementos).animate({left:movimientoAIzquierda},1250,function()
				{	padreNodos.removeChild(nodoElementos);
					decrementarIdAHermanosPosterioresEstrella(nodo,altura);
					centrarArbolEstrella(padreNodos);
					setTimeout("moverArbolParaScrollEstrella()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano Izquierdo.";
			mostrarMensajeOperacionEstrella(mensaje);
			habilitarBotonesEstrella();
		}
	}else
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))
		{
			borrarEnlacesEstrella();
			pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosHermanoIzquierdo);
			idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
			var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
			var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
			ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
			var divHijo=nodoElementos.firstChild.nextSibling;
			for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
			{
				if(divHijo.nextSibling!=undefined)
				{
					var divAuxiliar=divHijo.nextSibling;
				}
				nodoHermanoIzquierdo.appendChild(divHijo);
				divHijo=divAuxiliar;
			}
			vectorNumeracionEstrella.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracionEstrella.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracionEstrella.sort(function(a,b){return a-b;});
			centrarHijosEnFuncionAPadreEstrella(nodoHermanoIzquierdo.id);
			padreNodos.removeChild(nodoElementos);
			var contenedor=document.getElementById("contenedor");
			padreNodos.removeChild(nodoHermanoIzquierdo);
			contenedor.appendChild(nodoHermanoIzquierdo);
			var topNuevo=parseFloat(padreNodos.style.top);
			var leftNuevo=parseFloat(padreNodos.style.left);
			contenedor.removeChild(padreNodos);
			$('#'+idNodoHermanoIzquierdo).animate({top:topNuevo,left:leftNuevo},1250,function()
				{	
					decrementarIdAHermanosPosterioresEstrella(nodo,altura);
					decrementarAlturaEstrella(nodoHermanoIzquierdo);
					setTimeout("moverArbolParaScrollEstrella()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano izquierdo. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacionEstrella(mensaje);
			habilitarBotonesEstrella();
		}else
		{
			if((padreNodos.childNodes.length==3)&&(altura!=1))
			{
				borrarEnlacesEstrella();
				pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosHermanoIzquierdo);
				var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
				var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
				var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
				ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
				var divHijo=nodoElementos.firstChild.nextSibling;
				for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
				{
					if(divHijo.nextSibling!=undefined)
					{
						var divAuxiliar=divHijo.nextSibling;
					}
					nodoHermanoIzquierdo.appendChild(divHijo);
					divHijo=divAuxiliar;
				}
				vectorNumeracionEstrella.push(parseFloat(nodoElementos.style.zIndex));
				vectorNumeracionEstrella.sort(function(a,b){return a-b;});
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosterioresEstrella(nodo,altura);
				nodoHermanoIzquierdo.style.left=0;
				centrarHijosEnFuncionAPadreEstrella(nodoHermanoIzquierdo.id);
				centrarArbolEstrella(padreNodos);
				setTimeout("moverArbolParaScrollEstrella()",1000);
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
				mostrarMensajeOperacionEstrella(mensaje);
				habilitarBotonesEstrella();
			}else
			{
				borrarEnlacesEstrella();
				pasarElementosDeNodoEstrella(contenedorElementos,contenedorElementosHermanoIzquierdo);
				var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
				var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
				var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
				ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
				var divHijo=nodoElementos.firstChild.nextSibling;
				for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
				{
					if(divHijo.nextSibling!=undefined)
					{
						var divAuxiliar=divHijo.nextSibling;
					}
					nodoHermanoIzquierdo.appendChild(divHijo);
					divHijo=divAuxiliar;
				}
				vectorNumeracionEstrella.push(parseFloat(nodoElementos.style.zIndex));
				vectorNumeracionEstrella.sort(function(a,b){return a-b;});
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosterioresEstrella(nodo,altura);
				centrarHijosEnFuncionAPadreEstrella(nodoHermanoIzquierdo.id);
				centrarArbolEstrella(padreNodos);
				setTimeout("moverArbolParaScrollEstrella()",1000);
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
				mostrarMensajeOperacionEstrella(mensaje);
				habilitarBotonesEstrella();
			}
		}
	}
}

function pasarElementosDeNodoEstrella(divOrigen,divDestino)
{
	    var divParcial=divOrigen.firstChild;
		var idDivDestino=divDestino.id;
		var alturaDivDestino=idDivDestino[1];
		var nodoDivDestino=idDivDestino.substr(2,idDivDestino.length-2);
		for(var i=1;i < divOrigen.childNodes.length;i++)
		{
			if(divParcial.hasChildNodes())
			{
				elemento=divParcial.firstChild.nodeValue;
				ordenarNodoEstrella(alturaDivDestino,nodoDivDestino,elemento);
			}
			if(divParcial.nextSibling!=undefined)
			{
				divParcial=divParcial.nextSibling;
			}
		}
}

function decrementarIdAHermanosPosterioresEstrella(numeroNodo,altura)
{
	for(var j=172;j!=0;j--)
	{
		var idHermano="N"+altura+j;
		var divHermano=document.getElementById(idHermano);
		if(divHermano != undefined)
		{
			if(j > numeroNodo)
			{
					divHermano.id="N"+altura+parseInt(j-1);
					var divElementos=divHermano.firstChild;
					divElementos.id="E"+altura+parseInt(j-1);
					divElemento=divElementos.firstChild;
					for(var h=0;h<=divElementos.childNodes.length-1;h++)
					{
						var idElemento=divElemento.id;
						if(idElemento[0]=="P")
						{
							divElemento.id="P"+altura+parseInt(j-1)+idElemento[idElemento.length-1];
						}else
						{
							divElemento.id=""+altura+parseInt(j-1)+idElemento[idElemento.length-1];
						}
						divElemento=divElemento.nextSibling;
					}
			}
		}
	}
}

function decrementarIdDivsHermanosEstrella(altura)
{
	for(var j=172;j!=0;j--)
	{
		var idHermano="N"+altura+j;
		var divHermano=document.getElementById(idHermano);
		if(divHermano != undefined)
		{
				divHermano.id="N"+altura+parseInt(j-1);
				var divElementos=divHermano.firstChild;
				divElementos.id="E"+altura+parseInt(j-1);
				divElemento=divElementos.firstChild;
				for(var h=0;h<=divElementos.childNodes.length-1;h++)
				{
					var idElemento=divElemento.id;
					if(idElemento[0]=="P")
					{
						divElemento.id="P"+altura+parseInt(j-1)+idElemento[idElemento.length-1];
					}else
					{
						divElemento.id=""+altura+parseInt(j-1)+idElemento[idElemento.length-1];
					}
					divElemento=divElemento.nextSibling;
				}
		}
	}
}
