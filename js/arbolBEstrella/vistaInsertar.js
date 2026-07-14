function deshabilitarBotonesEstrella()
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

function habilitarBotonesEstrella()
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

function insertarSinOverFlowEstrella(altura,nodo,posicion,elemento,vueltaInsercion)
{
	var idInsercion=""+altura+nodo+posicion;
	var divInsercion=document.getElementById(idInsercion);
	if(divInsercion.hasChildNodes())
	{
		ordenarNodoEstrella(altura,nodo,elemento);
	}else
	{
		divInsercion.appendChild(document.createTextNode(elemento));
	}
	habilitarBotonesEstrella();
	if(vueltaInsercion=="vueltaRecursion")
	{
		ejecutarProximaAnimacionEstrella();
	}else
	{
		var idNodo="N"+altura+nodo;
		var nodoMensaje=document.getElementById(idNodo);
		var numeroNodoAMostrar=parseFloat(nodoMensaje.style.zIndex);
		var mensaje="- Inserci\u00f3n  elemento "+elemento+" en el nodo "+numeroNodoAMostrar;
		mostrarMensajeOperacionEstrella(mensaje);
	}
}

function ordenarNodoEstrella(altura,pos,elemento)
{
	for(var x=0;x<=maxElementos-1;x++)
	{
		var idPosicion=""+altura+pos+x;
		var posicion=document.getElementById(idPosicion);
		if(posicion.hasChildNodes())
		{
			if(parseInt(elemento) < parseInt(posicion.firstChild.nodeValue))
			{
				var elementoAuxiliar=posicion.firstChild.nodeValue;
				posicion.removeChild(posicion.firstChild);
				posicion.appendChild(document.createTextNode(elemento));
				elemento=elementoAuxiliar;
			}
		}else
		{
			if(elemento!=undefined)
			{
				posicion.appendChild(document.createTextNode(elemento));
				elemento=undefined;
			}
		}
	}
}

function insertarConOverflowEstrella(altura,nodo,posicion,elemento)
{
	deshabilitarBotonesEstrella();
	var idNodoAInsertar="E"+altura+nodo;
	var nodoAInsertar=document.getElementById(idNodoAInsertar);
	var ultimoPuntero=nodoAInsertar.lastChild;
	var numeroMasGrande=null;
	var divActual=ultimoPuntero ? ultimoPuntero.previousSibling : null;
	while(divActual)
	{
		if(divActual.className === "elemento" && divActual.hasChildNodes() && divActual.firstChild)
		{
			numeroMasGrande=parseInt(divActual.firstChild.nodeValue);
			break;
		}
		divActual=divActual.previousSibling;
	}
	if(numeroMasGrande === null)
	{
		numeroMasGrande=elemento;
	}
	if(elemento < numeroMasGrande)
	{
		elementoNuevoDiv=numeroMasGrande;
	}else
	{
		elementoNuevoDiv=elemento;
	}
	ordenarNodoEstrella(altura,nodo,elemento);
	var nuevoDiv=document.createElement('div');
	nuevoDiv.className="elemento";
	nuevoDiv.id='desborde';
	nuevoDiv.style.width=anchoElemento;
	nuevoDiv.style.height=25;
	nuevoDiv.style.backgroundColor=color_nodo;
	nuevoDiv.style.color=color_texto_nodo;
	nuevoDiv.style.border=borde_elemento;
	nuevoDiv.style.position='relative';
	nuevoDiv.style.cssFloat='left';
	nuevoDiv.appendChild(document.createTextNode(elementoNuevoDiv));
	nodoAInsertar.appendChild(nuevoDiv);
	efectoTitilacionEstrella(idNodoAInsertar);
}

function insertarConOverflowRedistibuirDerecha(altura,nodo,posicion,elemento)
{
	var idNodoAInsertar="E"+altura+nodo;
	var nodoAInsertar=document.getElementById(idNodoAInsertar);
	var ultimoPuntero=nodoAInsertar.lastChild;
	var numeroMasGrande=null;
	var divActual=ultimoPuntero ? ultimoPuntero.previousSibling : null;
	while(divActual)
	{
		if(divActual.className === "elemento" && divActual.hasChildNodes() && divActual.firstChild)
		{
			numeroMasGrande=parseInt(divActual.firstChild.nodeValue);
			break;
		}
		divActual=divActual.previousSibling;
	}
	if(numeroMasGrande === null)
	{
		numeroMasGrande=elemento;
	}
	if(elemento < numeroMasGrande)
	{
		elementoNuevoDiv=numeroMasGrande;
	}else
	{
		elementoNuevoDiv=elemento;
	}
	ordenarNodoEstrella(altura,nodo,elemento);
	var nuevoDiv=document.createElement('div');
	nuevoDiv.className="elemento";
	nuevoDiv.id='desborde';
	nuevoDiv.style.width=anchoElemento;
	nuevoDiv.style.height=25;
	nuevoDiv.style.backgroundColor=color_nodo;
	nuevoDiv.style.color=color_texto_nodo;
	nuevoDiv.style.border=borde_elemento;
	nuevoDiv.style.position='relative';
	nuevoDiv.style.cssFloat='left';
	nuevoDiv.appendChild(document.createTextNode(elementoNuevoDiv));
	nodoAInsertar.appendChild(nuevoDiv);
	var nodoHermanoDerecho=nodoAInsertar.parentNode.nextSibling.firstChild;
	var idNodoHermanoDerecho=nodoHermanoDerecho.id;
	$("#"+idNodoAInsertar+"").effect("pulsate",{times:5},700);
	$("#"+idNodoHermanoDerecho+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacionEstrella);
}

function pasarElementoANodoDerecho(altura,nodo,posicion,elementoIntermedioPadre)
{
	var idNodoAInsertar="E"+altura+nodo;
	var nodoAInsertar=document.getElementById(idNodoAInsertar);
	var contenedorNodoAInsertar=nodoAInsertar.parentNode;
	var ultimoElemento=nodoAInsertar.lastChild;
	var numeroMasGrande=ultimoElemento.lastChild.nodeValue;
	var contenedorNodoDerecho=contenedorNodoAInsertar.nextSibling;
	var idNodoDerecho=contenedorNodoDerecho.id;
	var alturaDivNodoDerecho=idNodoDerecho[1];
	var nodoDivNodoDerecho=idNodoDerecho.substr(2,idNodoDerecho.length-2);
	var nodoDerecho=contenedorNodoDerecho.firstChild;
	var nodoPadre=contenedorNodoAInsertar.parentNode;
	var contenedorElementosPadre=nodoPadre.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	nodoAInsertar.removeChild(nodoAInsertar.lastChild);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	ordenarNodoEstrella(alturaDivElementoPadre,nodoDivElementoPadre,numeroMasGrande);
	ordenarNodoEstrella(alturaDivNodoDerecho,nodoDivNodoDerecho,elementoIntermedioPadre);
	if(contenedorNodoAInsertar.childNodes.length > 1)
	{
		borrarEnlacesEstrella();
		var ramaRota=contenedorNodoAInsertar.lastChild;
		contenedorNodoAInsertar.removeChild(ramaRota);
		centrarHijosEnFuncionAPadreEstrella(contenedorNodoAInsertar.id);
		var primerHijo=contenedorNodoDerecho.firstChild.nextSibling;
		contenedorNodoDerecho.insertBefore(ramaRota,primerHijo);
		centrarHijosEnFuncionAPadreEstrella(contenedorNodoDerecho.id);
		centrarArbolEstrella(nodoPadre);
	}
	moverArbolParaScrollEstrella();
	var mensaje="- Redistribuci\u00f3n a derecha.";
	mostrarMensajeOperacionEstrella(mensaje);
	setTimeout("habilitarBotonesEstrella()",2000);
}

