function buscarDivElementoDivisorBMas(contenedor,elemento)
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

function borrarFusionConHermanoDerechoBMas(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionBMas(altura,nodo,posicionElemento,elementoAEliminar);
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
	var idDivElementoPadre=buscarDivElementoDivisorBMas(contenedorElementosPadre,elementoIntermedioPadre);
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},1000);
	$("#"+idContenedorElementosHermanoDerecho+"").effect("pulsate",{times:5},1000);
	$("#"+idDivElementoPadre+"").effect("pulsate",{times:5},1000,ejecutarProximaAnimacionBMas);
}

function fusionConHermanoDerechoBMas(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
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
			//borro el elemento del padre que era una copia
			borrarElementoDeNodoHojaSinUnderBMas(0,0,0,true);
			//paso los elementos de los nodos que fusionan al padre
			pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosPadre);
			pasarElementosDeNodoBMas(contenedorElementosHermanoDerecho,contenedorElementosPadre);
			//borro los enlaces
			borrarEnlacesBMas();
			//guardo el numero de nodo a borrar para reutilizarlo
			vectorNumeracionBMas.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracionBMas.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracionBMas.sort(function(a,b){return a-b;});
			//actualizo el numero de nodo
			padreNodos.style.zIndex=nodoElementos.style.zIndex;
			//realizo el efecto de fusion
			$('#'+idNodoElementos).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoElementos)});
			$('#'+idNodoHermanoDerecho).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoHermanoDerecho);var container=document.getElementById("contenedor"); posicionContenedor=position(container);rotularNodo(padreNodos,posicionContenedor);});
			var mensaje="- Fusi\u00f3n con hermano derecho. Dismimuci\u00f3n de altura."
			mostrarMensajeOperacionBMas(mensaje);
			habilitarBotonesBMas();
			
		}else//el padre tiene mas de dos hijos o es altura mayor a uno
		{
			//paso los elementos que quedaron al nodo derecho del nodo que produjo underflow
			pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosHermanoDerecho);
			borrarEnlacesBMas();
			//guardo el numero de nodo reutilizable
			vectorNumeracionBMas.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracionBMas.sort(function(a,b){return a-b;});
			nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
			//realizo el efecto de fusion y elimino el nodo en underflow
			var movimientoAIzquierda=parseFloat(nodoElementos.style.left);
			$('#'+idNodoHermanoDerecho).animate({left:movimientoAIzquierda},1250,function()
				{	padreNodos.removeChild(nodoElementos);
					//decremento todos los id de los nodos que quedaron
					decrementarIdAHermanosPosterioresBMas(nodo,altura);
					centrarArbolBMas(padreNodos);
					setTimeout("moverArbolParaScrollBMas()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano derecho."
			mostrarMensajeOperacionBMas(mensaje);
		}
	}else
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en la altura uno
		{
			borrarEnlacesBMas();
			//paso los elementos que quedaron al nodo derecho del nodo que produjo underflow
			pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosHermanoDerecho);
			//paso el elemento divisor del padre al nodo derecho
			idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
			var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
			var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
			ordenarNodoBMas(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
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
			vectorNumeracionBMas.push(parseFloat(nodoHermanoDerecho.style.zIndex));
			vectorNumeracionBMas.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracionBMas.sort(function(a,b){return a-b;});
			nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
			centrarHijosEnFuncionAPadreBMas(nodoHermanoDerecho.id);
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
					decrementarIdAHermanosPosterioresBMas(nodo,altura);
					decrementarAlturaBMas(nodoHermanoDerecho);
					setTimeout("moverArbolParaScrollBMas()",1000);
				}
			);
			var mensaje="- Fusi\u00f3n con hermano derecho. Disminuci\u00f3n de altura.";
			mostrarMensajeOperacionBMas(mensaje);
		}else
		{
			if((padreNodos.childNodes.length==3)&&(altura!=1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en altura mayor a 1
			{
				//uno los elementos del nodo en underflow en el nodo de la derecha, en este nodo quedan todos los hijos, borro el nodo en underflow, dismuniyo en uno los id de los nodos mayores de la misma altura, pongo el nodo que unio en left 0, espero la proxima accion de la recursion 
				borrarEnlacesBMas();
				//paso los elementos que quedaron al nodo derecho del nodo que produjo underflow
				pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosHermanoDerecho);
				//paso el elemento divisor del padre al nodo derecho
				idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
				var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
				var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
				ordenarNodoBMas(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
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
				vectorNumeracionBMas.push(parseFloat(nodoHermanoDerecho.style.zIndex));
				vectorNumeracionBMas.sort(function(a,b){return a-b;});
				nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
				//borro el nodo en underflow
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosterioresBMas(nodo,altura);
				nodoHermanoDerecho.style.left=0;
				centrarHijosEnFuncionAPadreBMas(nodoHermanoDerecho.id);
				centrarArbolBMas(padreNodos);
				setTimeout("moverArbolParaScrollBMas()",1000);
				var mensaje="- Fusi\u00f3n con hermano derecho.";
				mostrarMensajeOperacionBMas(mensaje);
			}else
			{
				//uno los elementos del nodo en underflow en el nodo de la derecha, en este nodo quedan todos los hijos, borro el nodo en underflow, dismuniyo en uno los id de los nodos mayores de la misma altura, renderizo al padre teniendo cuidado con la posicion de los hijos
				borrarEnlacesBMas();
				//paso los elementos que quedaron al nodo derecho del nodo que produjo underflow
				pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosHermanoDerecho);
				//paso el elemento divisor del padre al nodo derecho
				idContenedorElementosHermanoDerecho=contenedorElementosHermanoDerecho.id;
				var alturaDivDestino=idContenedorElementosHermanoDerecho[1];
				var nodoDivDestino=idContenedorElementosHermanoDerecho.substr(2,idContenedorElementosHermanoDerecho.length-2);
				ordenarNodoBMas(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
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
				vectorNumeracionBMas.push(parseFloat(nodoHermanoDerecho.style.zIndex));
				vectorNumeracionBMas.sort(function(a,b){return a-b;});
				nodoHermanoDerecho.style.zIndex=nodoElementos.style.zIndex;
				//borro el nodo en underflow
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosterioresBMas(nodo,altura);
				centrarHijosEnFuncionAPadreBMas(nodoHermanoDerecho.id);
				centrarArbolBMas(padreNodos);
				setTimeout("moverArbolParaScrollBMas()",1000);
				var mensaje="- Fusi\u00f3n con hermano derecho.";
				mostrarMensajeOperacionBMas(mensaje);
			}
		}
	}
}

