/*FUNCION QUE MUESTRA EN EL GRAFICO CUANDO SE PARTE LA RAIZ DEL ARBOL POR EFECTO DE UN SOBREFLUJO*/
function partirRaizBMas(elementoAPromocionar)
{
	borrarEnlacesBMas();
	//me quedo con el nodo raiz
	var nodoRaiz=document.getElementById('N00');
	//guardo el numero de la raiz para reutilizar
	vectorNumeracionBMas.push(parseFloat(nodoRaiz.style.zIndex));
	vectorNumeracionBMas.sort(function(a,b){return a-b;});
	/*si la raiz tiene hijos debo bajar su altura para darle lugar a los nuevos nodos que nacen por la division de la raiz*/
	if(nodoRaiz.childNodes.length > 1) //la raiz tiene hijos
	{
	    	//modifico los id de todos los nodos que se encuentran en el nivel 1 y los paso al nivel 2 del arbol
			var nodoAModificar=nodoRaiz.firstChild.nextSibling;
			for(var i=0;i<=nodoRaiz.childNodes.length-2;i++)
			{
				modificarAlturaHijosRaizBMas(nodoAModificar);
				nodoAModificar=nodoAModificar.nextSibling;
			}
			/*creo el nodo izquierdo*/
			var numeroNodo="N10";
			var nuevoTop=alturaEntreNodos;
			var posIzquierda=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
			var nuevoLeftIzquierdo=-posIzquierda;
			crearNuevoNodoBMas(numeroNodo,nuevoTop,nuevoLeftIzquierdo,"izquierdo");
			/*creo el nodo derecho*/
			numeroNodo="N11";
			nuevoTop=alturaEntreNodos;
			nuevoLeftDerecho=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
			crearNuevoNodoBMas(numeroNodo,nuevoTop,nuevoLeftDerecho,"derecho");
			/*distribuyo los hijos de la raiz entre los dos nuevos nodos creado*/
			distribuirHijosBMas('N00','N10','N11',elementoAPromocionar);
			/*distribuyo los elementos del nodo desbordado a ambos nodos creados*/
			distribuirElementosBMas("E00","E10","E11",elementoAPromocionar);
			centrarHijosEnFuncionAPadreBMas("N10");
			centrarHijosEnFuncionAPadreBMas("N11");
			setTimeout(function() { centrarHijosEnFuncionAPadreBMas('N00'); }, 3500);
			(function(elemProm) {
				setTimeout(function() {
					finalizarDistribucionBMas('E00','E10','E11',elemProm);
				}, velocidad_transicion);
			})(elementoAPromocionar);
	}else
	{
		/*creo el nodo izquierdo*/
		var numeroNodo="N10";
		var nuevoTop=alturaEntreNodos;
		var posIzquierda=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
		var nuevoLeft=-posIzquierda;
		crearNuevoNodoBMas(numeroNodo,nuevoTop,nuevoLeft,"izquierdo");
		/*creo el nodo derecho*/
		numeroNodo="N11";
		nuevoTop=alturaEntreNodos;
		nuevoLeft=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
		/*distribuyo los elementos del nodo desbordado a ambos nodos creados*/
		crearNuevoNodoBMas(numeroNodo,nuevoTop,nuevoLeft,"derecho");	
		distribuirElementosBMas("E00","E10","E11",elementoAPromocionar);
		centrarHijosEnFuncionAPadreBMas("N00");
		(function(elemProm) {
			setTimeout(function() {
				finalizarDistribucionBMas('E00','E10','E11',elemProm);
			}, velocidad_transicion);
		})(elementoAPromocionar);
	}
	if(vectorNumeracionBMas.length == 0)
	{
		nodoRaiz.style.zIndex=contadorNumeroNodo;
		contadorNumeroNodo++;
	}else
	{
		var rotulo=vectorNumeracionBMas.shift();
		nodoRaiz.style.zIndex=rotulo;
	}
	var mensaje="- Divisi\u00f3n de la ra\u00edz, aumento de altura";
	mostrarMensajeOperacionBMas(mensaje);
}