function deDosAtresConHermanoDerecho(altura,nodo,posicion,elementoIntermedioPadre)
{
	borrarEnlacesEstrella();
	var idNodoOver="E"+altura+nodo;
	var nodoOver=document.getElementById(idNodoOver);
	var contenedorNodoOver=nodoOver.parentNode;
	var contenedorNodoPadre=contenedorNodoOver.parentNode;
	var nodoPadre=contenedorNodoPadre.firstChild;
	var contenedorHermanoDerecho=contenedorNodoOver.nextSibling;
	var idContenedorHermanoDerecho=contenedorHermanoDerecho.id;
	var nodoDerecho=contenedorHermanoDerecho.firstChild;
	var numeroNodoDesbordado=idNodoOver;
	numeroNodoDesbordado=parseInt(numeroNodoDesbordado.substr(2,numeroNodoDesbordado.length-2));
	incrementarIdDivsHermanosEstrella(numeroNodoDesbordado,altura);
	var divEnglobaDesbordadoNuevo=document.createElement('div');
	divEnglobaDesbordadoNuevo.id= idContenedorHermanoDerecho;
	if(vectorNumeracionEstrella.length == 0)
	{
			divEnglobaDesbordadoNuevo.style.zIndex=contadorNumeroNodo;
			contadorNumeroNodo++;
	}else
	{
			var rotulo=vectorNumeracionEstrella.shift();
			divEnglobaDesbordadoNuevo.style.zIndex=rotulo;
	}
	var numeroNodoAuxiliar=contenedorHermanoDerecho.style.zIndex;
	contenedorHermanoDerecho.style.zIndex=divEnglobaDesbordadoNuevo.style.zIndex;
	divEnglobaDesbordadoNuevo.style.zIndex=numeroNodoAuxiliar;
	divEnglobaDesbordadoNuevo.style.position='absolute';
	divEnglobaDesbordadoNuevo.style.height=30;
	divEnglobaDesbordadoNuevo.style.width=anchoTotalNodo+170;
	var divElementos=document.createElement('div');
	idDivEngloba=divEnglobaDesbordadoNuevo.id;
	divElementos.id="E"+idContenedorHermanoDerecho[1]+idContenedorHermanoDerecho.substr(2,idContenedorHermanoDerecho.length-2);
	for(var x=0;x<=maxElementos-1;x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P'+idContenedorHermanoDerecho[1]+idContenedorHermanoDerecho.substr(2,idContenedorHermanoDerecho.length-2)+x;
		divPuntero.style.width=10;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.position='relative';
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id=''+idContenedorHermanoDerecho[1]+idContenedorHermanoDerecho.substr(2,idContenedorHermanoDerecho.length-2)+x;
		elementoNuevo.style.width=30;
		elementoNuevo.style.height=25;
		elementoNuevo.style.backgroundColor=color_nodo;
		elementoNuevo.style.color=color_texto_nodo;
		elementoNuevo.style.border=borde_elemento;
		elementoNuevo.style.position='relative';
		elementoNuevo.style.cssFloat='left';
		divElementos.appendChild(elementoNuevo);	
	}
	divPuntero=document.createElement('div');
	divPuntero.id='P'+idContenedorHermanoDerecho[1]+idContenedorHermanoDerecho.substr(2,idContenedorHermanoDerecho.length-2)+x;
	divPuntero.style.width=10;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	divEnglobaDesbordadoNuevo.appendChild(divElementos);
	contenedorNodoPadre.insertBefore(divEnglobaDesbordadoNuevo,contenedorHermanoDerecho);
	var nuevoTop=parseFloat(contenedorNodoOver.style.top);
	var nuevoLeft=parseFloat(contenedorNodoOver.style.left)+30;
	divEnglobaDesbordadoNuevo.style.top=nuevoTop;
	divEnglobaDesbordadoNuevo.style.left=nuevoLeft;	
	 var contenedorNodoNuevo=contenedorNodoOver.nextSibling;
	 if(contenedorNodoOver.childNodes.length > 2)
	 {
			var nodoAuxiliar=contenedorNodoOver.firstChild.nextSibling;
			for(var i=1;i<=(dosTercios+1);i++)
			{
				nodoAuxiliar=nodoAuxiliar.nextSibling;
			}
			var cantidadHijosNodoOver=contenedorNodoOver.childNodes.length-1;
			var cantidadMovimientos=0;
			for(var j=(dosTercios+2);j<=cantidadHijosNodoOver;j++)
			{
				var nodoSiguiente=nodoAuxiliar.nextSibling;
				contenedorNodoOver.removeChild(nodoAuxiliar);
				contenedorNodoNuevo.appendChild(nodoAuxiliar);
				nodoAuxiliar=nodoSiguiente;
				cantidadMovimientos++;
			}
			nodoAuxiliar=contenedorHermanoDerecho.firstChild.nextSibling;
			var limite=((dosTercios+1)-cantidadMovimientos);
			for(var h=1;h<=limite;h++)
			{
				var nodoSiguiente=nodoAuxiliar.nextSibling;
				contenedorHermanoDerecho.removeChild(nodoAuxiliar);
				contenedorNodoNuevo.appendChild(nodoAuxiliar);
				nodoAuxiliar=nodoSiguiente;
			}
			centrarHijosEnFuncionAPadreEstrella(contenedorNodoOver.id);
			centrarHijosEnFuncionAPadreEstrella(contenedorNodoNuevo.id);
			centrarHijosEnFuncionAPadreEstrella(contenedorHermanoDerecho.id);
	}
	centrarArbolEstrella(contenedorNodoPadre);
	moverArbolParaScrollEstrellaSinEnlaces();
	var divEnglobaNuevo=document.createElement('div');
	divEnglobaNuevo.id="nodoTotal";
	divEnglobaNuevo.style.position='absolute';
	divEnglobaNuevo.style.height=30;
	divEnglobaNuevo.style.width=(anchoTotalNodo*2)+170;
	var divElementos=document.createElement('div');
	divElementos.id="ENodoTotal";	
	for(var x=0;x <=((maxElementos*2)+1);x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P'+x
		divPuntero.style.width=10;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.position='relative';
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id=x;
		elementoNuevo.style.width=30;
		elementoNuevo.style.height=25;
		elementoNuevo.style.backgroundColor=color_nodo;
		elementoNuevo.style.color=color_texto_nodo;
		elementoNuevo.style.border=borde_elemento;
		elementoNuevo.style.position='relative';
		elementoNuevo.style.cssFloat='left';
		divElementos.appendChild(elementoNuevo);	
	}
	divPuntero=document.createElement('div');
	divPuntero.id='P'+x;
	divPuntero.style.width=10;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	var divExplicacion=document.createElement('div');
	divExplicacion.style.backgroundColor=color_explicacion_nuevo_nodo;
	divExplicacion.style.border=borde_explicacion_nuevo_nodo;
	divExplicacion.style.width=60;
	divExplicacion.appendChild(document.createTextNode("fusion"));
	divExplicacion.id="explicacion";
	divElementos.appendChild(divExplicacion);
	divEnglobaNuevo.appendChild(divElementos);
	contenedorNodoOver.appendChild(divEnglobaNuevo);
	var nuevoTop=35;
	var nuevoLeft=anchoTotalNodo;
	$('#nodoTotal').animate({top:nuevoTop, left:nuevoLeft},1250); 
	var elementoOver=nodoOver.firstChild;
	var elementoTotal=divElementos.firstChild.nextSibling;
	for(var x=0;x<=nodoOver.childNodes.length-1;x++)
	{
		var idNodoElemento=elementoOver.id;
		var primerPosElemento=idNodoElemento[0];
		if(primerPosElemento!="P")
		{
			elementoTotal.appendChild(document.createTextNode(elementoOver.lastChild.nodeValue));
			elementoTotal=elementoTotal.nextSibling.nextSibling;
		}
		elementoOver=elementoOver.nextSibling;
	}
	elementoTotal.appendChild(document.createTextNode(elementoIntermedioPadre));
	elementoTotal=elementoTotal.nextSibling.nextSibling;
	elementoOver=nodoDerecho.firstChild;
	for(var x=0;x<=nodoDerecho.childNodes.length-1;x++)
	{
		var idNodoElemento=elementoOver.id;
		var primerPosElemento=idNodoElemento[0];
		if(primerPosElemento!="P")
		{
			elementoTotal.appendChild(document.createTextNode(elementoOver.lastChild.nodeValue));
			elementoTotal=elementoTotal.nextSibling.nextSibling;
		}
		elementoOver=elementoOver.nextSibling;
	}
	var nodoAuxiliar=divElementos.firstChild.nextSibling;
	for(var h=0;h<=divElementos.childNodes.length-1;h++)
	{
		if(h == dosTercios)
		 {
			var idNodoAuxiliar=nodoAuxiliar.id;
			$("#"+idNodoAuxiliar+"").effect("pulsate",{times:5},700);
		 }
		 if(h == dosTercios+dosTercios+1)
		 {
			var idNodoAuxiliar=nodoAuxiliar.id;
			$("#"+idNodoAuxiliar+"").effect("pulsate",{times:5},700);
		 }
		if(nodoAuxiliar.nextSibling!=undefined)
		{
			nodoAuxiliar=nodoAuxiliar.nextSibling.nextSibling;
		}
	}
	nodoOver.removeChild(nodoOver.lastChild);
	var nodoElemento=nodoOver.firstChild;
	for(var x=0;x<=nodoOver.childNodes.length-1;x++)
	{
		var idNodoElemento=nodoElemento.id;
		var primerPos=idNodoElemento[0];
		if(primerPos!="P")
		{
			nodoElemento.removeChild(nodoElemento.lastChild);
		}
		nodoElemento=nodoElemento.nextSibling;
	}
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(nodoPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	var nodoElemento=nodoDerecho.firstChild;
	for(var x=0;x<=nodoDerecho.childNodes.length-1;x++)
	{
		var idNodoElemento=nodoElemento.id;
		var primerPos=idNodoElemento[0];
		if(primerPos!="P")
		{
			nodoElemento.removeChild(nodoElemento.lastChild);
		}
		nodoElemento=nodoElemento.nextSibling;
	}
	var primerNodo=nodoOver;
	var auxPrimerNodo=primerNodo.firstChild.nextSibling;
	var segundoNodo=primerNodo.parentNode.nextSibling.firstChild;
	var auxSegundoNodo=segundoNodo.firstChild.nextSibling;
	var tercerNodo=segundoNodo.parentNode.nextSibling.firstChild;
	var auxTercerNodo=tercerNodo.firstChild.nextSibling;
	var auxDivElementos=divElementos.firstChild.nextSibling;
	for(var h=0;h<= ((maxElementos*3)-2);h++)
	{
		   if(h < dosTercios)
		   {
			   auxPrimerNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   auxPrimerNodo.style.backgroundColor=color_division_izquierda;
			   auxDivElementos.style.backgroundColor=color_division_izquierda;
			   auxPrimerNodo=auxPrimerNodo.nextSibling.nextSibling;
		   }else
		   {
			   if((h > dosTercios)&&(h < dosTercios+dosTercios+1))
		       {
				    auxSegundoNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   		auxSegundoNodo.style.backgroundColor=color_division_centro;
			   		auxDivElementos.style.backgroundColor=color_division_centro;
					auxSegundoNodo=auxSegundoNodo.nextSibling.nextSibling;
				}else
				{
					if(h > dosTercios+dosTercios+1)
					{
						if(auxDivElementos.id!="explicacion")
						{
							auxTercerNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   				auxTercerNodo.style.backgroundColor=color_division_derecha;
			   				auxDivElementos.style.backgroundColor=color_division_derecha;
							auxTercerNodo=auxTercerNodo.nextSibling.nextSibling;
						}
					}
				}
		   }
		  if(auxDivElementos.nextSibling!=undefined)
		  {
		  	auxDivElementos=auxDivElementos.nextSibling.nextSibling;
		  }
	 }
	 idContenedorNodoOver=contenedorNodoOver.id;
	 (function(idContOver) {
		 setTimeout(function() {
			 borrarNodoTotalADerecha(idContOver);
		 }, velocidad_transicion);
	 })(idContenedorNodoOver);
}

function borrarNodoTotalADerecha(idContenedorNodoOver)
{
	var contenedorOver=document.getElementById(idContenedorNodoOver);
	contenedorOver.removeChild(contenedorOver.lastChild);
	var nodoCentral=contenedorOver.nextSibling;
	var nodoDerecho=nodoCentral.nextSibling;
	var nodoElementosOver=contenedorOver.firstChild;
	var auxOver=contenedorOver.firstChild.firstChild;
	for(var x=0;x<=nodoElementosOver.childNodes.length;x++)
	{
		var idOver=auxOver.id;
		if(idOver[0]!="P")
		{
			auxOver.style.backgroundColor=color_nodo;
		}
		if(auxOver.nextSibling != undefined)
		{
			auxOver = auxOver.nextSibling;
		}
	}
	var nodoElementosCentro=nodoCentral.firstChild;
	var auxCentro=nodoCentral.firstChild.firstChild;
	for(var x=0;x<=nodoElementosCentro.childNodes.length;x++)
	{
		var idCentral=auxCentro.id;
		if(idCentral[0]!="P")
		{
			auxCentro.style.backgroundColor=color_nodo;
		}
		if(auxCentro.nextSibling!=undefined)
		{
			auxCentro=auxCentro.nextSibling;
		}
	}
	var nodoElementosDerecho=nodoDerecho.firstChild;
	var auxDerecha=nodoDerecho.firstChild.firstChild;
	for(var x=0;x<=nodoElementosDerecho.childNodes.length;x++)
	{
		var idDerecho=auxDerecha.id;
		if(idDerecho[0]!="P")
		{
			auxDerecha.style.backgroundColor=color_nodo;
		}
		if(auxDerecha.nextSibling!=undefined)
		{
			auxDerecha=auxDerecha.nextSibling;
		}
	}
	var mensaje="- Fusi\u00f3n con hermano derecho. Creaci\u00f3n de tres nodos dos tercios llenos. ";
	mostrarMensajeOperacionEstrella(mensaje);
	moverArbolParaScrollEstrella();
}

function insertarConOverflowRedistibuirIzquierda(altura,nodo,posicion,elemento)
{
	var idNodoAInsertar="E"+altura+nodo;
	var nodoAInsertar=document.getElementById(idNodoAInsertar);
	var ultimoPuntero=nodoAInsertar.lastChild;
	var numeroMasGrande=null;
	var divActual=ultimoPuntero ? ultimoPuntero.previousSibling : null;
	while(divActual)
	{
		if(divActual.className === "elemento" && divActual.hasChildNodes() && divActual.firstChild)
		{
			numeroMasGrande=parseInt(divActual.firstChild.nodeValue);
			break;
		}
		divActual=divActual.previousSibling;
	}
	if(numeroMasGrande === null)
	{
		numeroMasGrande=elemento;
	}
	if(elemento < numeroMasGrande)
	{
		elementoNuevoDiv=numeroMasGrande;
	}else
	{
		elementoNuevoDiv=elemento;
	}
	ordenarNodoEstrella(altura,nodo,elemento);
	var nuevoDiv=document.createElement('div');
	nuevoDiv.className="elemento";
	nuevoDiv.id='desborde';
	nuevoDiv.style.width=anchoElemento;
	nuevoDiv.style.height=25;
	nuevoDiv.style.backgroundColor=color_nodo;
	nuevoDiv.style.color=color_texto_nodo;
	nuevoDiv.style.border=borde_elemento;
	nuevoDiv.style.position='relative';
	nuevoDiv.style.cssFloat='left';
	nuevoDiv.appendChild(document.createTextNode(elementoNuevoDiv));
	nodoAInsertar.appendChild(nuevoDiv);
	var nodoHermanoIzquierdo=nodoAInsertar.parentNode.previousSibling.firstChild;
	var idNodoHermanoIzquierdo=nodoHermanoIzquierdo.id;
	$("#"+idNodoAInsertar+"").effect("pulsate",{times:5},700);
	$("#"+idNodoHermanoIzquierdo+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacionEstrella);
}

function pasarElementoANodoIzquierdo(altura,nodo,posicion,elementoIntermedioPadre)
{
	var idNodoAInsertar="E"+altura+nodo;
	var nodoAInsertar=document.getElementById(idNodoAInsertar);
	var contenedorNodoAInsertar=nodoAInsertar.parentNode;
	var primerElemento=nodoAInsertar.firstChild.nextSibling;
	var numeroMasChico=primerElemento.lastChild.nodeValue;
	var contenedorNodoIzquierdo=contenedorNodoAInsertar.previousSibling;
	var idNodoIzquierdo=contenedorNodoIzquierdo.id;
	var alturaDivNodoIzquierdo=idNodoIzquierdo[1];
	var nodoDivNodoIzquierdo=idNodoIzquierdo.substr(2,idNodoIzquierdo.length-2);
	var nodoIzquierdo=contenedorNodoIzquierdo.firstChild;
	var nodoPadre=contenedorNodoAInsertar.parentNode;
	var contenedorElementosPadre=nodoPadre.firstChild;
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(contenedorElementosPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	var elementoARotar=nodoAInsertar.firstChild.nextSibling;
	var idElementoARotar=elementoARotar.id;
	var alturaDivElementoRota=idElementoARotar[0];
	var nodoDivElementoRota=idElementoARotar.substr(1,idElementoARotar.length-2);
	var posicionDivElementoRota=idElementoARotar.substr(idElementoARotar.length-1);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoRota,nodoDivElementoRota,posicionDivElementoRota,true);
	var elementoUltimo=nodoAInsertar.lastChild.lastChild.nodeValue;
	nodoAInsertar.removeChild(nodoAInsertar.lastChild);
	nodoAInsertar.lastChild.previousSibling.appendChild(document.createTextNode(elementoUltimo));
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	ordenarNodoEstrella(alturaDivElementoPadre,nodoDivElementoPadre,numeroMasChico);
	ordenarNodoEstrella(alturaDivNodoIzquierdo,nodoDivNodoIzquierdo,elementoIntermedioPadre);
	if(contenedorNodoAInsertar.childNodes.length > 1)
	{
		borrarEnlacesEstrella();
		var ramaRota=contenedorNodoAInsertar.firstChild.nextSibling;
		contenedorNodoAInsertar.removeChild(ramaRota);
		centrarHijosEnFuncionAPadreEstrella(contenedorNodoAInsertar.id);
		contenedorNodoIzquierdo.appendChild(ramaRota);
		centrarHijosEnFuncionAPadreEstrella(contenedorNodoIzquierdo.id);
		centrarArbolEstrella(nodoPadre);
	}
	moverArbolParaScrollEstrella();
	var mensaje="- Redistribuci\u00f3n a izquierda.";
	mostrarMensajeOperacionEstrella(mensaje);
	setTimeout("habilitarBotonesEstrella()",2000);
}

function deDosAtresConHermanoIzquierdo(altura,nodo,posicion,elementoIntermedioPadre)
{
	borrarEnlacesEstrella();
	var idNodoOver="E"+altura+nodo;
	var nodoOver=document.getElementById(idNodoOver);
	var contenedorNodoOver=nodoOver.parentNode;
	var idContenedorNodoOver=contenedorNodoOver.id;
	var contenedorNodoPadre=contenedorNodoOver.parentNode;
	var nodoPadre=contenedorNodoPadre.firstChild;
	var contenedorHermanoIzquierdo=contenedorNodoOver.previousSibling;
	var idContenedorHermanoIzquierdo=contenedorHermanoIzquierdo.id;
	var nodoIzquierdo=contenedorHermanoIzquierdo.firstChild;
	var idNodoIzquierdo=nodoIzquierdo.id;
	var numeroNodoDesbordado=idNodoIzquierdo;
	numeroNodoDesbordado=parseInt(numeroNodoDesbordado.substr(2,numeroNodoDesbordado.length-2));
	incrementarIdDivsHermanosEstrella(numeroNodoDesbordado,altura);
	var divEnglobaDesbordadoNuevo=document.createElement('div');
	divEnglobaDesbordadoNuevo.id= idContenedorNodoOver;
	if(vectorNumeracionEstrella.length == 0)
	{
			divEnglobaDesbordadoNuevo.style.zIndex=contadorNumeroNodo;
			contadorNumeroNodo++;
	}else
	{
			var rotulo=vectorNumeracionEstrella.shift();
			divEnglobaDesbordadoNuevo.style.zIndex=rotulo;
	}
	var numeroNodoAuxiliar=contenedorNodoOver.style.zIndex;
	contenedorNodoOver.style.zIndex=divEnglobaDesbordadoNuevo.style.zIndex;
	divEnglobaDesbordadoNuevo.style.zIndex=numeroNodoAuxiliar;
	divEnglobaDesbordadoNuevo.style.position='absolute';
	divEnglobaDesbordadoNuevo.style.height=30;
	divEnglobaDesbordadoNuevo.style.width=anchoTotalNodo+170;
	var divElementos=document.createElement('div');
	idDivEngloba=divEnglobaDesbordadoNuevo.id;
	divElementos.id="E"+idContenedorNodoOver[1]+idContenedorNodoOver.substr(2,idContenedorNodoOver.length-2);
	for(var x=0;x<=maxElementos-1;x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P'+idContenedorNodoOver[1]+idContenedorNodoOver.substr(2,idContenedorNodoOver.length-2)+x;
		divPuntero.style.width=10;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.position='relative';
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id=''+idContenedorNodoOver[1]+idContenedorNodoOver.substr(2,idContenedorNodoOver.length-2)+x;
		elementoNuevo.style.width=30;
		elementoNuevo.style.height=25;
		elementoNuevo.style.backgroundColor=color_nodo;
		elementoNuevo.style.color=color_texto_nodo;
		elementoNuevo.style.border=borde_elemento;
		elementoNuevo.style.position='relative';
		elementoNuevo.style.cssFloat='left';
		divElementos.appendChild(elementoNuevo);	
	}
	divPuntero=document.createElement('div');
	divPuntero.id='P'+idContenedorNodoOver[1]+idContenedorNodoOver.substr(2,idContenedorNodoOver.length-2)+x;
	divPuntero.style.width=10;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	divEnglobaDesbordadoNuevo.appendChild(divElementos);
	contenedorNodoPadre.insertBefore(divEnglobaDesbordadoNuevo,contenedorNodoOver);
	var nuevoTop=parseFloat(contenedorNodoOver.style.top);
	var nuevoLeft=parseFloat(contenedorNodoOver.style.left)-30;
	divEnglobaDesbordadoNuevo.style.top=nuevoTop;
	divEnglobaDesbordadoNuevo.style.left=nuevoLeft;
	 var contenedorNodoNuevo=contenedorNodoOver.previousSibling;
	 if(contenedorNodoOver.childNodes.length > 2)
	 {
			var nodoAuxiliar=contenedorHermanoIzquierdo.firstChild.nextSibling;
			for(var i=1;i<=(dosTercios+1);i++)
			{
				nodoAuxiliar=nodoAuxiliar.nextSibling;
			}
			var cantidadHijosNodoIzquierdo=contenedorHermanoIzquierdo.childNodes.length-1;
			var cantidadMovimientos=0;
			for(var j=(dosTercios+2);j<=cantidadHijosNodoIzquierdo;j++)
			{
				var nodoSiguiente=nodoAuxiliar.nextSibling;
				contenedorHermanoIzquierdo.removeChild(nodoAuxiliar);
				contenedorNodoNuevo.appendChild(nodoAuxiliar);
				nodoAuxiliar=nodoSiguiente;
				cantidadMovimientos++;
			}
			nodoAuxiliar=contenedorNodoOver.firstChild.nextSibling;
			var limite=((dosTercios+1)-cantidadMovimientos);
			for(var h=1;h<=limite;h++)
			{
				var nodoSiguiente=nodoAuxiliar.nextSibling;
				contenedorNodoOver.removeChild(nodoAuxiliar);
				contenedorNodoNuevo.appendChild(nodoAuxiliar);
				nodoAuxiliar=nodoSiguiente;
			}
			centrarHijosEnFuncionAPadreEstrella(contenedorNodoOver.id);
			centrarHijosEnFuncionAPadreEstrella(contenedorNodoNuevo.id);
			centrarHijosEnFuncionAPadreEstrella(contenedorHermanoIzquierdo.id);
	}
	centrarArbolEstrella(contenedorNodoPadre);
	moverArbolParaScrollEstrellaSinEnlaces();
	var divEnglobaNuevo=document.createElement('div');
	divEnglobaNuevo.id="nodoTotal";
	divEnglobaNuevo.style.position='absolute';
	divEnglobaNuevo.style.height=30;
	divEnglobaNuevo.style.width=(anchoTotalNodo*2)+170;
	var divElementos=document.createElement('div');
	divElementos.id="ENodoTotal";	
	for(var x=0;x <=((maxElementos*2)+1);x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P'+x
		divPuntero.style.width=10;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.position='relative';
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id=x;
		elementoNuevo.style.width=30;
		elementoNuevo.style.height=25;
		elementoNuevo.style.backgroundColor=color_nodo;
		elementoNuevo.style.color=color_texto_nodo;
		elementoNuevo.style.border=borde_elemento;
		elementoNuevo.style.position='relative';
		elementoNuevo.style.cssFloat='left';
		divElementos.appendChild(elementoNuevo);	
	}
	divPuntero=document.createElement('div');
	divPuntero.id='P'+x;
	divPuntero.style.width=10;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	var divExplicacion=document.createElement('div');
	divExplicacion.style.backgroundColor=color_explicacion_nuevo_nodo;
	divExplicacion.style.border=borde_explicacion_nuevo_nodo;
	divExplicacion.style.width=60;
	divExplicacion.appendChild(document.createTextNode("fusion"));
	divExplicacion.id="explicacion";
	divElementos.appendChild(divExplicacion);
	divEnglobaNuevo.appendChild(divElementos);
	contenedorNodoOver.appendChild(divEnglobaNuevo);
	var nuevoTop=35;
	var nuevoLeft=((-2)*anchoTotalNodo);
	$('#nodoTotal').animate({top:nuevoTop, left:nuevoLeft},1250); 
	var elementoOver=nodoIzquierdo.firstChild;
	var elementoTotal=divElementos.firstChild.nextSibling;
	for(var x=0;x<=nodoIzquierdo.childNodes.length-1;x++)
	{
		var idNodoElemento=elementoOver.id;
		var primerPosElemento=idNodoElemento[0];
		if(primerPosElemento!="P")
		{
			elementoTotal.appendChild(document.createTextNode(elementoOver.lastChild.nodeValue));
			elementoTotal=elementoTotal.nextSibling.nextSibling;
		}
		elementoOver=elementoOver.nextSibling;
	}
	elementoTotal.appendChild(document.createTextNode(elementoIntermedioPadre));
	elementoTotal=elementoTotal.nextSibling.nextSibling;
	elementoOver=nodoOver.firstChild;
	for(var x=0;x<=nodoOver.childNodes.length-1;x++)
	{
		var idNodoElemento=elementoOver.id;
		var primerPosElemento=idNodoElemento[0];
		if(primerPosElemento!="P")
		{
			elementoTotal.appendChild(document.createTextNode(elementoOver.lastChild.nodeValue));
			elementoTotal=elementoTotal.nextSibling.nextSibling;
		}
		elementoOver=elementoOver.nextSibling;
	}
	var nodoAuxiliar=divElementos.firstChild.nextSibling;
	for(var h=0;h<=divElementos.childNodes.length-1;h++)
	{
		if(h == dosTercios)
		 {
			var idNodoAuxiliar=nodoAuxiliar.id;
			$("#"+idNodoAuxiliar+"").effect("pulsate",{times:5},700);
		 }
		 if(h == dosTercios+dosTercios+1)
		 {
			var idNodoAuxiliar=nodoAuxiliar.id;
			$("#"+idNodoAuxiliar+"").effect("pulsate",{times:5},700);
		 }
		if(nodoAuxiliar.nextSibling!=undefined)
		{
			nodoAuxiliar=nodoAuxiliar.nextSibling.nextSibling;
		}
	}
	nodoOver.removeChild(nodoOver.lastChild);
	var nodoElemento=nodoOver.firstChild;
	for(var x=0;x<=nodoOver.childNodes.length-1;x++)
	{
		var idNodoElemento=nodoElemento.id;
		var primerPos=idNodoElemento[0];
		if(primerPos!="P")
		{
			nodoElemento.removeChild(nodoElemento.lastChild);
		}
		if(nodoElemento.nextSibling!=undefined)
		{
			nodoElemento=nodoElemento.nextSibling;
		}
	}
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(nodoPadre,elementoIntermedioPadre);
	var alturaDivElementoPadre=idDivElementoPadre[0];
	var nodoDivElementoPadre=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivElementoPadre=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivElementoPadre,nodoDivElementoPadre,posicionDivElementoPadre,true);
	var nodoElemento=nodoIzquierdo.firstChild;
	for(var x=0;x<=nodoIzquierdo.childNodes.length-1;x++)
	{
		var idNodoElemento=nodoElemento.id;
		var primerPos=idNodoElemento[0];
		if(primerPos!="P")
		{
			nodoElemento.removeChild(nodoElemento.lastChild);
		}
		if(nodoElemento.nextSibling!=undefined)
		{
			nodoElemento=nodoElemento.nextSibling;
		}
	}
	var primerNodo=nodoIzquierdo;
	var auxPrimerNodo=primerNodo.firstChild.nextSibling;
	var segundoNodo=primerNodo.parentNode.nextSibling.firstChild;
	var auxSegundoNodo=segundoNodo.firstChild.nextSibling;
	var tercerNodo=segundoNodo.parentNode.nextSibling.firstChild;
	var auxTercerNodo=tercerNodo.firstChild.nextSibling;
	var auxDivElementos=divElementos.firstChild.nextSibling;
	for(var h=0;h<= ((maxElementos*3)-2);h++)
	{
		   if(h < dosTercios)
		   {
			   auxPrimerNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   auxPrimerNodo.style.backgroundColor=color_division_izquierda;
			   auxDivElementos.style.backgroundColor=color_division_izquierda;
			   auxPrimerNodo=auxPrimerNodo.nextSibling.nextSibling;
		   }else
		   {
			   if((h > dosTercios)&&(h < dosTercios+dosTercios+1))
		       {
				    auxSegundoNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   		auxSegundoNodo.style.backgroundColor=color_division_centro;
			   		auxDivElementos.style.backgroundColor=color_division_centro;
					auxSegundoNodo=auxSegundoNodo.nextSibling.nextSibling;
				}else
				{
					if(h > dosTercios+dosTercios+1)
					{
						if(auxDivElementos.id != "explicacion")
						{
							auxTercerNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   				auxTercerNodo.style.backgroundColor=color_division_derecha;
			   				auxDivElementos.style.backgroundColor=color_division_derecha;
							auxTercerNodo=auxTercerNodo.nextSibling.nextSibling;
						}
					}
				}
		   }
		  if(auxDivElementos.nextSibling!=undefined)
		  {
		  	auxDivElementos=auxDivElementos.nextSibling.nextSibling;
		  }
	 }
	 idContenedorNodoOverIzquierda=contenedorNodoOver.id;
	 (function(idContOverIzqa) {
		 setTimeout(function() {
			 borrarNodoTotalAIzquierda(idContOverIzqa);
		 }, velocidad_transicion);
	 })(idContenedorNodoOverIzquierda);
}

