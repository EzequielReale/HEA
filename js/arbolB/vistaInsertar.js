function insertarSinOverFlow(altura,nodo,posicion,elemento)
{
	/*me quedo con el div donde hay que insertar el elementos*/
	var idInsercion=""+altura+nodo+posicion;
	var divInsercion=document.getElementById(idInsercion);
	if(divInsercion.hasChildNodes())
	{
		ordenarNodo(altura,nodo,elemento);
	}else
	{
		divInsercion.appendChild(document.createTextNode(elemento));
	}
	var idNodo="N"+altura+nodo;
	var nodoMensaje=document.getElementById(idNodo);
	var numeroNodoAMostrar=parseFloat(nodoMensaje.style.zIndex);
	var mensaje="- Inserci\u00f3n  elemento "+elemento+" en el nodo "+numeroNodoAMostrar;
	mostrarMensajeOperacion(mensaje);
}

/*FUNCION QUE ORDENA LOS ELEMENTOS DENTRO DE UN NODO (OBVIAMENTE ORDEN MENOR A MAYOR)*/
function ordenarNodo(altura,pos,elemento)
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

/*FUNCION QUE INSERTA EL ULTIMO ELEMENTO QUE PRODUCE OVERFLOW HACIENDO TITILAR TODO EL NODO QUE ENTRA EN OVERFLOW*/
function insertarConOverflow(altura,nodo,posicion,elemento)
{
	deshabilitarBotones();
	/*me quedo con el div que representa el nodo*/
	var idNodoAInsertar="E"+altura+nodo;
	var nodoAInsertar=document.getElementById(idNodoAInsertar);
	/*me quedo con el elemento mas grande del nodo*/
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
	/*creo el div que me hara desbordar el nodo*/
	if(elemento < numeroMasGrande)
	{
		elementoNuevoDiv=numeroMasGrande;
	}else
	{
		elementoNuevoDiv=elemento;
	}
	ordenarNodo(altura,nodo,elemento);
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
	/*function que marca el el grafico que el nodo esta desbordado*/
	efectoTitilacion(idNodoAInsertar);
}

/*FUNCION QUE MUESTRA EN EL GRAFICO CUANDO SE PARTE LA RAIZ DEL ARBOL POR EFECTO DE UN SOBREFLUJO*/
function partirRaiz(elementoAPromocionar)
{
	borrarEnlaces();
	//me quedo con el nodo raiz
	var nodoRaiz=document.getElementById('N00');
	//guardo el numero de la raiz para reutilizar
	vectorNumeracion.push(parseFloat(nodoRaiz.style.zIndex));
	vectorNumeracion.sort(function(a,b){return a-b;});
	/*si la raiz tiene hijos debo bajar su altura para darle lugar a los nuevos nodos que nacen por la division de la raiz*/
	if(nodoRaiz.childNodes.length > 1) //la raiz tiene hijos
	{
	    	//modifico los id de todos los nodos que se encuentran en el nivel 1 y los paso al nivel 2 del arbol
			var nodoAModificar=nodoRaiz.firstChild.nextSibling;
			for(var i=0;i<=nodoRaiz.childNodes.length-2;i++)
			{
				modificarAlturaHijosRaiz(nodoAModificar);
				nodoAModificar=nodoAModificar.nextSibling;
			}
			/*creo el nodo izquierdo*/
			var numeroNodo="N10";
			var nuevoTop=alturaEntreNodos;
			var posIzquierda=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
			var nuevoLeftIzquierdo=-posIzquierda;
			crearNuevoNodo(numeroNodo,nuevoTop,nuevoLeftIzquierdo,"izquierdo");
			/*creo el nodo derecho*/
			numeroNodo="N11";
			nuevoTop=alturaEntreNodos;
			nuevoLeftDerecho=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
			crearNuevoNodo(numeroNodo,nuevoTop,nuevoLeftDerecho,"derecho");
			/*distribuyo los hijos de la raiz entre los dos nuevos nodos creado*/
			distribuirHijos('N00','N10','N11',elementoAPromocionar);
			/*distribuyo los elementos del nodo desbordado a ambos nodos creados*/
			distribuirElementos("E00","E10","E11",elementoAPromocionar);
			centrarHijosEnFuncionAPadre("N10");
			centrarHijosEnFuncionAPadre("N11");
			setTimeout(function() { centrarHijosEnFuncionAPadre('N00'); }, 3500);
			(function(elemProm) {
				setTimeout(function() {
					finalizarDistribucion('E00','E10','E11',elemProm);
				}, velocidad_transicion);
			})(elementoAPromocionar);
	}else
	{
		/*creo el nodo izquierdo*/
		var numeroNodo="N10";
		var nuevoTop=alturaEntreNodos;
		var posIzquierda=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
		var nuevoLeft=-posIzquierda;
		crearNuevoNodo(numeroNodo,nuevoTop,nuevoLeft,"izquierdo");
		/*creo el nodo derecho*/
		numeroNodo="N11";
		nuevoTop=alturaEntreNodos;
		nuevoLeft=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
		/*distribuyo los elementos del nodo desbordado a ambos nodos creados*/
		crearNuevoNodo(numeroNodo,nuevoTop,nuevoLeft,"derecho");
		distribuirElementos("E00","E10","E11",elementoAPromocionar);
		centrarHijosEnFuncionAPadre("N00");
		(function(elemProm) {
			setTimeout(function() {
				finalizarDistribucion('E00','E10','E11',elemProm);
			}, velocidad_transicion);
		})(elementoAPromocionar);
	}
	if(vectorNumeracion.length == 0)
	{
		nodoRaiz.style.zIndex=contadorNumeroNodo;
		contadorNumeroNodo++;
	}else
	{
		var rotulo=vectorNumeracion.shift();
		nodoRaiz.style.zIndex=rotulo;
	}
	var mensaje="- Divisi\u00f3n de la ra\u00edz, aumento de altura";
	mostrarMensajeOperacion(mensaje);
}

