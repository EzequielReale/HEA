function buscarDivElementoDivisor(contenedor,elemento)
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

function obtenerUltimoElementoDeNodo(contenedor)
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

function borrarFusionConHermanoDerecho(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar);
	}
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el contenedor de elementos de nodo donde se esta borrando
	var contenedorElementos=nodoElementos.firstChild;
	var idContenedorElementos=contenedorElementos.id;
	//me quedo con el hermano derecho del nodo donde se produce underflow
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHermanoDerecho=nodoHermanoDerecho.id;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	var idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
	//me quedo con el padre de los nodos que estan fusionando
	var contenedorElementos=divElementoAEliminar.parentNode;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},1000);
	$("#"+idContenedorElementosHermanoDerecho+"").effect("pulsate",{times:5},1000);
	$("#"+idDivElementoPadre+"").effect("pulsate",{times:5},1000,ejecutarProximaAnimacion);
}

function borrarFusionConHermanoIzquierdo(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacion(altura,nodo,posicionElemento,elementoAEliminar);
	}
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano izquierdo del nodo donde se produce underflow
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHermanoIzquierdo=nodoHermanoIzquierdo.id;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
	//me quedo con el padre de los nodos que estan fusionando
	var contenedorElementos=divElementoAEliminar.parentNode;
	var idContenedorElementos=contenedorElementos.id;
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisor(contenedorElementosPadre,elementoIntermedioPadre);
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},1000);
	$("#"+idContenedorElementosHermanoIzquierdo+"").effect("pulsate",{times:5},1000);
	$("#"+idDivElementoPadre+"").effect("pulsate",{times:5},1000,ejecutarProximaAnimacion);
}