function borrarNodoTotalAIzquierda(idContenedorNodoOverIzquierda)
{
	var contenedorOver=document.getElementById(idContenedorNodoOverIzquierda);
	contenedorOver.removeChild(contenedorOver.lastChild);
	var nodoCentral=contenedorOver.previousSibling;
	var nodoDerecho=nodoCentral.previousSibling;
	var nodoElementosOver=contenedorOver.firstChild;
	var auxOver=contenedorOver.firstChild.firstChild;
	for(var x=0;x<=nodoElementosOver.childNodes.length;x++)
	{
		var idOver=auxOver.id;
		if(idOver[0]!="P")
		{
			auxOver.style.backgroundColor=color_nodo;
		}
		if(auxOver.nextSibling != undefined)
		{
			auxOver = auxOver.nextSibling;
		}
	}
	var nodoElementosCentro=nodoCentral.firstChild;
	var auxCentro=nodoCentral.firstChild.firstChild;
	for(var x=0;x<=nodoElementosCentro.childNodes.length;x++)
	{
		var idCentral=auxCentro.id;
		if(idCentral[0]!="P")
		{
			auxCentro.style.backgroundColor=color_nodo;
		}
		if(auxCentro.nextSibling!=undefined)
		{
			auxCentro=auxCentro.nextSibling;
		}
	}
	var nodoElementosDerecho=nodoDerecho.firstChild;
	var auxDerecha=nodoDerecho.firstChild.firstChild;
	for(var x=0;x<=nodoElementosDerecho.childNodes.length;x++)
	{
		var idDerecho=auxDerecha.id;
		if(idDerecho[0]!="P")
		{
			auxDerecha.style.backgroundColor=color_nodo;
		}
		if(auxDerecha.nextSibling!=undefined)
		{
			auxDerecha=auxDerecha.nextSibling;
		}
	}
	var mensaje="- Fusi\u00f3n con hermano izquierdo. Creaci\u00f3n de tres nodos dos tercios llenos. ";
	mostrarMensajeOperacionEstrella(mensaje);
	moverArbolParaScrollEstrella();
}