/*FUNCION QUE CREA UN NUEVO DIV QUE REPRESENTA UN NUEVO NODO EN EL ARBOL*/
function crearNuevoNodoBMas(numeroNodo,nuevoTop,nuevoLeft,posicionNodo)
{
	/*me quedo con el div padre*/
	var divPadre=document.getElementById('N00');
	/*creo el div que me representa el nodo*/
	var divNuevoNodo=document.createElement('div');
	divNuevoNodo.id=numeroNodo;
	if(vectorNumeracionBMas.length == 0)
	{
			divNuevoNodo.style.zIndex=contadorNumeroNodo;//utilizo el zindex solo para guardar el numero de nodo	
			contadorNumeroNodo++;
	}else
	{
			var rotulo=vectorNumeracionBMas.shift();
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

/*FUNCION QUE REPARTE LOS ELEMENTOS DEL NODO CON IDNODODESNORDADO EN LOS NUEVOS NODOS CREADOS POR LA EXPLOCION. LOS NUEVOS NODOS ARE LOS QUE TIENE IDNODOIZQUIERDO Y IDNODODERECHO RESPECTIVAMENTE*/
function distribuirHijosBMas(idNodoDesbordado,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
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
			if(elemento >= elementoAPromocionar)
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

/*FUNCION QUE DISTRIBUYE LOS ELEMENTOS DE UN NODO A 2 NUEVOS NODOS CUYO ID LLEGA COMO PARAMETRO*/
function distribuirElementosBMas(idNodoOverFlow,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
{
	/*me quedo con el nodo que desbordo*/
	var nodoOverFlow=document.getElementById(idNodoOverFlow);
	var desbordado=nodoOverFlow.nextSibling;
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
				if(desbordado.childNodes.length == 1)//el nodo que desbordo es intermedio
				{
					if(divParcial.firstChild.nodeValue >= elementoAPromocionar)
					{
						divParcial.style.backgroundColor=color_division_derecha;
						divParcialDerecho.style.backgroundColor=color_division_derecha;
						divParcialDerecho.appendChild(document.createTextNode(divParcial.firstChild.nodeValue));
						divParcialDerecho=divParcialDerecho.nextSibling.nextSibling;
					}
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
		}
		divParcial=divParcial.nextSibling;
	}
}

function partirNodoBMas(altura,nodo,posicionAPromocionar,elementoAPromocionar,posicionPadre,vuelta)
{
	 borrarEnlacesBMas();
	/*me quedo con el nodo desbordado*/
	 idNodoDesbordado="E"+altura+nodo;
	/*modifico los id de los nodos que se encuentran a la altura del nodo desbordado por la creacion de los nuevos nodos*/
	divNodoDesbordado=document.getElementById(idNodoDesbordado);
	numeroNodoDesbordado=idNodoDesbordado;
	numeroNodoDesbordado=parseInt(numeroNodoDesbordado.substr(2,numeroNodoDesbordado.length-2));
	//incremento el id de todos los hermanos mayores al nodo derecho creado por la division
	incrementarIdDivsHermanosBMas(numeroNodoDesbordado,altura);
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
	 crearNuevoNodoDivisionBMas(numeroNodo,nuevoTop,nuevoLeftIzquierdo,"izquierdo",idNodoDesbordado+"Provisorio",idDivEnglobaDesbordado+"Provisorio",idDivEnglobaDesbordado);
	/*creo el nodo derecho*/
	 proximoNodo=nodo+1;
	 idEnglobaDesbordadoDerecho="N"+altura+proximoNodo;
	 nuevoTopDerecho=35;
	 nuevoLeftDerecho=((maxElementos/2)*anchoElemento) + ((maxElementos/2)*anchoPuntero)+anchoElemento+2*anchoPuntero;
	crearNuevoNodoDivisionBMas(numeroNodo,nuevoTopDerecho,nuevoLeftDerecho,"derecho",idNodoDesbordado+"Provisorio",idDivEnglobaDesbordado+"Provisorio",idEnglobaDesbordadoDerecho);
	
	/*distribuyo los hijos del nodo desbordado si tiene*/
	if(divEnglobaDesbordadoProvisorio.childNodes.length > 3)
	{
		if(altura==0)
		{
			distribuirHijosBMas(idDivEnglobaDesbordado,idNodoDesbordado,idEnglobaDesbordadoDerecho,elementoAPromocionar);
		}else
		{
			distribuirHijosBMas(idDivEnglobaDesbordado+"Provisorio",idDivEnglobaDesbordado,idEnglobaDesbordadoDerecho,elementoAPromocionar);
		}
	}
	
	/*distribuyo los elementos del nodo que desbordo a los nuevos nodos creados por la division*/
	 idDivEnglobaDesbordadoParametro="E"+idEnglobaDesbordadoDerecho[1]+idEnglobaDesbordadoDerecho.substr(2,idEnglobaDesbordadoDerecho.length-2);
	distribuirElementosBMas(idNodoDesbordado+"Provisorio",idNodoDesbordado,idDivEnglobaDesbordadoParametro,elementoAPromocionar);	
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
				ordenarNodoBMas(altPadre, p, elemProm);
			}, 5000);
		})(alturaNodoPadre, pos, elementoAPromocionar);
	}
	/*finalizo la division y promocion*/
	 idPadreNodoDesbordado=divPadreNodoDesbordado.id;	
	 numeroNodo=nodo;
	 alturaNodo=altura;
	(function(idDivEngloba, idDivNuevoIzq, idDivNuevoDer, idDivPad, numNod, altNod) {
		setTimeout(function() {
			finalizarPartirNodoBMas(idDivEngloba + 'Provisorio', idDivNuevoIzq, idDivNuevoDer, idDivPad, numNod, altNod);
		}, velocidad_transicion);
	})(idDivEnglobaDesbordado, idDivEnglobaDesbordado, idEnglobaDesbordadoDerecho, idPadreNodoDesbordado, numeroNodo, alturaNodo);
	var idNodoMensaje="N"+altura+nodo+"Provisorio";
	var nodoMensaje=document.getElementById(idNodoMensaje);
	var numeroNodoMensaje=nodoMensaje.style.zIndex;
	var mensaje="- Desborde del nodo "+numeroNodoMensaje+". Divisi\u00f3n y promoci\u00f3n del elemento "+elementoAPromocionar;
	sharedMostrarMensajeSinAvanzar(mensaje);
}