/*FUNCION QUE RETORNA LA CANTIDAD DE NODOS HOJAS QUE CUELGAN DEL NODO QUE LLEGA COMO PARAMETRO*/
function calcularCantidadHijosRama(rama)
{
	var cantidadHijos=0;
	var id=rama.id;
	$("#"+id).find("div").each(function(i){
			var idActual=$(this).attr("id");
			var primerPosicion=idActual[0];
			if(primerPosicion=="N")
			{
				var divParcial=document.getElementById(idActual);
				if(divParcial.childNodes.length == 1)
				{
					cantidadHijos=cantidadHijos +1;
				}
			}
        });
	return cantidadHijos;
}

/*FUNCION QUE CREA UN NUEVO DIV QUE REPRESENTA UN NUEVO NODO EN EL ARBOL*/
function crearNuevoNodo(numeroNodo,nuevoTop,nuevoLeft,posicionNodo)
{
	/*me quedo con el div padre*/
	var divPadre=document.getElementById('N00');
	/*creo el div que me representa el nodo*/
	var divNuevoNodo=document.createElement('div');
	divNuevoNodo.id=numeroNodo;
	if(vectorNumeracion.length == 0)
	{
			divNuevoNodo.style.zIndex=contadorNumeroNodo;//utilizo el zindex solo para guardar el numero de nodo	
			contadorNumeroNodo++;
	}else
	{
			var rotulo=vectorNumeracion.shift();
			divNuevoNodo.style.zIndex=rotulo;
	}
	divNuevoNodo.style.position='absolute';
	divNuevoNodo.style.height=30;
	divNuevoNodo.style.width=anchoTotalNodo+170;;
	/*creo el div que me representa el conjunto de elmentos del nodo*/
	var divElementos=document.createElement('div');
	divElementos.id="E"+numeroNodo.substring(1);
	/*creo los divs que representan los punteros y los elementos*/
	for(var x=0;x<=maxElementos-1;x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P'+numeroNodo.substring(1)+x;
		divPuntero.style.width=anchoPuntero;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id=''+numeroNodo.substring(1)+x;
		elementoNuevo.style.width=anchoElemento;
		elementoNuevo.style.height=25;
		elementoNuevo.style.backgroundColor=color_nodo;
		elementoNuevo.style.color=color_texto_nodo;
		elementoNuevo.style.border=borde_elemento;
		elementoNuevo.style.cssFloat='left';
		divElementos.appendChild(elementoNuevo);	
	}
	/*creo el ultimo puntero*/
	divPuntero=document.createElement('div');
	divPuntero.id='P'+numeroNodo.substring(1)+x;
	divPuntero.style.width=anchoPuntero;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	/*creo un div que indica la explicacion de la creacion del nodo*/
	var divExplicacion=document.createElement('div');
	divExplicacion.style.backgroundColor=color_explicacion_nuevo_nodo;
	divExplicacion.style.border=borde_explicacion_nuevo_nodo;
	divExplicacion.style.width=120;
	divExplicacion.appendChild(document.createTextNode("Nuevo Nodo"));
	if(posicionNodo=="izquierdo")
	{
		divExplicacion.id="explicacionNuevoNodoIzquierdo";
	}else
	{
		divExplicacion.id="explicacionNuevoNodoDerecho";
	}
	divElementos.appendChild(divExplicacion);
	divNuevoNodo.appendChild(divElementos);
	divPadre.appendChild(divNuevoNodo);
	$('#'+numeroNodo).animate({top:nuevoTop, left:nuevoLeft},1250);
}