function insertarConOverflowPoliticaY(altura,nodo,posicion,elemento)
{
	var idNodoAInsertar="E"+altura+nodo;
	var nodoAInsertar=document.getElementById(idNodoAInsertar);
	var ultimoPuntero=nodoAInsertar.lastChild;
	var numeroMasGrande=null;
	var divActual=ultimoPuntero ? ultimoPuntero.previousSibling : null;
	while(divActual)
	{
		if(divActual.className === "elemento" && divActual.hasChildNodes() && divActual.firstChild)
		{
			numeroMasGrande=parseInt(divActual.firstChild.nodeValue);
			break;
		}
		divActual=divActual.previousSibling;
	}
	if(numeroMasGrande === null)
	{
		numeroMasGrande=elemento;
	}
	if(elemento < numeroMasGrande)
	{
		elementoNuevoDiv=numeroMasGrande;
	}else
	{
		elementoNuevoDiv=elemento;
	}
	ordenarNodoEstrella(altura,nodo,elemento);
	var nuevoDiv=document.createElement('div');
	nuevoDiv.className="elemento";
	nuevoDiv.id='desborde';
	nuevoDiv.style.width=anchoElemento;
	nuevoDiv.style.height=25;
	nuevoDiv.style.backgroundColor=color_nodo;
	nuevoDiv.style.color=color_texto_nodo;
	nuevoDiv.style.border=borde_elemento;
	nuevoDiv.style.position='relative';
	nuevoDiv.style.cssFloat='left';
	nuevoDiv.appendChild(document.createTextNode(elementoNuevoDiv));
	nodoAInsertar.appendChild(nuevoDiv);
	var nodoHermanoIzquierdo=nodoAInsertar.parentNode.previousSibling.firstChild;
	var idNodoHermanoIzquierdo=nodoHermanoIzquierdo.id;
	var nodoHermanoDerecho=nodoAInsertar.parentNode.nextSibling.firstChild;
	var idNodoHermanoDerecho=nodoHermanoDerecho.id;
	$("#"+idNodoAInsertar+"").effect("pulsate",{times:5},700);
	$("#"+idNodoHermanoDerecho+"").effect("pulsate",{times:5},700);
	$("#"+idNodoHermanoIzquierdo+"").effect("pulsate",{times:5},700,ejecutarProximaAnimacionEstrella);
}