function borrarFusionConHermanoIzquierdoBMas(altura,nodo,posicionElemento,elementoIntermedioPadre)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
	var elementoAEliminar=divElementoAEliminar.firstChild.nodeValue;
	divElementoAEliminar.removeChild(divElementoAEliminar.lastChild);
	//me quedo con el div siguiente al que se borro
	var divPosterior=divElementoAEliminar.nextSibling.nextSibling;
	if(divPosterior.hasChildNodes())
	{
		ordenarNodoEliminacionBMas(altura,nodo,posicionElemento,elementoAEliminar);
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
	var idDivElementoPadre=buscarDivElementoDivisorBMas(contenedorElementosPadre,elementoIntermedioPadre);
	$("#"+idContenedorElementos+"").effect("pulsate",{times:5},1000);
	$("#"+idContenedorElementosHermanoIzquierdo+"").effect("pulsate",{times:5},1000);
	$("#"+idDivElementoPadre+"").effect("pulsate",{times:5},1000,ejecutarProximaAnimacionBMas);
}

function fusionConHermanoIzquierdoBMas(altura,nodo,posicionElemento,elementoIntermedioPadre,posicionNodo)
{
	var idElementoAEliminar=""+altura+nodo+posicionElemento;
	var divElementoAEliminar=document.getElementById(idElementoAEliminar);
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
			//borro el elemento del padre que era una copia
			borrarElementoDeNodoHojaSinUnderBMas(0,0,0,true);
			//paso los elementos de los nodos que fusionan al padre
			pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosPadre);
			pasarElementosDeNodoBMas(contenedorElementosHermanoIzquierdo,contenedorElementosPadre);
			//borro los enlaces
			borrarEnlacesBMas();
			//guardo el numero de nodo a borrar para reutilizarlo
			vectorNumeracionBMas.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracionBMas.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracionBMas.sort(function(a,b){return a-b;});
			//actualizo el numero de nodo
			padreNodos.style.zIndex=nodoHermanoIzquierdo.style.zIndex;
			//realizo el efecto de fusion
			$('#'+idNodoElementos).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoElementos)});
			$('#'+idNodoHermanoIzquierdo).animate({top:0,left:0},1250,function(){padreNodos.removeChild(nodoHermanoIzquierdo);var container=document.getElementById("contenedor"); posicionContenedor=position(container);rotularNodo(padreNodos,posicionContenedor);});
			if(posicionNodo=="extremo")
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo. Disminuci\u00f3n de altura.";
			}else
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo. Disminuci\u00f3n de altura.";
			}
			mostrarMensajeOperacionBMas(mensaje);
			habilitarBotonesBMas();
			
		}else//el padre tiene mas de dos hijos o la altura es mayor a uno
		{
			//paso los elementos que quedaron al nodo izquierdo del nodo que produjo underflow
			pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosHermanoIzquierdo);
			borrarEnlacesBMas();
			//guardo el numero de nodo reutilizable
			vectorNumeracionBMas.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracionBMas.sort(function(a,b){return a-b;});
			//realizo el efecto de fusion y elimino el nodo en underflow
			var movimientoAIzquierda=parseFloat(nodoHermanoIzquierdo.style.left);
			$('#'+idNodoElementos).animate({left:movimientoAIzquierda},1250,function()
				{	padreNodos.removeChild(nodoElementos);
					decrementarIdAHermanosPosterioresBMas(nodo,altura);
					centrarArbolBMas(padreNodos);
					setTimeout("moverArbolParaScrollBMas()",1000);
				}
			);
			if(posicionNodo=="extremo")
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
			}else
			{
				var mensaje="-Fusi\u00f3n con hermano izquierdo.";
			}
			mostrarMensajeOperacionBMas(mensaje);
		}
	}else
	{
		if((padreNodos.childNodes.length==3)&&(altura==1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en la altura uno
		{
			//tengo que pasar los elementos y los hijos a alguno de los dos y reemplazar la raiz por este nodo teniendo en cuneta los id de los divs que tienen que decrementar su altura
			borrarEnlacesBMas();
			//paso los elementos que quedaron al nodo izquierdo del nodo que produjo underflow
			pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosHermanoIzquierdo);
			//paso el elemento divisor del padre al nodo izquierdo
			idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
			var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
			var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
			ordenarNodoBMas(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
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
			vectorNumeracionBMas.push(parseFloat(nodoElementos.style.zIndex));
			vectorNumeracionBMas.push(parseFloat(padreNodos.style.zIndex));
			vectorNumeracionBMas.sort(function(a,b){return a-b;});
			centrarHijosEnFuncionAPadreBMas(nodoHermanoIzquierdo.id);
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
					decrementarIdAHermanosPosterioresBMas(nodo,altura);
					decrementarAlturaBMas(nodoHermanoIzquierdo);
					setTimeout("moverArbolParaScrollBMas()",1000);
				}
			);
			if(posicionNodo=="extremo")
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo. Disminuci\u00f3n de altura.";
			}else
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo. Disminuci\u00f3n de altura.";
			}
			mostrarMensajeOperacionBMas(mensaje);
		}else
		{
			if((padreNodos.childNodes.length==3)&&(altura!=1))//el padre tiene solo dos hijos que son los que estan fusionando y estan en altura mayor a 1
			{
				//uno los elementos del nodo en underflow en el nodo de la izquierda, en este nodo quedan todos los hijos, borro el nodo en underflow, dismuniyo en uno los id de los nodos mayores de la misma altura, pongo el nodo que unio en left 0, espero la proxima accion de la recursion 
				borrarEnlacesBMas();
				//paso los elementos que quedaron al nodo izquierdo del nodo que produjo underflow
				pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosHermanoIzquierdo);
				//paso el elemento divisor del padre al nodo izquierdo
				var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
				var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
				var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
				ordenarNodoBMas(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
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
				vectorNumeracionBMas.push(parseFloat(nodoElementos.style.zIndex));
				vectorNumeracionBMas.sort(function(a,b){return a-b;});
				//borro el nodo en underflow
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosterioresBMas(nodo,altura);
				nodoHermanoIzquierdo.style.left=0;
				centrarHijosEnFuncionAPadreBMas(nodoHermanoIzquierdo.id);
				centrarArbolBMas(padreNodos);
				setTimeout("moverArbolParaScrollBMas()",1000);
				if(posicionNodo=="extremo")
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
			}else
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
			}
				mostrarMensajeOperacionBMas(mensaje);
			}else
			{
				//uno los elementos del nodo en underflow en el nodo de la izquierda, en este nodo quedan todos los hijos, borro el nodo en underflow, dismuniyo en uno los id de los nodos mayores de la misma altura, renderizo al padre teniendo cuidado con la posicion de los hijos
				borrarEnlacesBMas();
				//paso los elementos que quedaron al nodo izquierdo del nodo que produjo underflow
				pasarElementosDeNodoBMas(contenedorElementos,contenedorElementosHermanoIzquierdo);
				//paso el elemento divisor del padre al nodo derecho
				var idContenedorElementosHermanoIzquierdo=contenedorElementosHermanoIzquierdo.id;
				var alturaDivDestino=idContenedorElementosHermanoIzquierdo[1];
				var nodoDivDestino=idContenedorElementosHermanoIzquierdo.substr(2,idContenedorElementosHermanoIzquierdo.length-2);
				ordenarNodoBMas(alturaDivDestino,nodoDivDestino,elementoIntermedioPadre);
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
				vectorNumeracionBMas.push(parseFloat(nodoElementos.style.zIndex));
				vectorNumeracionBMas.sort(function(a,b){return a-b;});
				//borro el nodo en underflow
				padreNodos.removeChild(nodoElementos);
				decrementarIdAHermanosPosterioresBMas(nodo,altura);
				centrarHijosEnFuncionAPadreBMas(nodoHermanoIzquierdo.id);
				centrarArbolBMas(padreNodos);
				setTimeout("moverArbolParaScrollBMas()",1000);
				if(posicionNodo=="extremo")
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
			}else
			{
				var mensaje="- Fusi\u00f3n con hermano izquierdo.";
			}
			   mostrarMensajeOperacionBMas(mensaje);
			}
		}
	}
}

function pasarElementosDeNodoBMas(divOrigen,divDestino)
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
				ordenarNodoBMas(alturaDivDestino,nodoDivDestino,elemento);
			}
			if(divParcial.nextSibling!=undefined)
			{
				divParcial=divParcial.nextSibling;
			}
		}
}

function decrementarIdAHermanosPosterioresBMas(numeroNodo,altura)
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