/*FUNCION QUE DISTRIBUYE LOS ELEMENTOS DE UN NODO A 2 NUEVOS NODOS CUYO ID LLEGA COMO PARAMETRO*/
function distribuirElementos(idNodoOverFlow,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
{
	/*me quedo con el nodo que desbordo*/
	var nodoOverFlow=document.getElementById(idNodoOverFlow);
	/*me quedo con el nodo izquierdo*/
	var nodoIzquierdo=document.getElementById(idNodoIzquierdo);
	var divParcialIzquierdo=nodoIzquierdo.firstChild.nextSibling;
	/*me quedo con el nodo derecho*/
	var nodoDerecho=document.getElementById(idNodoDerecho);
	var divParcialDerecho=nodoDerecho.firstChild.nextSibling;
	var divParcial=nodoOverFlow.firstChild;
	for(var x=0;x<=nodoOverFlow.childNodes.length-1;x++)
	{
		if(divParcial.hasChildNodes())
		{
			if(divParcial.firstChild.nodeValue < elementoAPromocionar)
			{
				divParcial.style.backgroundColor=color_division_izquierda;
				divParcialIzquierdo.style.backgroundColor=color_division_izquierda;
				divParcialIzquierdo.appendChild(document.createTextNode(divParcial.firstChild.nodeValue));
				divParcialIzquierdo=divParcialIzquierdo.nextSibling.nextSibling;
			}else
			{
				if(divParcial.firstChild.nodeValue > elementoAPromocionar)
				{
					divParcial.style.backgroundColor=color_division_derecha;
					divParcialDerecho.style.backgroundColor=color_division_derecha;
					divParcialDerecho.appendChild(document.createTextNode(divParcial.firstChild.nodeValue));
					divParcialDerecho=divParcialDerecho.nextSibling.nextSibling;
				}
			}
		}
		divParcial=divParcial.nextSibling;
	}
}

/*FUNCION QUE BORRA LAS EXPLICACIONES AGREGADAS EN EL EFECTO DE PARTIR RAIZ. SE FINALIZA EL PARTIR RAIZ AND SE DEJA EL ARBOL PREPARADO PARA LA PROXIMA OPERACION A REALIZAR*/
function finalizarDistribucion(idNodoOverFlow,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
{
	/*me quedo con el nodo que desbordo*/
	var nodoOverFlow=document.getElementById(idNodoOverFlow);
	/*me quedo con el nodo izquierdo*/
	var nodoIzquierdo=document.getElementById(idNodoIzquierdo);
	var divParcialIzquierdo=nodoIzquierdo.firstChild.nextSibling;
	/*me quedo con el nodo derecho*/
	var nodoDerecho=document.getElementById(idNodoDerecho);
	var divParcialDerecho=nodoDerecho.firstChild.nextSibling;
	var divParcial=nodoOverFlow.firstChild;
	for(var x=0;x<=nodoOverFlow.childNodes.length-1;x++)
	{
		if(divParcial.hasChildNodes())
		{
			if(divParcial.firstChild.nodeValue < elementoAPromocionar)
			{
				divParcial.style.backgroundColor=color_nodo;
				divParcialIzquierdo.style.backgroundColor=color_nodo;
				divParcial.removeChild(divParcial.firstChild);
				divParcialIzquierdo=divParcialIzquierdo.nextSibling.nextSibling;
			}else
			{
				if(divParcial.firstChild.nodeValue > elementoAPromocionar)
				{
					divParcial.style.backgroundColor=color_nodo;
					divParcialDerecho.style.backgroundColor=color_nodo;
					divParcial.removeChild(divParcial.firstChild);
					divParcialDerecho=divParcialDerecho.nextSibling.nextSibling;
				}else
				{
					divParcial.removeChild(divParcial.firstChild);
				}
			}
		}
		divParcial=divParcial.nextSibling;
	}
	/*reacomodo el elemento que pasa a ser separador*/
	nodoOverFlow.firstChild.nextSibling.appendChild(document.createTextNode(elementoAPromocionar));
	/*borro los elementos de explicacion*/
	var divElementoOverFlow=document.getElementById('desborde');
	nodoOverFlow.removeChild(divElementoOverFlow);
	var divNuevoNodoIzquierdo=document.getElementById('explicacionNuevoNodoIzquierdo');
	nodoIzquierdo.removeChild(divNuevoNodoIzquierdo);
	var divNuevoNodoDerecho=document.getElementById('explicacionNuevoNodoDerecho');
	nodoDerecho.removeChild(divNuevoNodoDerecho);
	var terminoMoverParaScroll=moverArbolParaScroll();
	var botonInsertar=document.getElementById("insertar");
}

/*FUNCION QUE MUESTRA CUANDO SE CREAN DOS NUEVOS NODOS POR UN DESBORDE*/
function partirNodo(altura,nodo,posicionAPromocionar,elementoAPromocionar,posicionPadre,vuelta)
{
	borrarEnlaces();
	/*me quedo con el nodo desbordado*/
	 idNodoDesbordado="E"+altura+nodo;
	/*modifico los id de los nodos que se encuentran a la altura del nodo desbordado por la creacion de los nuevos nodos*/
	divNodoDesbordado=document.getElementById(idNodoDesbordado);
	numeroNodoDesbordado=idNodoDesbordado;
	numeroNodoDesbordado=parseInt(numeroNodoDesbordado.substr(2,numeroNodoDesbordado.length-2));
	//incremento el id de todos los hermanos mayores al nodo derecho creado por la division
	incrementarIdDivsHermanos(numeroNodoDesbordado,altura);
	/*me quedo con el div que engloba al nodo desbordado*/
	 divEnglobaDesbordado=divNodoDesbordado.parentNode;
	 idDivEnglobaDesbordado=divEnglobaDesbordado.id;
	 divPadreNodoDesbordado=divNodoDesbordado.parentNode.parentNode;
	/*cambio todos los id del nodo que se parte en dos y todos sus hijos*/
	divEnglobaDesbordado.id=idDivEnglobaDesbordado+"Provisorio";
	divNodoDesbordado.id=idNodoDesbordado+"Provisorio";
	divProvisorio=divNodoDesbordado.firstChild;
	for(var x=0;x<=divNodoDesbordado.childNodes.length-1;x++)
	{
		divProvisorio.id=divProvisorio.id+"Provisorio";
		divProvisorio=divProvisorio.nextSibling;
	}
	/*me quedo con el div que engloba el nodo desbordado provisorio*/
	 divEnglobaDesbordadoProvisorio=document.getElementById(idNodoDesbordado+"Provisorio");
	/*creo los dos divs que me representan la division*/
	/*creo el nodo izquierdo*/
	 numeroNodo=idNodoDesbordado;
	 ancho=((maxElementos/2)*anchoElemento) + ((maxElementos/2)*anchoPuntero)+anchoPuntero;
	 nuevoLeftIzquierdo=-ancho;
	 nuevoTop=35;
	crearNuevoNodoDivision(numeroNodo,nuevoTop,nuevoLeftIzquierdo,"izquierdo",idNodoDesbordado+"Provisorio",idDivEnglobaDesbordado+"Provisorio",idDivEnglobaDesbordado);
	/*creo el nodo derecho*/
	 proximoNodo=nodo+1;
	idEnglobaDesbordadoDerecho="N"+altura+proximoNodo;
	 nuevoTopDerecho=35;
	 nuevoLeftDerecho=((maxElementos/2)*anchoElemento) + ((maxElementos/2)*anchoPuntero)+anchoElemento+2*anchoPuntero;
	crearNuevoNodoDivision(numeroNodo,nuevoTopDerecho,nuevoLeftDerecho,"derecho",idNodoDesbordado+"Provisorio",idDivEnglobaDesbordado+"Provisorio",idEnglobaDesbordadoDerecho);
	/*distribuyo los elementos del nodo que desbordo a los nuevos nodos creados por la division*/
	 idDivEnglobaDesbordadoParametro="E"+idEnglobaDesbordadoDerecho[1]+idEnglobaDesbordadoDerecho.substr(2,idEnglobaDesbordadoDerecho.length-2);
	distribuirElementos(idNodoDesbordado+"Provisorio",idNodoDesbordado,idDivEnglobaDesbordadoParametro,elementoAPromocionar);	
	/*distribuyo los hijos del nodo desbordado si tiene*/
	if(divEnglobaDesbordadoProvisorio.childNodes.length > 3)
	{
		if(altura==0)
		{
			distribuirHijos(idDivEnglobaDesbordado,idNodoDesbordado,idEnglobaDesbordadoDerecho,elementoAPromocionar);
		}else
		{
			distribuirHijos(idDivEnglobaDesbordado+"Provisorio",idDivEnglobaDesbordado,idEnglobaDesbordadoDerecho,elementoAPromocionar);
		}
	}
	/*marco el nodo que promociona*/
	 idNodoPromocion=""+altura+nodo+posicionAPromocionar+"Provisorio";
	 $("#"+idNodoPromocion+"").effect("pulsate",{times:5},700);
	/*promociono el elemento*/
	 alturaNodoPadre=parseInt(altura)-1;
	 divPadreNodo=divEnglobaDesbordado.parentNode.firstChild;
	if(divPadreNodo.lastChild.previousSibling.firstChild == undefined)//significa que el nodo a donde promociona no desborda
	{
		idDivPadreNodo=divPadreNodo.id;
		pos=idDivPadreNodo.substr(2,idDivPadreNodo.length-2);
		(function(altPadre, p, elemProm) {
			setTimeout(function() {
				ordenarNodo(altPadre, p, elemProm);
			}, 5000);
		})(alturaNodoPadre, pos, elementoAPromocionar);
	}
	/*finalizo la division y promocion*/
	 idPadreNodoDesbordado=divPadreNodoDesbordado.id;	
	 numeroNodo=nodo;
	 alturaNodo=altura;
	(function(idDivEngloba, idDivNuevoIzq, idDivNuevoDer, idDivPad, numNod, altNod) {
		setTimeout(function() {
			finalizarPartirNodo(idDivEngloba + 'Provisorio', idDivNuevoIzq, idDivNuevoDer, idDivPad, numNod, altNod);
		}, velocidad_transicion);
	})(idDivEnglobaDesbordado, idDivEnglobaDesbordado, idEnglobaDesbordadoDerecho, idPadreNodoDesbordado, numeroNodo, alturaNodo);
	var idNodoMensaje="N"+altura+nodo+"Provisorio";
	var nodoMensaje=document.getElementById(idNodoMensaje);
	var numeroNodoMensaje=nodoMensaje.style.zIndex;
	var mensaje="- Desborde del nodo "+numeroNodoMensaje+". Divisi\u00f3n y promoci\u00f3n del elemento "+elementoAPromocionar;
	sharedMostrarMensajeSinAvanzar(mensaje);
}

/**FUNCION QUE CREA UN NUEVO NODO POR EL EFECTO DE DESBORDE*/
function crearNuevoNodoDivision(numeroNodo,nuevoTop,nuevoLeft,posicionNodo,idNodoPosterior,idDivEnglobaProvisorio,idDivEngloba)
{
	/*me quedo con el nodo que engloba al nodo desbordado*/
	var divEnglobaDesbordadoProvisorio=document.getElementById(idDivEnglobaProvisorio);
	/*me quedo con el div padre*/
	var divPadre=divEnglobaDesbordadoProvisorio.parentNode;
	/*creo el div que me engloba al nodo*/
	var divEnglobaDesbordadoNuevo=document.createElement('div');
	divEnglobaDesbordadoNuevo.id=idDivEngloba;
	if(posicionNodo=="izquierdo")
	{
		divEnglobaDesbordadoNuevo.style.zIndex=divEnglobaDesbordadoProvisorio.style.zIndex;
	}else
	{
		if(vectorNumeracion.length==0)
		{
			divEnglobaDesbordadoNuevo.style.zIndex=contadorNumeroNodo;
			contadorNumeroNodo++;
		}else
		{
			var rotulo=vectorNumeracion.shift();
			divEnglobaDesbordadoNuevo.style.zIndex=rotulo;
		}
	}
	divEnglobaDesbordadoNuevo.style.position='absolute';
	divEnglobaDesbordadoNuevo.style.height=30;
	divEnglobaDesbordadoNuevo.style.width=anchoTotalNodo+170;
	/*creo el div que me representa el conjunto de elmentos del nodo*/
	var divElementos=document.createElement('div');
	divElementos.id="E"+idDivEngloba[1]+idDivEngloba.substr(2,idDivEngloba.length-2);	
	/*creo los divs que representan los punteros y los elementos*/
	for(var x=0;x<=maxElementos-1;x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P'+idDivEngloba[1]+idDivEngloba.substr(2,idDivEngloba.length-2)+x;
		divPuntero.style.width=10;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.position='relative';
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id=''+idDivEngloba[1]+idDivEngloba.substr(2,idDivEngloba.length-2)+x;
		elementoNuevo.style.width=30;
		elementoNuevo.style.height=25;
		elementoNuevo.style.backgroundColor=color_nodo;
		elementoNuevo.style.color=color_texto_nodo;
		elementoNuevo.style.border=borde_elemento;
		elementoNuevo.style.position='relative';
		elementoNuevo.style.cssFloat='left';
		divElementos.appendChild(elementoNuevo);	
	}
	/*creo el ultimo puntero*/
	divPuntero=document.createElement('div');
	divPuntero.id='P'+idDivEngloba[1]+idDivEngloba.substr(2,idDivEngloba.length-2)+x;
	divPuntero.style.width=10;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	/*creo un div que indica el la explicacion de la creacion del nodo*/
	var divExplicacion=document.createElement('div');
	divExplicacion.style.backgroundColor=color_explicacion_nuevo_nodo;
	divExplicacion.style.border=borde_explicacion_nuevo_nodo;
	divExplicacion.style.width=120;
	divExplicacion.appendChild(document.createTextNode("Nuevo Nodo"));
	if(posicionNodo=="izquierdo")
	{
		divExplicacion.id="explicacionNuevoNodoIzquierdo";
	}else
	{
		divExplicacion.id="explicacionNuevoNodoDerecho";
	}
	divElementos.appendChild(divExplicacion);
	divEnglobaDesbordadoNuevo.appendChild(divElementos);
	divEnglobaDesbordadoProvisorio.appendChild(divEnglobaDesbordadoNuevo);
	$('#'+idDivEngloba).animate({top:nuevoTop, left:nuevoLeft},1250);
}

/*FUNCION QUE ACOMODA LAS RAMAS ES PROBABLE QUE SE BORRE*/
function acomodarRamas()
{
	var raiz=document.getElementById("N00");
	if(raiz.firstChild.nextSibling.childNodes.length > 1)
	{
		if(raiz.childNodes.length == 3)//la raiz tiene solo dos hijos
		{
			//calculo los limites derechos e izquierdos que deben respetar las ramas izquierda y derecha
			var limiteIzquierdo=parseFloat(raiz.style.left) - distanciaEntreRamas;
			var limiteDerecho=parseFloat(raiz.style.left) + anchoTotalNodo + distanciaEntreRamas
			var anchoRamaIzquierda=calcularAnchoADerechoRama(raiz.firstChild.nextSibling);
			var anchoRamaDerecha=calcularAnchoAIzquierdoRama(raiz.lastChild);
			//calculo el movimiento de la rama izquierda
			if(anchoRamaIzquierda > limiteIzquierdo)
			{
				var movimientoIzquierdo=anchoRamaIzquierda-limiteIzquierdo;
				//acomodo la rama izquierda
				var idRamaIzquierda=raiz.firstChild.nextSibling.id;
				$('#'+idRamaIzquierda).animate({left:"-="+movimientoIzquierdo+"px"},1000);
				//acomodo el arbol
				$('#N00').animate({left:"+="+movimientoIzquierdo+"px"},1250);
			}else
			{
				var movimientoIzquierdo=limiteIzquierdo-anchoRamaIzquierda;
				var idRamaIzquierda=raiz.firstChild.nextSibling.id;
				$('#'+idRamaIzquierda).animate({left:"+="+movimientoIzquierdo+"px"},1000);
			}
			//calculo el movimiento de la rama derecha
			if(anchoRamaDerecha < limiteDerecho)
			{
				var movimientoDerecho=limiteDerecho - anchoRamaDerecha;
				//acomodo la rama derecha
				var idRamaDerecha=raiz.lastChild.id;
				$('#'+idRamaDerecha).animate({left:"+="+movimientoDerecho+"px"},1000);
			}else
			{
				var movimientoDerecho=anchoRamaDerecha-limiteDerecho;
				//acomodo la rama derecha
				var idRamaDerecha=raiz.lastChild.id;
				$('#'+idRamaDerecha).animate({left:"-="+movimientoDerecho+"px"},1000);
			}
		}else
		{
			var hijo=raiz.firstChild.nextSibling;
			for(var x=1;x<=raiz.childNodes.length-2;x++)
			{
				var anchoRamaIzquierda=calcularAnchoADerechoRama(hijo);
				var anchoRamaDerecha=calcularAnchoAIzquierdoRama(hijo.nextSibling);
				var limiteIzquierdo=parseFloat(anchoRamaDerecha) - distanciaEntreRamas;
				if(anchoRamaIzquierda > limiteIzquierdo)
				{
					var movimiento=anchoRamaIzquierda - limiteIzquierdo + distanciaEntreRamas;
					var hijoParcial=raiz.firstChild.nextSibling;
					var id=hijoParcial.id;
					for(var i=1;i<=x;i++)
					{
						$('#'+id).animate({left:"-="+movimiento+"px"},1000);
						hijoParcial=hijoParcial.nextSibling;
					}
					$('#N00').animate({left:"+="+movimiento+"px"},1250);
				}
				hijo=hijo.nextSibling;
			}
		}
	}
	return true;
}

/*FUNCION RECURSIVA QUE OBTIENE EL NODO MAS EXTREMO IZQUIERDO DEL NODO QUE LLEGA COMO PARAMETRO*/
function obtenerHijoMasIzquierdodelArbol(hijoIzquierdo)
{
	if(hijoIzquierdo.childNodes.length > 1)
	{
		id=obtenerHijoMasIzquierdodelArbol(hijoIzquierdo.firstChild.nextSibling);
		return id;
	}else
	{
		return hijoIzquierdo.id;
	}
}

/*FUNCION MUY IMPORTANTE!!!! QUE RESIBE UN NODO Y CENTRA SUS HIJOS EN FUNCION A EL. ESTA FUNCION ES UTILIZADA PARA RENDERIZAR EL ARBOL*/
function centrarHijosEnFuncionAPadre(idNodoPadre)
{
	var padre=document.getElementById(idNodoPadre);
	var cantidadHijos=calcularCantidadHijosRama(padre);
	var ancho=(cantidadHijos * anchoTotalNodo)+((cantidadHijos-1)*distanciaEntreNodos);
	var medio=parseFloat(ancho / 2);
	var posicionHijoMasIzquierdo=medio*(-1);
	//me quedo con the nodo del extremo mas izquierdo del arbol
	var extremoIzquierdo=padre.firstChild.nextSibling;
	while(extremoIzquierdo.childNodes.length > 1)
	{
		extremoIzquierdo=extremoIzquierdo.firstChild.nextSibling;
	}
	var hijoIzquierdo=padre.firstChild.nextSibling;
	//me quedo con la posicion real del nodo mas extremo del arbol
	var posExtremoIzquierdo=position(extremoIzquierdo);
	var leftExtremoIzquierdo=posExtremoIzquierdo.left;
	//me quedo con la posicion real del primer hijo del padre
	var posHijoIzquierdo=position(hijoIzquierdo);
	var leftHijoIzquierdo=posHijoIzquierdo.left;
	//calculo la distancia entre ambos nodos
	var distancia=leftHijoIzquierdo-leftExtremoIzquierdo;
	//acomodo los hijos
	posicionHijoMasIzquierdo=posicionHijoMasIzquierdo+distancia+(anchoTotalNodo/2);
	hijoIzquierdo.style.left=posicionHijoMasIzquierdo;
	corrimientoADerecha(hijoIzquierdo.id);
}

/*FUNCION QUE MUEVE A LA DERECHA UN NODO EN FUNCION DEL ANCHO DE SU HERMANO IZQUIERDO*/
function corrimientoADerecha(idDivNuevoNodoDerecho)
{
	/*me quedo con el div a partir del cual hay que realizar el corrimiento*/
	var divLimite=document.getElementById(idDivNuevoNodoDerecho);
	var numeroNodoLimite=idDivNuevoNodoDerecho;
	numeroNodoLimite=parseInt(numeroNodoLimite.substr(2,numeroNodoLimite.length-2));
	/*me quedo con el div padre*/
	var divPadre=divLimite.parentNode;
	/*realizo el corrimiento*/
	var divACorrer=divPadre.firstChild.nextSibling;
	if(divACorrer.childNodes.length == 1)
	{
		for(var x=0;x<=divPadre.childNodes.length-2;x++)
		{
			var numeroNodoACorrer=divACorrer.id;
			numeroNodoACorrer=parseInt(numeroNodoACorrer.substr(2,numeroNodoACorrer.length-2));
			if(parseInt(numeroNodoACorrer) > parseInt(numeroNodoLimite))
			{
				var movimiento=parseInt(divACorrer.previousSibling.style.left)+anchoTotalNodo+distanciaEntreNodos;
				divACorrer.style.left=movimiento;
			}
			divACorrer=divACorrer.nextSibling;
		}
	}else
	{
		for(var x=0;x<=divPadre.childNodes.length-2;x++)
		{
			var idDivACorrer=divACorrer.id;
			var numeroNodoACorrer=parseInt(idDivACorrer.substr(2,idDivACorrer.length-2));
			if(parseInt(numeroNodoACorrer) > parseInt(numeroNodoLimite))
			{
				var movimiento=calcularMovimientoEnFuncionAHijosIzquierdos(idDivACorrer);
				divACorrer.style.left=movimiento;
			}
			divACorrer=divACorrer.nextSibling;
		}
	}
}

/*FUNCION QUE SE FIJA EL ANCHO DEL HERMANO IZQUIERDO Y RETORNA EL MOVIMIENTO QUE DEBE REALIZAR EL NODO QUE LLEGA COMO PARAMETRO*/
function calcularMovimientoEnFuncionAHijosIzquierdos(numeroACorrer)
{
	//me quedo con el div a correr
	var divACorrer=document.getElementById(numeroACorrer);
	//me quedo con el hermano izquierdo del div a correr
	var divHermanoIzquierdo=divACorrer.previousSibling;
	//obtengo el nodo del extremo mas derecho del hermano izquierdo
	var divExtremoDerecho=divHermanoIzquierdo.lastChild;
	while(divExtremoDerecho.childNodes.length > 1)
	{
		divExtremoDerecho=divExtremoDerecho.lastChild;
	}
	//obtengo el nodo del extremo mas izquierdo del nodo a correr
	var divExtremoIzquierdo=divACorrer.firstChild.nextSibling;
	while(divExtremoIzquierdo.childNodes.length > 1)
	{
		divExtremoIzquierdo=divExtremoIzquierdo.firstChild.nextSibling;
	}
	//obtengo la posicion real del nodo mas derecho del hermano izquierdo
	var posDivExtremoDerecho=position(divExtremoDerecho);
	var leftDivExtremoDerecho=posDivExtremoDerecho.left + anchoTotalNodo;
	//obtengo la posicion real del nodo mas izquierdo del nodo a correr
	var posDivExtremoIzquierdo=position(divExtremoIzquierdo);
	var leftDivExtremoIzquierdo=posDivExtremoIzquierdo.left;
	//obtengo la distancia entre ambos extremos
	var distanciaEntreExtremos=leftDivExtremoIzquierdo-leftDivExtremoDerecho;
	if(distanciaEntreExtremos < 0)
	{
		var movimiento=parseFloat(divACorrer.style.left)+(leftDivExtremoDerecho-leftDivExtremoIzquierdo)+distanciaEntreNodos;
	}else
	{
		if(distanciaEntreExtremos > distanciaEntreNodos)
		{
			var movimiento=distanciaEntreExtremos-distanciaEntreNodos;
			movimiento=parseFloat(divACorrer.style.left)-movimiento;
		}else
		{
			var movimiento=parseFloat(divACorrer.style.left)+(distanciaEntreNodos-distanciaEntreExtremos);
		}
	}
	return movimiento;									   
}

function corrimientoAIzquierda(idDivNuevoNodoIzquierdo)
{
	/*me quedo con el div a partir del cual hay que realizar el corrimiento*/
	var divLimite=document.getElementById(idDivNuevoNodoIzquierdo);
	var numeroNodoLimite=idDivNuevoNodoIzquierdo;
	numeroNodoLimite=parseInt(numeroNodoLimite.substr(2,numeroNodoLimite.length-2));
	/*me quedo con el div padre*/
	var divPadre=divLimite.parentNode;
	/*realizo el corrimiento*/
	var divACorrer=divPadre.lastChild;
	if(divACorrer.childNodes.length ==1)
	{
		for(var x=0;x<=divPadre.childNodes.length-2;x++)
		{
			numeroNodoACorrer=divACorrer.id;
			numeroNodoACorrer=parseInt(numeroNodoACorrer.substr(2,numeroNodoACorrer.length-2));
			if(parseInt(numeroNodoACorrer) < parseInt(numeroNodoLimite))
			{
				idCorrimiento=divACorrer.id;
				movimiento=parseInt(divACorrer.nextSibling.style.left)-anchoTotalNodo-distanciaEntreNodos;
				divACorrer.style.left=movimiento;
			}
			divACorrer=divACorrer.previousSibling;
		}
	}else
	{
		for(var x=0;x<=divPadre.childNodes.length-2;x++)
		{
			idDivACorrer=divACorrer.id;
			numeroNodoACorrer=parseInt(idDivACorrer.substr(2,idDivACorrer.length-2));
			if(parseInt(numeroNodoACorrer) < parseInt(numeroNodoLimite))
			{
				movimiento=calcularMovimientoEnFuncionAHijosDerechos(idDivACorrer);
				divACorrer.style.left=movimiento;
			}
			divACorrer=divACorrer.previousSibling;
		}
	}
}

function calcularMovimientoEnFuncionAHijosDerechos(numeroACorrer)
{
	//me quedo con el div a correr
	var divACorrer=document.getElementById(numeroACorrer);
	//me quedo con el hermano derecho del div a correr
	var divHermanoDerecho=divACorrer.nextSibling;
	//obtengo el nodo del extremo mas izquierdo del hermano derecho
	var divExtremoIzquierdo=divHermanoDerecho.firstChild.nextSibling;
	while(divExtremoIzquierdo.childNodes.length > 1)
	{
		divExtremoIzquierdo=divExtremoIzquierdo.firstChild.nextSibling;
	}
	//obtengo the nodo del extremo mas derecho del nodo a correr
	var divExtremoDerecho=divACorrer.lastChild;
	while(divExtremoDerecho.childNodes.length > 1)
	{
		divExtremoDerecho=divExtremoDerecho.lastChild;
	}
	//obtengo la posicion real del nodo mas izquierdo del hermano derecho
	var posDivExtremoIzquierdo=position(divExtremoIzquierdo);
	var leftDivExtremoIzquierdo=posDivExtremoIzquierdo.left;
	//obtengo la posicion real del nodo mas derecho del nodo a correr
	var posDivExtremoDerecho=position(divExtremoDerecho);
	var leftDivExtremoDerecho=posDivExtremoDerecho.left+anchoTotalNodo;
	//obtengo la distancia entre ambos extremos
	var distanciaEntreExtremos=leftDivExtremoIzquierdo-leftDivExtremoDerecho;
	if(distanciaEntreExtremos < 0)
	{
		var movimiento=parseFloat(divACorrer.style.left)-((leftDivExtremoDerecho-leftDivExtremoIzquierdo)+distanciaEntreNodos);
	}else
	{
		if(distanciaEntreExtremos > distanciaEntreNodos)
		{
			var movimiento=distanciaEntreExtremos-distanciaEntreNodos;
			movimiento=parseFloat(divACorrer.style.left)+movimiento;
		}else
		{
			var movimiento=parseFloat(divACorrer.style.left)-((distanciaEntreNodos-distanciaEntreExtremos));
		}
	}
	return movimiento;
}

/*FUNCION QUE REPARTE LOS ELEMENTOS DEL NODO CON IDNODODESNORDADO EN LOS NUEVOS NODOS CREADOS POR LA EXPLOCION. LOS NUEVOS NODOS SON LOS QUE TIENE IDNODOIZQUIERDO Y IDNODODERECHO RESPECTIVAMENTE*/
function distribuirHijos(idNodoDesbordado,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
{
	//me quedo con el nodo desbordado
	var divDesbordado=document.getElementById(idNodoDesbordado);
	//me quedo con el nodo izquierdo
	var divIzquierdo=document.getElementById(idNodoIzquierdo);
	//me quedo con el nodo derecho
	var divDerecho=document.getElementById(idNodoDerecho);
	var divParcial=divDesbordado.firstChild.nextSibling;
	/*me quedo con la cantidad de hijos del nodo desbordado*/
	var cantHijos=parseInt(divDesbordado.childNodes.length)-3;
	for(var x=1;x<=cantHijos;x++)
	{
		elemento=divParcial.firstChild.firstChild.nextSibling.firstChild.nodeValue;
		if(elemento < elementoAPromocionar)//el hijo va al nodo izquierdo
		{
			divTemporal=document.createElement('div');
			divTemporal.id='temporal';
			divIzquierdo.appendChild(divTemporal);
			divAuxiliar=divParcial.nextSibling;
			divIzquierdo.replaceChild(divParcial,divTemporal);
		}else
		{
			if(elemento > elementoAPromocionar)
			{
				divTemporal=document.createElement('div');
				divTemporal.id='temporal';
				divDerecho.appendChild(divTemporal);
				if(divParcial.nextSibling!=undefined)
				{
					divAuxiliar=divParcial.nextSibling;
				}
				divDerecho.replaceChild(divParcial,divTemporal);
			}
		}
		divParcial=divAuxiliar;
	}
}

/*FUNCION QUE INCREMENTA LOS ID DE LOS NODOS QUE SE ENCUENTRAN A LA MISMA ALTURA DEL NODO CON EL ID QUE LLEGA COMO PARAMETRO*/
function incrementarIdDivsHermanos(numeroNodoDesbordado,altura)
{
	for(var j=81;j!=0;j--)
	{
		var idHermano="N"+altura+j;
		var divHermano=document.getElementById(idHermano);
		if(divHermano != undefined)
		{
			if(j > parseInt(numeroNodoDesbordado))
			{
				divHermano.id="N"+altura+parseInt(j+1);
				divElementos=divHermano.firstChild;
				divElementos.id="E"+altura+parseInt(j+1);
				divElemento=divElementos.firstChild;
				for(var h=0;h<=divElementos.childNodes.length-1;h++)
				{
					idElemento=divElemento.id;
					if(idElemento[0]=="P")
					{
						divElemento.id="P"+altura+parseInt(j+1)+idElemento[idElemento.length-1];
					}else
					{
						divElemento.id=""+altura+parseInt(j+1)+idElemento[idElemento.length-1];
					}
					divElemento=divElemento.nextSibling;
				}
			}
		}
	}
}