function detresACuatro(altura,nodo,posicion,elementoIntermedioPadre)
{
	borrarEnlacesEstrella();
	var idNodoOver="E"+altura+nodo;
	var nodoOver=document.getElementById(idNodoOver);
	var contenedorNodoOver=nodoOver.parentNode;
	var idContenedorNodoOver=contenedorNodoOver.id;
	var contenedorNodoPadre=contenedorNodoOver.parentNode;
	var nodoPadre=contenedorNodoPadre.firstChild;
	var contenedorHermanoDerecho=contenedorNodoOver.nextSibling;
	var idContenedorHermanoDerecho=contenedorHermanoDerecho.id;
	var nodoDerecho=contenedorHermanoDerecho.firstChild;
	var contenedorHermanoIzquierdo=contenedorNodoOver.previousSibling;
	var nodoIzquierdo=contenedorHermanoIzquierdo.firstChild;
	var idNodoIzquierdo=nodoIzquierdo.id;
	var numeroNodoDesbordado=idNodoIzquierdo;
	numeroNodoDesbordado=parseInt(numeroNodoDesbordado.substr(2,numeroNodoDesbordado.length-2));
	incrementarIdDivsHermanosEstrella(numeroNodoDesbordado,altura);
	var divEnglobaDesbordadoNuevo=document.createElement('div');
	divEnglobaDesbordadoNuevo.id= idContenedorNodoOver;
	if(vectorNumeracionEstrella.length == 0)
	{
			divEnglobaDesbordadoNuevo.style.zIndex=contadorNumeroNodo;
			contadorNumeroNodo++;
	}else
	{
			var rotulo=vectorNumeracionEstrella.shift();
			divEnglobaDesbordadoNuevo.style.zIndex=rotulo;
	}
	var numeroAuxiliar=contenedorHermanoDerecho.style.zIndex;
	contenedorHermanoDerecho.style.zIndex=divEnglobaDesbordadoNuevo.style.zIndex;
	var numeroAuxiliarSiguiente=contenedorNodoOver.style.zIndex;
	contenedorNodoOver.style.zIndex=numeroAuxiliar;
	divEnglobaDesbordadoNuevo.style.zIndex=numeroAuxiliarSiguiente;
	divEnglobaDesbordadoNuevo.style.position='absolute';
	divEnglobaDesbordadoNuevo.style.height=30;
	divEnglobaDesbordadoNuevo.style.width=anchoTotalNodo+170;
	var divElementos=document.createElement('div');
	idDivEngloba=divEnglobaDesbordadoNuevo.id;
	divElementos.id="E"+idContenedorNodoOver[1]+idContenedorNodoOver.substr(2,idContenedorNodoOver.length-2);
	for(var x=0;x<=maxElementos-1;x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P'+idContenedorNodoOver[1]+idContenedorNodoOver.substr(2,idContenedorNodoOver.length-2)+x;
		divPuntero.style.width=10;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.position='relative';
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id=''+idContenedorNodoOver[1]+idContenedorNodoOver.substr(2,idContenedorNodoOver.length-2)+x;
		elementoNuevo.style.width=30;
		elementoNuevo.style.height=25;
		elementoNuevo.style.backgroundColor=color_nodo;
		elementoNuevo.style.color=color_texto_nodo;
		elementoNuevo.style.border=borde_elemento;
		elementoNuevo.style.position='relative';
		elementoNuevo.style.cssFloat='left';
		divElementos.appendChild(elementoNuevo);	
	}
	divPuntero=document.createElement('div');
	divPuntero.id='P'+idContenedorNodoOver[1]+idContenedorNodoOver.substr(2,idContenedorNodoOver.length-2)+x;
	divPuntero.style.width=10;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	divEnglobaDesbordadoNuevo.appendChild(divElementos);
	contenedorNodoPadre.insertBefore(divEnglobaDesbordadoNuevo,contenedorNodoOver);
	var nuevoTop=parseFloat(contenedorNodoOver.style.top);
	var nuevoLeft=parseFloat(contenedorNodoOver.style.left)+30;
	divEnglobaDesbordadoNuevo.style.top=nuevoTop;
	divEnglobaDesbordadoNuevo.style.left=nuevoLeft;
	 var contenedorNodoNuevo=contenedorNodoOver.previousSibling;
	 if(contenedorNodoOver.childNodes.length > 2)
	 {
			var nodoAuxiliar=contenedorHermanoIzquierdo.firstChild.nextSibling;
			for(var i=1;i<=(tresCuartos+1);i++)
			{
				nodoAuxiliar=nodoAuxiliar.nextSibling;
			}
			var cantidadHijosNodoIzquierdo=contenedorHermanoIzquierdo.childNodes.length-1;
			var cantidadMovimientos=0;
			for(var j=(tresCuartos+2);j<=cantidadHijosNodoIzquierdo;j++)
			{
				var nodoSiguiente=nodoAuxiliar.nextSibling;
				contenedorHermanoIzquierdo.removeChild(nodoAuxiliar);
				contenedorNodoNuevo.appendChild(nodoAuxiliar);
				nodoAuxiliar=nodoSiguiente;
				cantidadMovimientos++;
			}
			nodoAuxiliar=contenedorNodoOver.firstChild.nextSibling;
			var limite=((tresCuartos+1)-cantidadMovimientos);
			for(var h=1;h<=limite;h++)
			{
				var nodoSiguiente=nodoAuxiliar.nextSibling;
				contenedorNodoOver.removeChild(nodoAuxiliar);
				contenedorNodoNuevo.appendChild(nodoAuxiliar);
				nodoAuxiliar=nodoSiguiente;
			}
			centrarHijosEnFuncionAPadreEstrella(contenedorNodoOver.id);
			centrarHijosEnFuncionAPadreEstrella(contenedorNodoNuevo.id);
			centrarHijosEnFuncionAPadreEstrella(contenedorHermanoDerecho.id);
			centrarHijosEnFuncionAPadreEstrella(contenedorHermanoIzquierdo.id);
	}
	centrarArbolEstrella(contenedorNodoPadre);
	moverArbolParaScrollEstrellaSinEnlaces();
	var divEnglobaNuevo=document.createElement('div');
	divEnglobaNuevo.id="nodoTotal";
	divEnglobaNuevo.style.position='absolute';
	divEnglobaNuevo.style.height=30;
	divEnglobaNuevo.style.width=((ordenGlobal*3)*anchoElemento)+(((ordenGlobal*3)+1)*anchoPuntero)+100;
	var divElementos=document.createElement('div');
	divElementos.id="ENodoTotal";	
	for(var x=1;x <=(ordenGlobal*3);x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P'+x
		divPuntero.style.width=10;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.position='relative';
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id=x;
		elementoNuevo.style.width=30;
		elementoNuevo.style.height=25;
		elementoNuevo.style.backgroundColor=color_nodo;
		elementoNuevo.style.color=color_texto_nodo;
		elementoNuevo.style.border=borde_elemento;
		elementoNuevo.style.position='relative';
		elementoNuevo.style.cssFloat='left';
		divElementos.appendChild(elementoNuevo);	
	}
	divPuntero=document.createElement('div');
	divPuntero.id='P'+x;
	divPuntero.style.width=10;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	var divExplicacion=document.createElement('div');
	divExplicacion.style.backgroundColor=color_explicacion_nuevo_nodo;
	divExplicacion.style.border=borde_explicacion_nuevo_nodo;
	divExplicacion.style.width=60;
	divExplicacion.appendChild(document.createTextNode("fusion"));
	divExplicacion.id="explicacion";
	divElementos.appendChild(divExplicacion);
	divEnglobaNuevo.appendChild(divElementos);
	contenedorNodoOver.appendChild(divEnglobaNuevo);
	var nuevoTop=35;
	var nuevoLeft=((-2)*anchoTotalNodo);
	$('#nodoTotal').animate({top:nuevoTop, left:nuevoLeft},1250); 
	var elementoIzquierdo=nodoIzquierdo.firstChild;
	var elementoTotal=divElementos.firstChild.nextSibling;
	for(var x=0;x<=nodoIzquierdo.childNodes.length-1;x++)
	{
		var idNodoElemento=elementoIzquierdo.id;
		var primerPosElemento=idNodoElemento[0];
		if(primerPosElemento!="P")
		{
			elementoTotal.appendChild(document.createTextNode(elementoIzquierdo.lastChild.nodeValue));
			elementoTotal=elementoTotal.nextSibling.nextSibling;
		}
		elementoIzquierdo=elementoIzquierdo.nextSibling;
	}
	elementoTotal.appendChild(document.createTextNode(elementoIntermedioPadre));
	elementoTotal=elementoTotal.nextSibling.nextSibling;
	elementoOver=nodoOver.firstChild;
	for(var x=0;x<=nodoOver.childNodes.length-1;x++)
	{
		var idNodoElemento=elementoOver.id;
		var primerPosElemento=idNodoElemento[0];
		if(primerPosElemento!="P")
		{
			elementoTotal.appendChild(document.createTextNode(elementoOver.lastChild.nodeValue));
			elementoTotal=elementoTotal.nextSibling.nextSibling;
		}
		elementoOver=elementoOver.nextSibling;
	}
	var idDivElementoPadre=buscarDivElementoDivisorEstrella(nodoPadre,elementoIntermedioPadre);
	var divElementoPadre=document.getElementById(idDivElementoPadre);
	var divSegundoDivisor=divElementoPadre.nextSibling.nextSibling;
	var segundoElementoIntermedio=divSegundoDivisor.lastChild.nodeValue;
	elementoTotal.appendChild(document.createTextNode(segundoElementoIntermedio));
	elementoTotal=elementoTotal.nextSibling.nextSibling;
	var elementoDerecho=nodoDerecho.firstChild;
	for(var x=0;x<=nodoDerecho.childNodes.length-1;x++)
	{
		var idNodoElemento=elementoDerecho.id;
		var primerPosElemento=idNodoElemento[0];
		if(primerPosElemento!="P")
		{
			elementoTotal.appendChild(document.createTextNode(elementoDerecho.lastChild.nodeValue));
			elementoTotal=elementoTotal.nextSibling.nextSibling;
		}
		elementoDerecho=elementoDerecho.nextSibling;
	}
	var nodoAuxiliar=divElementos.firstChild.nextSibling;
	for(var h=0;h<=divElementos.childNodes.length-1;h++)
	{
		if(h == tresCuartos)
		 {
			var idNodoAuxiliar=nodoAuxiliar.id;
			$("#"+idNodoAuxiliar+"").effect("pulsate",{times:5},700);
		 }
		 if(h == tresCuartos+tresCuartos+1)
		 {
			var idNodoAuxiliar=nodoAuxiliar.id;
			$("#"+idNodoAuxiliar+"").effect("pulsate",{times:5},700);
		 }
		 if(h == tresCuartos+tresCuartos+tresCuartos+2)
		 {
			var idNodoAuxiliar=nodoAuxiliar.id;
			$("#"+idNodoAuxiliar+"").effect("pulsate",{times:5},700);
		 }
		if(nodoAuxiliar.nextSibling!=undefined)
		{
			nodoAuxiliar=nodoAuxiliar.nextSibling.nextSibling;
		}
	}
	var nodoElementoIzquierdo=nodoIzquierdo.firstChild;
	for(var x=0;x<=nodoIzquierdo.childNodes.length-1;x++)
	{
		var idNodoElemento=nodoElementoIzquierdo.id;
		var primerPos=idNodoElemento[0];
		if(primerPos!="P")
		{
			nodoElementoIzquierdo.removeChild(nodoElementoIzquierdo.lastChild);
		}
		nodoElementoIzquierdo=nodoElementoIzquierdo.nextSibling;
	}
	nodoOver.removeChild(nodoOver.lastChild);
	var nodoElemento=nodoOver.firstChild;
	for(var x=0;x<=nodoOver.childNodes.length-1;x++)
	{
		var idNodoElemento=nodoElemento.id;
		var primerPos=idNodoElemento[0];
		if(primerPos!="P")
		{
			nodoElemento.removeChild(nodoElemento.lastChild);
		}
		nodoElemento=nodoElemento.nextSibling;
	}
	var nodoElementoDerecho=nodoDerecho.firstChild;
	for(var x=0;x<=nodoDerecho.childNodes.length-1;x++)
	{
		var idNodoElemento=nodoElementoDerecho.id;
		var primerPos=idNodoElemento[0];
		if(primerPos!="P")
		{
			nodoElementoDerecho.removeChild(nodoElementoDerecho.lastChild);
		}
		nodoElementoDerecho=nodoElementoDerecho.nextSibling;
	}
	var alturaDivPrimerDivisor=idDivElementoPadre[0];
	var nodoDivPrimerDivisor=idDivElementoPadre.substr(1,idDivElementoPadre.length-2);
	var posicionDivPrimerDivisor=idDivElementoPadre.substr(idDivElementoPadre.length-1);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivPrimerDivisor,nodoDivPrimerDivisor,posicionDivPrimerDivisor,true);
	borrarElementoDeNodoHojaSinUnderEstrella(alturaDivPrimerDivisor,nodoDivPrimerDivisor,posicionDivPrimerDivisor,true);
	var primerNodo=nodoIzquierdo;
	var auxPrimerNodo=primerNodo.firstChild.nextSibling;
	var segundoNodo=primerNodo.parentNode.nextSibling.firstChild;
	var auxSegundoNodo=segundoNodo.firstChild.nextSibling;
	var tercerNodo=segundoNodo.parentNode.nextSibling.firstChild;
	var auxTercerNodo=tercerNodo.firstChild.nextSibling;
	var cuartoNodo=tercerNodo.parentNode.nextSibling.firstChild;
	var auxCuartoNodo=cuartoNodo.firstChild.nextSibling;
	var auxDivElementos=divElementos.firstChild.nextSibling;
	for(var h=0;h<= ((ordenGlobal*3)-1);h++)
	{
		   if(h < tresCuartos)
		   {
			   auxPrimerNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   auxPrimerNodo.style.backgroundColor=color_division_izquierda;
			   auxDivElementos.style.backgroundColor=color_division_izquierda;
			   auxPrimerNodo=auxPrimerNodo.nextSibling.nextSibling;
		   }else
		   {
			   if((h > tresCuartos)&&(h < tresCuartos+tresCuartos+1))
		       {
				    auxSegundoNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   		auxSegundoNodo.style.backgroundColor=color_division_centro;
			   		auxDivElementos.style.backgroundColor=color_division_centro;
					auxSegundoNodo=auxSegundoNodo.nextSibling.nextSibling;
				}else
				{
					if (( h > 2*tresCuartos+1)&&( h < 3*tresCuartos+2))
					{
						 auxTercerNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   			auxTercerNodo.style.backgroundColor=color_division_derecha;
			   			auxDivElementos.style.backgroundColor=color_division_derecha;
						auxTercerNodo=auxTercerNodo.nextSibling.nextSibling;
					}else
					{
						if(h > 3*tresCuartos+2)
						{
							auxCuartoNodo.appendChild(document.createTextNode(auxDivElementos.lastChild.nodeValue));
			   				auxCuartoNodo.style.backgroundColor=color_division_cuarto_nodo;
			   				auxDivElementos.style.backgroundColor=color_division_cuarto_nodo;
							auxCuartoNodo=auxCuartoNodo.nextSibling.nextSibling;
						}
					}
				}
		   }
		  if(auxDivElementos.nextSibling!=undefined)
		  {
		  	auxDivElementos=auxDivElementos.nextSibling.nextSibling;
		  }
	 }
	 idDivAEliminarHijo=contenedorNodoOver.id;
	 (function(idDivAElim) {
		 setTimeout(function() {
			 borrarNodoTotalTresACuatro(idDivAElim);
		 }, velocidad_transicion);
	 })(idDivAEliminarHijo);
}