/*FUNCION QUE INCREMENTA LOS ID DE LOS NODOS QUE SE ENCUENTRAN A LA MISMA ALTURA DEL NODO CON EL ID QUE LLEGA COMO PARAMETRO*/
function incrementarIdDivsHermanosBMas(numeroNodoDesbordado,altura)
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

/**FUNCION QUE CREA UN NUEVO NODO POR EL EFECTO DE DESBORDE*/
function crearNuevoNodoDivisionBMas(numeroNodo,nuevoTop,nuevoLeft,posicionNodo,idNodoPosterior,idDivEnglobaProvisorio,idDivEngloba)
{
	var divEnglobaDesbordadoProvisorio=document.getElementById(idDivEnglobaProvisorio);
	var divPadre=divEnglobaDesbordadoProvisorio.parentNode;
	var divEnglobaDesbordadoNuevo=document.createElement('div');
	divEnglobaDesbordadoNuevo.id=idDivEngloba;
	if(posicionNodo=="izquierdo")
	{
		divEnglobaDesbordadoNuevo.style.zIndex=divEnglobaDesbordadoProvisorio.style.zIndex;
	}else
	{
		if(vectorNumeracionBMas.length==0)
		{
			divEnglobaDesbordadoNuevo.style.zIndex=contadorNumeroNodo;
			contadorNumeroNodo++;
		}else
		{
			var rotulo=vectorNumeracionBMas.shift();
			divEnglobaDesbordadoNuevo.style.zIndex=rotulo;
		}
	}
	divEnglobaDesbordadoNuevo.style.position='absolute';
	divEnglobaDesbordadoNuevo.style.height=30;
	divEnglobaDesbordadoNuevo.style.width=anchoTotalNodo+170;
	var divElementos=document.createElement('div');
	divElementos.id="E"+idDivEngloba[1]+idDivEngloba.substr(2,idDivEngloba.length-2);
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
	divPuntero=document.createElement('div');
	divPuntero.id='P'+idDivEngloba[1]+idDivEngloba.substr(2,idDivEngloba.length-2)+x;
	divPuntero.style.width=10;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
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

//FINALIZAR PARTIR NODO
function finalizarPartirNodoBMas(idDivEnglobaDesbordado,idDivNuevoNodoIzquierdo,idDivNuevoNodoDerecho,idDivPadre,numeroNodo,alturaNodo)
{
	var divEnglobaDesbordado=obtenerElementoPorIdConAjusteDeAltura(idDivEnglobaDesbordado);
	if (!divEnglobaDesbordado) {
		borrarEnlacesBMas();
		setTimeout("moverArbolParaScrollBMas()",20);
		return;
	}
	var nuevoNodoIzquierdo=obtenerElementoPorIdConAjusteDeAltura(idDivNuevoNodoIzquierdo);
	var nuevoNodoDerecho=obtenerElementoPorIdConAjusteDeAltura(idDivNuevoNodoDerecho);
	var divPadreDesbordado=divEnglobaDesbordado.parentNode;
	var alerta=divPadreDesbordado.childNodes.length-2;
	var divRaiz=document.getElementById("N00");
	var topNodoIzquierdo=parseFloat(divEnglobaDesbordado.style.top);
	var topNodoDerecho=parseFloat(divEnglobaDesbordado.style.top);
	nuevoNodoIzquierdo.style.top=topNodoIzquierdo;
	nuevoNodoDerecho.style.top=topNodoDerecho;
	divPadreDesbordado.insertBefore(nuevoNodoIzquierdo,divEnglobaDesbordado);
	divPadreDesbordado.insertBefore(nuevoNodoDerecho,divEnglobaDesbordado);
	divPadreDesbordado.removeChild(divEnglobaDesbordado);
	if(nuevoNodoIzquierdo.childNodes.length > 1)
	{
		centrarHijosEnFuncionAPadreBMas(nuevoNodoIzquierdo.id);
		centrarHijosEnFuncionAPadreBMas(nuevoNodoDerecho.id);
	}
	centrarArbolBMas(divPadreDesbordado);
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
	divExplicacionIzquierdo=document.getElementById('explicacionNuevoNodoIzquierdo');
	if(divExplicacionIzquierdo && divExplicacionIzquierdo.parentNode) divExplicacionIzquierdo.parentNode.removeChild(divExplicacionIzquierdo);
	divExplicacionDerecho=document.getElementById('explicacionNuevoNodoDerecho');
	if(divExplicacionDerecho && divExplicacionDerecho.parentNode) divExplicacionDerecho.parentNode.removeChild(divExplicacionDerecho);
	borrarEnlacesBMas();
	setTimeout("moverArbolParaScrollBMas()",20)
}

function centrarArbolBMas(divPadre)
{
	centrarHijosEnFuncionAPadreBMas(divPadre.id);
	while(divPadre.id != "N00")
	{
		divPadre=divPadre.parentNode;
		centrarHijosEnFuncionAPadreBMas(divPadre.id);
	}
}

/*FUNCION QUE BORRA LAS EXPLICACIONES AGREGADAS EN EL EFECTO DE PARTIR RAIZ. SE FINALIZA EL PARTIR RAIZ Y SE DEJA EL ARBOL PREPARADO PARA LA PROXIMA OPERACION A REALIZAR*/
function finalizarDistribucionBMas(idNodoOverFlow,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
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
				if(divParcial.firstChild.nodeValue >= elementoAPromocionar)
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
	if(divElementoOverFlow && divElementoOverFlow.parentNode) divElementoOverFlow.parentNode.removeChild(divElementoOverFlow);
	var divNuevoNodoIzquierdo=document.getElementById('explicacionNuevoNodoIzquierdo');
	if(divNuevoNodoIzquierdo && divNuevoNodoIzquierdo.parentNode) divNuevoNodoIzquierdo.parentNode.removeChild(divNuevoNodoIzquierdo);
	var divNuevoNodoDerecho=document.getElementById('explicacionNuevoNodoDerecho');
	if(divNuevoNodoDerecho && divNuevoNodoDerecho.parentNode) divNuevoNodoDerecho.parentNode.removeChild(divNuevoNodoDerecho);
	var terminoMoverParaScroll=moverArbolParaScrollBMas();
	var botonInsertar=document.getElementById("insertar");
}
