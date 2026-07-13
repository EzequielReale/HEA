function partirRaizEstrella(elementoAPromocionar)
{
	borrarEnlacesEstrella();
	var nodoRaiz=document.getElementById('N00');
	vectorNumeracionEstrella.push(parseFloat(nodoRaiz.style.zIndex));
	vectorNumeracionEstrella.sort(function(a,b){return a-b;});
	if(nodoRaiz.childNodes.length > 1) 
	{
			var nodoAModificar=nodoRaiz.firstChild.nextSibling;
			for(var i=0;i<=nodoRaiz.childNodes.length-2;i++)
			{
				modificarAlturaHijosRaiz(nodoAModificar);
				nodoAModificar=nodoAModificar.nextSibling;
			}
			var numeroNodo="N10";
			var nuevoTop=alturaEntreNodos;
			var posIzquierda=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
			var nuevoLeftIzquierdo=-posIzquierda;
			crearNuevoNodoEstrella(numeroNodo,nuevoTop,nuevoLeftIzquierdo,"izquierdo");
			numeroNodo="N11";
			nuevoTop=alturaEntreNodos;
			nuevoLeftDerecho=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
			crearNuevoNodoEstrella(numeroNodo,nuevoTop,nuevoLeftDerecho,"derecho");
			distribuirHijosEstrella('N00','N10','N11',elementoAPromocionar);
			distribuirElementosEstrella("E00","E10","E11",elementoAPromocionar);
			centrarHijosEnFuncionAPadreEstrella("N10");
			centrarHijosEnFuncionAPadreEstrella("N11");
			setTimeout(function() { centrarHijosEnFuncionAPadreEstrella('N00'); }, 3500);
			(function(elemProm) {
				setTimeout(function() {
					finalizarDistribucionEstrella('E00','E10','E11',elemProm);
				}, velocidad_transicion);
			})(elementoAPromocionar);
	}else
	{
		var numeroNodo="N10";
		var nuevoTop=alturaEntreNodos;
		var posIzquierda=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
		var nuevoLeft=-posIzquierda;
		crearNuevoNodoEstrella(numeroNodo,nuevoTop,nuevoLeft,"izquierdo");
		numeroNodo="N11";
		nuevoTop=alturaEntreNodos;
		nuevoLeft=(anchoElemento+anchoPuntero+(maxElementos*30)+((maxElementos+1)*20));
		crearNuevoNodoEstrella(numeroNodo,nuevoTop,nuevoLeft,"derecho");	
		distribuirElementosEstrella("E00","E10","E11",elementoAPromocionar);
		centrarHijosEnFuncionAPadreEstrella("N00");
		(function(elemProm) {
			setTimeout(function() {
				finalizarDistribucionEstrella('E00','E10','E11',elemProm);
			}, velocidad_transicion);
		})(elementoAPromocionar);
	}
	if(vectorNumeracionEstrella.length == 0)
	{
		nodoRaiz.style.zIndex=contadorNumeroNodo;
		contadorNumeroNodo++;
	}else
	{
		var rotulo=vectorNumeracionEstrella.shift();
		nodoRaiz.style.zIndex=rotulo;
	}
	var mensaje="- Divisi\u00f3n de la ra\u00edz, aumento de altura";
	mostrarMensajeOperacionEstrella(mensaje);
}

function calcularCantidadHijosRamaEstrella(rama)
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
					amountOfChildren=cantidadHijos + 1;
					cantidadHijos = amountOfChildren;
				}
			}
        });
	return cantidadHijos;
}

function crearNuevoNodoEstrella(numeroNodo,nuevoTop,nuevoLeft,posicionNodo)
{
	var divPadre=document.getElementById('N00');
	var divNuevoNodo=document.createElement('div');
	divNuevoNodo.id=numeroNodo;
	if(vectorNumeracionEstrella.length == 0)
	{
			divNuevoNodo.style.zIndex=contadorNumeroNodo;
			contadorNumeroNodo++;
	}else
	{
			var rotulo=vectorNumeracionEstrella.shift();
			divNuevoNodo.style.zIndex=rotulo;
	}
	divNuevoNodo.style.position='absolute';
	divNuevoNodo.style.height=30;
	divNuevoNodo.style.width=anchoTotalNodo+170;;
	var divElementos=document.createElement('div');
	divElementos.id="E"+numeroNodo.substring(1);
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
	divPuntero=document.createElement('div');
	divPuntero.id='P'+numeroNodo.substring(1)+x;
	divPuntero.style.width=anchoPuntero;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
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
	divNuevoNodo.appendChild(divElementos);
	divPadre.appendChild(divNuevoNodo);
	$('#'+numeroNodo).animate({top:nuevoTop, left:nuevoLeft},1250);
}