function borrarNodoTotalTresACuatro(idDivAEliminarHijo)
{
	var contenedorOver=document.getElementById(idDivAEliminarHijo);
	contenedorOver.removeChild(contenedorOver.lastChild);
	var primerNodo=contenedorOver.previousSibling.previousSibling;
	var segundoNodo=primerNodo.nextSibling;
	var cuartoNodo=contenedorOver.nextSibling;
	var nodoElementosPrimer=primerNodo.firstChild;
	var auxPrimer=primerNodo.firstChild.firstChild;
	for(var x=0;x<=nodoElementosPrimer.childNodes.length;x++)
	{
		var idPrimer=auxPrimer.id;
		if(idPrimer[0]!="P")
		{
			auxPrimer.style.backgroundColor=color_nodo;
		}
		if(auxPrimer.nextSibling != undefined)
		{
			auxPrimer = auxPrimer.nextSibling;
		}
	}
	var nodoElementosSegundo=segundoNodo.firstChild;
	var auxSegundo=segundoNodo.firstChild.firstChild;
	for(var x=0;x<=nodoElementosSegundo.childNodes.length;x++)
	{
		var idSegundo=auxSegundo.id;
		if(idSegundo[0]!="P")
		{
			auxSegundo.style.backgroundColor=color_nodo;
		}
		if(auxSegundo.nextSibling!=undefined)
		{
			auxSegundo=auxSegundo.nextSibling;
		}
	}
	var nodoElementosTercero=contenedorOver.firstChild;
	var auxTercer=contenedorOver.firstChild.firstChild;
	for(var x=0;x<=nodoElementosTercero.childNodes.length;x++)
	{
		var idTercer=auxTercer.id;
		if(idTercer[0]!="P")
		{
			auxTercer.style.backgroundColor=color_nodo;
		}
		if(auxTercer.nextSibling!=undefined)
		{
			auxTercer=auxTercer.nextSibling;
		}
	}
	var nodoElementosCuarto=cuartoNodo.firstChild;
	var auxCuarto=cuartoNodo.firstChild.firstChild;
	for(var x=0;x<=nodoElementosCuarto.childNodes.length;x++)
	{
		var idCuarto=auxCuarto.id;
		if(idCuarto[0]!="P")
		{
			auxCuarto.style.backgroundColor=color_nodo;
		}
		if(auxCuarto.nextSibling!=undefined)
		{
			auxCuarto=auxCuarto.nextSibling;
		}
	}
	var mensaje="- Fusi\u00f3n con hermano izquierdo y derecho. Creaci\u00f3n de cuatro nodos tres cuartos llenos. ";
	mostrarMensajeOperacionEstrella(mensaje);
	moverArbolParaScrollEstrella();
}