function fusionConHermanoDerecho(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano derecho del nodo donde se produce underflow
	var nodoHermanoDerecho=nodoElementos.nextSibling;
	var idNodoHermanoDerecho=nodoHermanoDerecho.id;
	//me quedo con el contenedor de elementos del hermano derecho
	var contenedorElementosHermanoDerecho=nodoHermanoDerecho.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	//me quedo con el padre de los nodos que estan fusionando
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//pregunto si el nodo donde se produjo underflow tiene hijos
	if(nodoElementos.childNodes.length == 1)//no tiene hijos
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en la altura uno
		{
			//paso los elementos de los nodos que fusionan al padre
			pasarElementosDeNodo(contenedorElementos,contenedorElementosPadre);
			pasarElementosDeNodo(contenedorElementosHermanoDerecho,contenedorElementosPadre);
			//borro los enlaces
			borrarEnlaces();
			//guardo el numero de nodo a borrar para reutilizarlo
			vectorNumeracion.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracion.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracion.sort(function(a,b){return a-b;});
			//actualizo el numero de nodo
			padreNodos.style.zIndex=nodoElementos.style.zIndex;
			//realizo el efecto de fusion
			$('#'+idNodoElementos).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoElementos)});
			$('#'+idNodoHermanoDerecho).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoHermanoDerecho);var container=document.getElementById("contenedor"); posicionContenedor=position(container);rotularNodo(padreNodos,posicionContenedor);});
			var mensaje="- Fusi\u00f3n con hermano derecho. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacion(mensaje);
			habilitarBotones();
		}else//el padre tiene mas de dos hijos o es altura mayor a uno
		{
			//paso los elementos que quedaron al nodo derecho del nodo que produjo underflow
			pasarElementosDeNodo(contenedorElementos,contenedorElementosHermanoDerecho);
			//paso el elemento divisor del padre al nodo derecho
			idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
			var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
			var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
			ordenarNodo(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
			borrarEnlaces();
			//guardo el numero de nodo reutilizable
			vectorNumeracion.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracion.sort(function(a,b){return a-b;});
			nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
			//realizo el efecto de fusion y elimino el nodo en underflow
			var movimientoAIzquierda=parseFloat(nodoElementos.style.left);
			$('#'+idNodoHermanoDerecho).animate({left:movimientoAIzquierda},1250,function()
				{	padreNodos.removeChild(nodoElementos);
					//decremento todos los id de los nodos que quedaron
					decrementarIdAHermanosPosteriores(nodo,altura);
					var divAbuelo=padreNodos.parentNode;
					centrarArbol(padreNodos);
					setTimeout("moverArbolParaScroll()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano derecho.";
			mostrarMensajeOperacion(mensaje);
		}
	}else
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en la altura uno
		{
			borrarEnlaces();
			//paso los elementos que quedaron al nodo derecho del nodo que produjo underflow
			pasarElementosDeNodo(contenedorElementos,contenedorElementosHermanoDerecho);
			//paso el elemento divisor del padre al nodo derecho
			idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
			var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
			var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
			ordenarNodo(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
			//paso los hijos del nodo en underflow al hermano derecho
			var divHijo=nodoElementos.lastChild;
			for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
			{
				var primerHijo=nodoHermanoDerecho.firstChild.nextSibling;
				//inserto en la primer posicion
				var divAuxiliar=divHijo.previousSibling;
				nodoHermanoDerecho.insertBefore(divHijo,primerHijo);
				divHijo=divAuxiliar;
			}
			//guardo los numeros de nodos reutilizables
			vectorNumeracion.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracion.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracion.sort(function(a,b){return a-b;});
			nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
			centrarHijosEnFuncionAPadre(nodoHermanoDerecho.id);
			//borro el nodo en underflow
			padreNodos.removeChild(nodoElementos);
			contenedor=document.getElementById("contenedor");
			padreNodos.removeChild(nodoHermanoDerecho);
			contenedor.appendChild(nodoHermanoDerecho);
			var topNuevo=parseFloat(padreNodos.style.top);
			var leftNuevo=parseFloat(padreNodos.style.left);
			contenedor.removeChild(padreNodos);
			$('#'+idNodoHermanoDerecho).animate({top:topNuevo,left:leftNuevo},1250,function()
				{	
					decrementarIdAHermanosPosteriores(nodo,altura);
					decrementarAltura(nodoHermanoDerecho);
					setTimeout("moverArbolParaScroll()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano derecho. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacion(mensaje);
		}else
		{
			if((padreNodos.childNodes.length==3)&&(altura!=1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en altura mayor a 1
			{
				//uno los elementos del nodo en underflow en el nodo de la derecha, en este nodo quedan todos los hijos, borro el nodo en underflow, dismuniyo en uno los id de los nodos mayores de la misma altura, pongo el nodo que unio en left 0, espero la proxima accion de la recursion 
				borrarEnlaces();
				//paso los elementos que quedaron al nodo derecho del nodo que produjo underflow
				pasarElementosDeNodo(contenedorElementos,contenedorElementosHermanoDerecho);
				//paso el elemento divisor del padre al nodo derecho
				idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
				var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
				var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
				ordenarNodo(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
				//paso los hijos del nodo en underflow al hermano derecho
				var divHijo=nodoElementos.lastChild;
				for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
				{
					var primerHijo=nodoHermanoDerecho.firstChild.nextSibling;
					//inserto en la primer posicion
					var divAuxiliar=divHijo.previousSibling;
					nodoHermanoDerecho.insertBefore(divHijo,primerHijo);
					divHijo=divAuxiliar;
				}
				//guardo el numero de nodo reutilizable
				vectorNumeracion.push(parseFloat(nodoHermanoDerecho.style.zIndex));
				vectorNumeracion.sort(function(a,b){return a-b;});
				nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
				//borro el nodo en underflow
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosteriores(nodo,altura);
				nodoHermanoDerecho.style.left=0;
				centrarHijosEnFuncionAPadre(nodoHermanoDerecho.id);
				centrarArbol(padreNodos);
				setTimeout("moverArbolParaScroll()",1000);
				var mensaje="- Fusi\u00f3n con hermano derecho.";
				mostrarMensajeOperacion(mensaje);
			}else
			{
				//uno los elementos del nodo en underflow en el nodo de la derecha, en este nodo quedan todos los hijos, borro el nodo en underflow, dismuniyo en uno los id de los nodos mayores de la misma altura, renderizo al padre teniendo cuidado con la posicion de los hijos
				borrarEnlaces();
				//paso los elementos que quedaron al nodo derecho del nodo que produjo underflow
				pasarElementosDeNodo(contenedorElementos,contenedorElementosHermanoDerecho);
				//paso el elemento divisor del padre al nodo derecho
				idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
				var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
				var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
				ordenarNodo(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
				//paso los hijos del nodo en underflow al hermano derecho
				var divHijo=nodoElementos.lastChild;
				for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
				{
					var primerHijo=nodoHermanoDerecho.firstChild.nextSibling;
					//inserto en la primer posicion
					var divAuxiliar=divHijo.previousSibling;
					nodoHermanoDerecho.insertBefore(divHijo,primerHijo);
					divHijo=divAuxiliar;
				}
				//guardo el numero de nodo reutilizable
				vectorNumeracion.push(parseFloat(nodoHermanoDerecho.style.zIndex));
				vectorNumeracion.sort(function(a,b){return a-b;});
				nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
				//borro el nodo en underflow
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosteriores(nodo,altura);
				centrarHijosEnFuncionAPadre(nodoHermanoDerecho.id);
				centrarArbol(padreNodos);
				setTimeout("moverArbolParaScroll()",1000);
				var mensaje="- Fusi\u00f3n con hermano derecho.";
				mostrarMensajeOperacion(mensaje);
			}
		}
	}
}

function fusionConHermanoIzquierdo(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=obtenerElementoPorIdConAjusteDeAltura(idElementoAEliminar);
	//me quedo con el nodo donde esta el elemento a borrar
	var nodoElementos=divElementoAEliminar.parentNode.parentNode;
	var idNodoElementos=nodoElementos.id;
	//me quedo con el hermano izquierdo del nodo donde se produce underflow
	var nodoHermanoIzquierdo=nodoElementos.previousSibling;
	var idNodoHermanoIzquierdo=nodoHermanoIzquierdo.id;
	//me quedo con el contenedor de elementos del hermano izquierdo
	var contenedorElementosHermanoIzquierdo=nodoHermanoIzquierdo.firstChild;
	//me quedo con el contenedor de elementos del nodo que borre elemento
	var contenedorElementos=nodoElementos.firstChild;
	//me quedo con el padre de los nodos que estan fusionando
	var padreNodos=contenedorElementos.parentNode.parentNode;
	//me quedo con el contenedor de elementos del padre
	var contenedorElementosPadre=padreNodos.firstChild;
	//pregunto si el nodo donde se produjo underflow tiene hijos
	if(nodoElementos.childNodes.length == 1)//no tiene hijos
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))//el padre tiene solo dos hijos que son los que estan fusionando
		{
			//paso los elementos de los nodos que fusionan al padre
			pasarElementosDeNodo(contenedorElementos,contenedorElementosPadre);
			pasarElementosDeNodo(contenedorElementosHermanoIzquierdo,contenedorElementosPadre);
			//borro los enlaces
			borrarEnlaces();
			//guardo el numero de nodo a borrar para reutilizarlo
			vectorNumeracion.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracion.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracion.sort(function(a,b){return a-b;});
			//actualizo el numero de nodo
			padreNodos.style.zIndex=nodoHermanoIzquierdo.style.zIndex;
			//realizo el efecto de fusion
			$('#'+idNodoElementos).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoElementos)});
			$('#'+idNodoHermanoIzquierdo).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoHermanoIzquierdo);var container=document.getElementById("contenedor"); posicionContenedor=position(container);rotularNodo(padreNodos,posicionContenedor);});
			var mensaje="- Fusi\u00f3n con hermano izquierdo. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacion(mensaje);
			habilitarBotones();
		}else//el padre tiene mas de dos hijos o la altura es mayor a uno
		{
			//paso los elementos que quedaron al nodo izquierdo del nodo que produjo underflow
			pasarElementosDeNodo(contenedorElementos,contenedorElementosHermanoIzquierdo);
			//paso el elemento divisor del padre al nodo izquierdo
			idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
			var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
			var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
			ordenarNodo(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
			borrarEnlaces();
			//guardo el numero de nodo reutilizable
			vectorNumeracion.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracion.sort(function(a,b){return a-b;});
			//realizo el efecto de fusion y elimino el nodo en underflow
			var movimientoAIzquierda=parseFloat(nodoHermanoIzquierdo.style.left);
			$('#'+idNodoElementos).animate({left:movimientoAIzquierda},1250,function()
				{	padreNodos.removeChild(nodoElementos);
					decrementarIdAHermanosPosteriores(nodo,altura);
					centrarArbol(padreNodos);
					setTimeout("moverArbolParaScroll()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano Izquierdo.";
			mostrarMensajeOperacion(mensaje);
		}
	}else
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en la altura uno
		{
			//tengo que pasar los elementos y los hijos a alguno de los dos y reemplazar la raiz por este nodo teniendo en cuneta los id de los divs que tienen que decrementar su altura
			borrarEnlaces();
			//paso los elementos que quedaron al nodo izquierdo del nodo que produjo underflow
			pasarElementosDeNodo(contenedorElementos,contenedorElementosHermanoIzquierdo);
			//paso el elemento divisor del padre al nodo izquierdo
			idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
			var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
			var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
			ordenarNodo(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
			//paso los hijos del nodo en underflow al hermano izquierdo
			var divHijo=nodoElementos.firstChild.nextSibling;
			for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
			{
				//inserto en la ultima posicion
				if(divHijo.nextSibling!=undefined)
				{
					var divAuxiliar=divHijo.nextSibling;
				}
				nodoHermanoIzquierdo.appendChild(divHijo);
				divHijo=divAuxiliar;	
			}
			//guardo los numeros de nodos reutilizables
			vectorNumeracion.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracion.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracion.sort(function(a,b){return a-b;});
			centrarHijosEnFuncionAPadre(nodoHermanoIzquierdo.id);
			//borro el nodo en underflow
			padreNodos.removeChild(nodoElementos);
			var contenedor=document.getElementById("contenedor");
			padreNodos.removeChild(nodoHermanoIzquierdo);
			contenedor.appendChild(nodoHermanoIzquierdo);
			var topNuevo=parseFloat(padreNodos.style.top);
			var leftNuevo=parseFloat(padreNodos.style.left);
			contenedor.removeChild(padreNodos);
			$('#'+idNodoHermanoIzquierdo).animate({top:topNuevo,left:leftNuevo},1250,function()
				{	
					decrementarIdAHermanosPosteriores(nodo,altura);
					decrementarAltura(nodoHermanoIzquierdo);
					setTimeout("moverArbolParaScroll()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano izquierdo. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacion(mensaje);
		}else
		{
			if((padreNodos.childNodes.length==3)&&(altura!=1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en altura mayor a 1
			{
				//uno los elementos del nodo en underflow en el nodo de la izquierda, en este nodo quedan todos los hijos, borro el nodo en underflow, dismuniyo en uno los id de los nodos mayores de la misma altura, pongo el nodo que unio en left 0, espero la proxima accion de la recursion 
				borrarEnlaces();
				//paso los elementos que quedaron al nodo izquierdo del nodo que produjo underflow
				pasarElementosDeNodo(contenedorElementos,contenedorElementosHermanoIzquierdo);
				//paso el elemento divisor del padre al nodo izquierdo
				var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
				var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
				var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
				ordenarNodo(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
				//paso los hijos del nodo en underflow al hermano izquierdo
				var divHijo=nodoElementos.firstChild.nextSibling;
				for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
				{
					//inserto en la ultima posicion
					if(divHijo.nextSibling!=undefined)
					{
						var divAuxiliar=divHijo.nextSibling;
					}
					nodoHermanoIzquierdo.appendChild(divHijo);
					divHijo=divAuxiliar;
				}
				//guardo el numero de nodo reutilizable
				vectorNumeracion.push(parseFloat(nodoElementos.style.zIndex));
				vectorNumeracion.sort(function(a,b){return a-b;});
				//borro el nodo en underflow
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosteriores(nodo,altura);
				nodoHermanoIzquierdo.style.left=0;
				centrarHijosEnFuncionAPadre(nodoHermanoIzquierdo.id);
				centrarArbol(padreNodos);
				setTimeout("moverArbolParaScroll()",1000);
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
				mostrarMensajeOperacion(mensaje);
			}else
			{
				//uno los elementos del nodo en underflow en el nodo de la izquierda, en este nodo quedan todos los hijos, borro el nodo en underflow, dismuniyo en uno los id de los nodos mayores de la misma altura, renderizo al padre teniendo cuidado con la posicion de los hijos
				borrarEnlaces();
				//paso los elementos que quedaron al nodo izquierdo del nodo que produjo underflow
				pasarElementosDeNodo(contenedorElementos,contenedorElementosHermanoIzquierdo);
				//paso el elemento divisor del padre al nodo derecho
				var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
				var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
				var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
				ordenarNodo(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
				//paso los hijos del nodo en underflow al hermano izquierdo
				var divHijo=nodoElementos.firstChild.nextSibling;
				for(var x=0;x<=nodoElementos.childNodes.length-1;x++)
				{
					//inserto en la ultima posicion
					if(divHijo.nextSibling!=undefined)
					{
						var divAuxiliar=divHijo.nextSibling;
					}
					nodoHermanoIzquierdo.appendChild(divHijo);
					divHijo=divAuxiliar;
				}
				//guardo el numero de nodo reutilizable
				vectorNumeracion.push(parseFloat(nodoElementos.style.zIndex));
				vectorNumeracion.sort(function(a,b){return a-b;});
				//borro el nodo en underflow
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosteriores(nodo,altura);
				centrarHijosEnFuncionAPadre(nodoHermanoIzquierdo.id);
				centrarArbol(padreNodos);
				setTimeout("moverArbolParaScroll()",1000);
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
				mostrarMensajeOperacion(mensaje);
			}
		}
	}
}

function pasarElementosDeNodo(divOrigen,divDestino)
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
				ordenarNodo(alturaDivDestino,nodoDivDestino,elemento);
			}
			if(divParcial.nextSibling!=undefined)
			{
				divParcial=divParcial.nextSibling;
			}
		}
}

function decrementarIdAHermanosPosteriores(numeroNodo,altura)
{
	for(var j=172;j!=0;j--)//172 es el numero maximo de nodos con orden 9 y altura 4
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

function decrementarIdDivsHermanos(altura)
{
	for(var j=172;j!=0;j--)//172 es el numero maximo de nodos con orden 9 y altura 4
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

function intercambiarElementos(alturaGraficoMCD,nodoGraficoMCD,posicionElementoGraficoMCD,alturaGrafico,nodoGrafico,posicionElementoGrafico)
{
	var idDivElementoMCD=""+alturaGraficoMCD+nodoGraficoMCD+posicionElementoGraficoMCD;
	var divMCD=obtenerElementoPorIdConAjusteDeAltura(idDivElementoMCD);
	var elementoMasChicoDerecho=divMCD.firstChild.nodeValue;
	var idElementoABorrar=""+alturaGrafico+nodoGrafico+posicionElementoGrafico;
	var divABorrar=obtenerElementoPorIdConAjusteDeAltura(idElementoABorrar);
	var elementoABorrar=divABorrar.firstChild.nodeValue;
	//intercambio los elementos
	//hago titilar los elementos a intercambiar
	$(divMCD).effect("pulsate",{times:5},500);
	$(divABorrar).effect("pulsate",{times:5},500,function(){
			//realizo el intercambio
			divABorrar.removeChild(divABorrar.lastChild);
			divABorrar.appendChild(document.createTextNode(elementoMasChicoDerecho));
			divMCD.removeChild(divMCD.lastChild);
			divMCD.appendChild(document.createTextNode(elementoABorrar));
			setTimeout("ejecutarProximaAnimacion()",1000);
		}
	);
}

function destruirArbol()
{
	var contenedor=document.getElementById("contenedor");
	var raiz=document.getElementById("N00");
	var historial=document.getElementById("explicacionHistorial");
	while (historial.hasChildNodes()) 
	{
    	historial.removeChild(historial.lastChild);
	}
	if (raiz) 
	{
		contenedor.removeChild(raiz);
	}
	borrarEnlaces();
	ejecutarProximaAnimacion();
}

//FINALIZAR PARTIR NODO
function finalizarPartirNodo(idDivEnglobaDesbordado,idDivNuevoNodoIzquierdo,idDivNuevoNodoDerecho,idDivPadre,numeroNodo,alturaNodo)
{
	/*me quedo con el div provisorio que engloba al nodo desbordado*/
	var divEnglobaDesbordado=obtenerElementoPorIdConAjusteDeAltura(idDivEnglobaDesbordado);
	if (!divEnglobaDesbordado) {
		borrarEnlaces();
		setTimeout("moverArbolParaScroll()",20);
		return;
	}
	/*me quedo con el nuevo nodo izquierdo*/
	var nuevoNodoIzquierdo=obtenerElementoPorIdConAjusteDeAltura(idDivNuevoNodoIzquierdo);
	/*me quedo con el nuevo nodo derecho*/
	var nuevoNodoDerecho=obtenerElementoPorIdConAjusteDeAltura(idDivNuevoNodoDerecho);
	/*me quedo con el nodo padre del nodo desbordado - use actual parentNode*/
	var divPadreDesbordado=divEnglobaDesbordado.parentNode;
	/*determino si el nodo desbordado es el mas izq, el mas der o intermedio*/
	var alerta=divPadreDesbordado.childNodes.length-2;
	//me quedo con la raiz del arbol
	var divRaiz=document.getElementById("N00");
	/*inserto los nodos en la posicion correspondiente*/
	var topNodoIzquierdo=parseFloat(divEnglobaDesbordado.style.top);
	var topNodoDerecho=parseFloat(divEnglobaDesbordado.style.top);
	nuevoNodoIzquierdo.style.top=topNodoIzquierdo;
	nuevoNodoDerecho.style.top=topNodoDerecho;
	divPadreDesbordado.insertBefore(nuevoNodoIzquierdo,divEnglobaDesbordado);
	divPadreDesbordado.insertBefore(nuevoNodoDerecho,divEnglobaDesbordado);
	/*elimino el nodo desbordado*/
	divPadreDesbordado.removeChild(divEnglobaDesbordado);
	if(nuevoNodoIzquierdo.childNodes.length > 1)
	{
		centrarHijosEnFuncionAPadre(nuevoNodoIzquierdo.id);
		centrarHijosEnFuncionAPadre(nuevoNodoDerecho.id);
	}
	//centro el arbol
	centrarArbol(divPadreDesbordado);
	/*limpio las explicaciones de los nodos*/
	var divParcialIzquierdo=nuevoNodoIzquierdo.firstChild;
	var divElementoIzquierdo=divParcialIzquierdo.firstChild.nextSibling;
	var divParcialDerecho=nuevoNodoDerecho.firstChild;
	var divElementoDerecho=divParcialDerecho.firstChild.nextSibling;
	for(x=0;x<=((divParcialIzquierdo.childNodes.length-1)/2)-1;x++)
	{
			divElementoIzquierdo.style.backgroundColor=color_nodo;
			divElementoIzquierdo=divElementoIzquierdo.nextSibling.nextSibling;
	}
	for(y=0;y<=((divParcialDerecho.childNodes.length-1)/2)-1;y++)
	{
			divElementoDerecho.style.backgroundColor=color_nodo;
			divElementoDerecho=divElementoDerecho.nextSibling.nextSibling;
	}
	/*borro los elementos de explicacion*/
	divExplicacionIzquierdo=document.getElementById('explicacionNuevoNodoIzquierdo');
	if(divExplicacionIzquierdo && divExplicacionIzquierdo.parentNode) divExplicacionIzquierdo.parentNode.removeChild(divExplicacionIzquierdo);
	divExplicacionDerecho=document.getElementById('explicacionNuevoNodoDerecho');
	if(divExplicacionDerecho && divExplicacionDerecho.parentNode) divExplicacionDerecho.parentNode.removeChild(divExplicacionDerecho);
	borrarEnlaces();
	setTimeout("moverArbolParaScroll()",20)
}

function centrarArbol(divPadre)
{
	centrarHijosEnFuncionAPadre(divPadre.id);
	while(divPadre.id != "N00")
	{
		divPadre=divPadre.parentNode;
		centrarHijosEnFuncionAPadre(divPadre.id);
	}
}

function deshabilitarBotones()
{
	var botonInsertar=document.getElementById("insertar");
	botonInsertar.disabled=true;
	var botonEliminar=document.getElementById("eliminar");
	botonEliminar.disabled=true;
	var botonBuscar=document.getElementById("busco");
	botonBuscar.disabled=true;
	var botonLimpiar=document.getElementById("resetear");
	botonLimpiar.disabled=true;
	var botonCrear=document.getElementById("crearArbol");
	botonCrear.disabled=true;
	var editInsercion=document.getElementById("numeroAInsertar");
	editInsercion.disabled=true;
	var editEliminacion=document.getElementById("numeroAEliminar");
	editEliminacion.disabled=true;
	var editBuscar=document.getElementById("numeroABuscar");
	editBuscar.disabled=true;
	var editOrden=document.getElementById("orden");
	editOrden.disabled=true;
	var editTipoArbol=document.getElementById("tipoArbol");
	editTipoArbol.disabled=true;
}

function habilitarBotones()
{
	var botonInsertar=document.getElementById("insertar");
	botonInsertar.disabled=false;
	var botonEliminar=document.getElementById("eliminar");
	botonEliminar.disabled=false;
	var botonBuscar=document.getElementById("busco");
	botonBuscar.disabled=false;
	var botonLimpiar=document.getElementById("resetear");
	botonLimpiar.disabled=false;
	var botonCrear=document.getElementById("crearArbol");
	botonCrear.disabled=false;
	var editInsercion=document.getElementById("numeroAInsertar");
	editInsercion.disabled=false;
	var editEliminacion=document.getElementById("numeroAEliminar");
	editEliminacion.disabled=false;
	var editBuscar=document.getElementById("numeroABuscar");
	editBuscar.disabled=false;
	var editOrden=document.getElementById("orden");
	editOrden.disabled=false;
	var editTipoArbol=document.getElementById("tipoArbol");
	editTipoArbol.disabled=false;
}