function distribuirElementosEstrella(idNodoOverFlow,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
{
	var nodoOverFlow=document.getElementById(idNodoOverFlow);
	var nodoIzquierdo=document.getElementById(idNodoIzquierdo);
	var divParcialIzquierdo=nodoIzquierdo.firstChild.nextSibling;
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

function finalizarDistribucionEstrella(idNodoOverFlow,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
{
	var nodoOverFlow=document.getElementById(idNodoOverFlow);
	var nodoIzquierdo=document.getElementById(idNodoIzquierdo);
	var divParcialIzquierdo=nodoIzquierdo.firstChild.nextSibling;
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
	nodoOverFlow.firstChild.nextSibling.appendChild(document.createTextNode(elementoAPromocionar));
	var divElementoOverFlow=document.getElementById('desborde');
	nodoOverFlow.removeChild(divElementoOverFlow);
	var divNuevoNodoIzquierdo=document.getElementById('explicacionNuevoNodoIzquierdo');
	nodoIzquierdo.removeChild(divNuevoNodoIzquierdo);
	var divNuevoNodoDerecho=document.getElementById('explicacionNuevoNodoDerecho');
	nodoDerecho.removeChild(divNuevoNodoDerecho);
	moverArbolParaScrollEstrella();
	habilitarBotonesEstrella();
}

function partirNodoEstrella(altura,nodo,posicionAPromocionar,elementoAPromocionar,posicionPadre,vuelta)
{
	 borrarEnlacesEstrella();
	 idNodoDesbordado="E"+altura+nodo;
	divNodoDesbordado=document.getElementById(idNodoDesbordado);
	numeroNodoDesbordado=idNodoDesbordado;
	numeroNodoDesbordado=parseInt(numeroNodoDesbordado.substr(2,numeroNodoDesbordado.length-2));
	incrementarIdDivsHermanosEstrella(numeroNodoDesbordado,altura);
	 divEnglobaDesbordado=divNodoDesbordado.parentNode;
	 idDivEnglobaDesbordado=divEnglobaDesbordado.id;
	 divPadreNodoDesbordado=divNodoDesbordado.parentNode.parentNode;
	divEnglobaDesbordado.id=idDivEnglobaDesbordado+"Provisorio";
	divNodoDesbordado.id=idNodoDesbordado+"Provisorio";
	divProvisorio=divNodoDesbordado.firstChild;
	for(var x=0;x<=divNodoDesbordado.childNodes.length-1;x++)
	{
		divProvisorio.id=divProvisorio.id+"Provisorio";
		divProvisorio=divProvisorio.nextSibling;
	}
	 divEnglobaDesbordadoProvisorio=document.getElementById(idNodoDesbordado+"Provisorio");
	 numeroNodo=idNodoDesbordado;
	 ancho=((maxElementos/2)*anchoElemento) + ((maxElementos/2)*anchoPuntero)+anchoPuntero;
	 nuevoLeftIzquierdo=-ancho;
	 nuevoTop=35;
	crearNuevoNodoDivisionEstrella(numeroNodo,nuevoTop,nuevoLeftIzquierdo,"izquierdo",idNodoDesbordado+"Provisorio",idDivEnglobaDesbordado+"Provisorio",idDivEnglobaDesbordado);
	 proximoNodo=nodo+1;
	idEnglobaDesbordadoDerecho="N"+altura+proximoNodo;
	 nuevoTopDerecho=35;
	 nuevoLeftDerecho=((maxElementos/2)*anchoElemento) + ((maxElementos/2)*anchoPuntero)+anchoElemento+2*anchoPuntero;
	crearNuevoNodoDivisionEstrella(numeroNodo,nuevoTopDerecho,nuevoLeftDerecho,"derecho",idNodoDesbordado+"Provisorio",idDivEnglobaDesbordado+"Provisorio",idEnglobaDesbordadoDerecho);
	 idDivEnglobaDesbordadoParametro="E"+idEnglobaDesbordadoDerecho[1]+idEnglobaDesbordadoDerecho.substr(2,idEnglobaDesbordadoDerecho.length-2);
	distribuirElementosEstrella(idNodoDesbordado+"Provisorio",idNodoDesbordado,idDivEnglobaDesbordadoParametro,elementoAPromocionar);	
	if(divEnglobaDesbordadoProvisorio.childNodes.length > 3)
	{
		if(altura==0)
		{
			distribuirHijosEstrella(idDivEnglobaDesbordado,idNodoDesbordado,idEnglobaDesbordadoDerecho,elementoAPromocionar);
		}else
		{
			distribuirHijosEstrella(idDivEnglobaDesbordado+"Provisorio",idDivEnglobaDesbordado,idEnglobaDesbordadoDerecho,elementoAPromocionar);
		}
	}
	 idNodoPromocion=""+altura+nodo+posicionAPromocionar+"Provisorio";
	 $("#"+idNodoPromocion+"").effect("pulsate",{times:5},700);
	 alturaNodoPadre=parseInt(altura)-1;
	 divPadreNodo=divEnglobaDesbordado.parentNode.firstChild;
	if(divPadreNodo.lastChild.previousSibling.firstChild == undefined)
	{
		idDivPadreNodo=divPadreNodo.id;
		pos=idDivPadreNodo.substr(2,idDivPadreNodo.length-2);
		(function(altPadre, p, elemProm) {
			setTimeout(function() {
				ordenarNodoEstrella(altPadre, p, elemProm);
			}, 5000);
		})(alturaNodoPadre, pos, elementoAPromocionar);
	}
	 idPadreNodoDesbordado=divPadreNodoDesbordado.id;	
	 numeroNodo=nodo;
	 alturaNodo=altura;
	(function(idDivEngloba, idDivNuevoIzq, idDivNuevoDer, idDivPad, numNod, altNod) {
		setTimeout(function() {
			finalizarPartirNodoEstrella(idDivEngloba + 'Provisorio', idDivNuevoIzq, idDivNuevoDer, idDivPad, numNod, altNod);
		}, 5000);
	})(idDivEnglobaDesbordado, idDivEnglobaDesbordado, idEnglobaDesbordadoDerecho, idPadreNodoDesbordado, numeroNodo, alturaNodo);
	var idNodoMensaje="N"+altura+nodo+"Provisorio";
	var nodoMensaje=document.getElementById(idNodoMensaje);
	var numeroNodoMensaje=nodoMensaje.style.zIndex;
	var mensaje="- Desborde del nodo "+numeroNodoMensaje+". Divisi\u00f3n y promoci\u00f3n del elemento "+elementoAPromocionar;
	sharedMostrarMensajeSinAvanzar(mensaje);
}

function crearNuevoNodoDivisionEstrella(numeroNodo,nuevoTop,nuevoLeft,posicionNodo,idNodoPosterior,idDivEnglobaProvisorio,idDivEngloba)
{
	var divEnglobaDesbordadoProvisorio=document.getElementById(idDivEnglobaProvisorio);
	var divPadre=divEnglobaDesbordadoProvisorio.parentNode;
	var divEnglobaDesbordadoNuevo=document.createElement('div');
	divEnglobaDesbordadoNuevo.id=idDivEngloba;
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

function acomodarRamasEstrella()
{
	var raiz=document.getElementById("N00");
	if(raiz.firstChild.nextSibling.childNodes.length > 1)
	{
		if(raiz.childNodes.length == 3)
		{
			var limiteIzquierdo=parseFloat(raiz.style.left) - distanciaEntreRamas;
			var limiteDerecho=parseFloat(raiz.style.left) + anchoTotalNodo + distanciaEntreRamas
			var anchoRamaIzquierda=calcularAnchoADerechoRamaEstrella(raiz.firstChild.nextSibling);
			var anchoRamaDerecha=calcularAnchoAIzquierdoRamaEstrella(raiz.lastChild);
			if(anchoRamaIzquierda > limiteIzquierdo)
			{
				var movimientoIzquierdo=anchoRamaIzquierda-limiteIzquierdo;
				var idRamaIzquierda=raiz.firstChild.nextSibling.id;
				$('#'+idRamaIzquierda).animate({left:"-="+movimientoIzquierdo+"px"},1000);
				$('#N00').animate({left:"+="+movimientoIzquierdo+"px"},1250);
			}else
			{
				var movimientoIzquierdo=limiteIzquierdo-anchoRamaIzquierda;
				var idRamaIzquierda=raiz.firstChild.nextSibling.id;
				$('#'+idRamaIzquierda).animate({left:"+="+movimientoIzquierdo+"px"},1000);
			}
			if(anchoRamaDerecha < limiteDerecho)
			{
				var movimientoDerecho=limiteDerecho - anchoRamaDerecha;
				var idRamaDerecha=raiz.lastChild.id;
				$('#'+idRamaDerecha).animate({left:"+="+movimientoDerecho+"px"},1000);
			}else
			{
				var movimientoDerecho=anchoRamaDerecha-limiteDerecho;
				var idRamaDerecha=raiz.lastChild.id;
				$('#'+idRamaDerecha).animate({left:"-="+movimientoDerecho+"px"},1000);
			}
		}else
		{
			var hijo=raiz.firstChild.nextSibling;
			for(var x=1;x<=raiz.childNodes.length-2;x++)
			{
				var anchoRamaIzquierda=calcularAnchoADerechoRamaEstrella(hijo);
				var anchoRamaDerecha=calcularAnchoAIzquierdoRamaEstrella(hijo.nextSibling);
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

function centrarHijosEnFuncionAPadreEstrella(idNodoPadre)
{
	var padre=document.getElementById(idNodoPadre);
	var cantidadHijos=calcularCantidadHijosRamaEstrella(padre);
	var ancho=(cantidadHijos * anchoTotalNodo)+((cantidadHijos-1)*distanciaEntreNodos);
	var medio=parseFloat(ancho / 2);
	var posicionHijoMasIzquierdo=medio*(-1);
	var extremoIzquierdo=padre.firstChild.nextSibling;
	while(extremoIzquierdo.childNodes.length > 1)
	{
		extremoIzquierdo=extremoIzquierdo.firstChild.nextSibling;
	}
	var hijoIzquierdo=padre.firstChild.nextSibling;
	var posExtremoIzquierdo=positionEstrella(extremoIzquierdo);
	var leftExtremoIzquierdo=posExtremoIzquierdo.left;
	var posHijoIzquierdo=positionEstrella(hijoIzquierdo);
	var leftHijoIzquierdo=posHijoIzquierdo.left;
	var distancia=leftHijoIzquierdo-leftExtremoIzquierdo;
	posicionHijoMasIzquierdo=posicionHijoMasIzquierdo+distancia+(anchoTotalNodo/2);
	hijoIzquierdo.style.left=posicionHijoMasIzquierdo;
	corrimientoADerechaEstrella(hijoIzquierdo.id);
}

function corrimientoADerechaEstrella(idDivNuevoNodoDerecho)
{
	var divLimite=document.getElementById(idDivNuevoNodoDerecho);
	var numeroNodoLimite=idDivNuevoNodoDerecho;
	numeroNodoLimite=parseInt(numeroNodoLimite.substr(2,numeroNodoLimite.length-2));
	var divPadre=divLimite.parentNode;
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
				var movimiento=calcularMovimientoEnFuncionAHijosIzquierdosEstrella(idDivACorrer);
				divACorrer.style.left=movimiento;
			}
			divACorrer=divACorrer.nextSibling;
		}
	}
}

function calcularMovimientoEnFuncionAHijosIzquierdosEstrella(numeroACorrer)
{
	var divACorrer=document.getElementById(numeroACorrer);
	var divHermanoIzquierdo=divACorrer.previousSibling;
	var divExtremoDerecho=divHermanoIzquierdo.lastChild;
	while(divExtremoDerecho.childNodes.length > 1)
	{
		divExtremoDerecho=divExtremoDerecho.lastChild;
	}
	var divExtremoIzquierdo=divACorrer.firstChild.nextSibling;
	while(divExtremoIzquierdo.childNodes.length > 1)
	{
		divExtremoIzquierdo=divExtremoIzquierdo.firstChild.nextSibling;
	}
	var posDivExtremoDerecho=positionEstrella(divExtremoDerecho);
	var leftDivExtremoDerecho=posDivExtremoDerecho.left + anchoTotalNodo;
	var posDivExtremoIzquierdo=positionEstrella(divExtremoIzquierdo);
	var leftDivExtremoIzquierdo=posDivExtremoIzquierdo.left;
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

function corrimientoAIzquierdaEstrella(idDivNuevoNodoIzquierdo)
{
	var divLimite=document.getElementById(idDivNuevoNodoIzquierdo);
	var numeroNodoLimite=idDivNuevoNodoIzquierdo;
	numeroNodoLimite=parseInt(numeroNodoLimite.substr(2,numeroNodoLimite.length-2));
	var divPadre=divLimite.parentNode;
	var divACorrer=divPadre.lastChild;
	if(divACorrer.childNodes.length == 1)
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
				movimiento=calcularMovimientoEnFuncionAHijosDerechosEstrella(idDivACorrer);
				divACorrer.style.left=movimiento;
			}
			divACorrer=divACorrer.previousSibling;
		}
	}
}

function calcularMovimientoEnFuncionAHijosDerechosEstrella(numeroACorrer)
{
	var divACorrer=document.getElementById(numeroACorrer);
	var divHermanoDerecho=divACorrer.nextSibling;
	var divExtremoIzquierdo=divHermanoDerecho.firstChild.nextSibling;
	while(divExtremoIzquierdo.childNodes.length > 1)
	{
		divExtremoIzquierdo=divExtremoIzquierdo.firstChild.nextSibling;
	}
	var divExtremoDerecho=divACorrer.lastChild;
	while(divExtremoDerecho.childNodes.length > 1)
	{
		divExtremoDerecho=divExtremoDerecho.lastChild;
	}
	var posDivExtremoIzquierdo=positionEstrella(divExtremoIzquierdo);
	var leftDivExtremoIzquierdo=posDivExtremoIzquierdo.left;
	var posDivExtremoDerecho=positionEstrella(divExtremoDerecho);
	var leftDivExtremoDerecho=posDivExtremoDerecho.left+anchoTotalNodo;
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

function distribuirHijosEstrella(idNodoDesbordado,idNodoIzquierdo,idNodoDerecho,elementoAPromocionar)
{
	var divDesbordado=document.getElementById(idNodoDesbordado);
	var divIzquierdo=document.getElementById(idNodoIzquierdo);
	var divDerecho=document.getElementById(idNodoDerecho);
	var divParcial=divDesbordado.firstChild.nextSibling;
	var cantHijos=parseInt(divDesbordado.childNodes.length)-3;
	for(var x=1;x<=cantHijos;x++)
	{
		elemento=divParcial.firstChild.firstChild.nextSibling.firstChild.nodeValue;
		if(elemento < elementoAPromocionar)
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

function incrementarIdDivsHermanosEstrella(numeroNodoDesbordado,altura)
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

function finalizarPartirNodoEstrella(idDivEnglobaDesbordado,idDivNuevoNodoIzquierdo,idDivNuevoNodoDerecho,idDivPadre,numeroNodo,alturaNodo)
{
	var divEnglobaDesbordado=obtenerElementoPorIdConAjusteDeAltura(idDivEnglobaDesbordado);
	if (!divEnglobaDesbordado) {
		borrarEnlacesEstrella();
		setTimeout("moverArbolParaScrollEstrella()",20);
		return;
	}
	var nuevoNodoIzquierdo=obtenerElementoPorIdConAjusteDeAltura(idDivNuevoNodoIzquierdo);
	var nuevoNodoDerecho=obtenerElementoPorIdConAjusteDeAltura(idDivNuevoNodoDerecho);
	var divPadreDesbordado=divEnglobaDesbordado.parentNode;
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
		centrarHijosEnFuncionAPadreEstrella(nuevoNodoIzquierdo.id);
		centrarHijosEnFuncionAPadreEstrella(nuevoNodoDerecho.id);
	}
	centrarArbolEstrella(divPadreDesbordado);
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
	borrarEnlacesEstrella();
	setTimeout("moverArbolParaScrollEstrella()",20);
}

function centrarArbolEstrella(divPadre)
{
	centrarHijosEnFuncionAPadreEstrella(divPadre.id);
	while(divPadre.id != "N00")
	{
		divPadre=divPadre.parentNode;
		centrarHijosEnFuncionAPadreEstrella(divPadre.id);
	}
}
