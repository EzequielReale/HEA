document.write("<script type='text/javascript' src='js/jquery-1.3.2.min.js'></script>");
document.write("<script type='text/javascript' src='js/jquery-ui-1.7.2.custom.min.js'></script>");

// Mappings to shared helper functions in helperArbol.js
var borrarEnlacesBMas = sharedBorrarEnlaces;
function mostrarMensajeOperacionBMas(mensaje) { sharedMostrarMensajeOperacion(mensaje, ejecutarProximaAnimacionBMas); }
function efectoTitilacionBMas(idNodoATitilar) { sharedEfectoTitilacion(idNodoATitilar, ejecutarProximaAnimacionBMas); }
function decrementarAlturaBMas(nodo) { sharedDecrementarAltura(nodo, decrementarAlturaBMas); }
function modificarAlturaHijosRaizBMas(nodo) { sharedModificarAlturaHijosRaiz(nodo, modificarAlturaHijosRaizBMas); }
function moverArbolParaScrollBMas() { sharedMoverArbolParaScroll(obtenerHijoMasIzquierdodelArbolBMas, dibujarEnlacesBMas); }
function positionBMas(element) { return position(element); }

function marcarCaminoBusquedaBMas(elemento,ultimoElemento,existeElemento)
{
	for(var x=0;x<vectorCaminoBMas.length;x++)
	{
		var idNodoAMarcar=vectorCaminoBMas[x];
		var nodoAMarcar=document.getElementById(idNodoAMarcar);
		if(nodoAMarcar!=undefined)
		{
			if(nodoAMarcar.hasChildNodes())
			{
					var nodoPadre=nodoAMarcar.parentNode.parentNode;
					if((nodoAMarcar.firstChild.nodeValue==elemento)&&(nodoPadre.childNodes.length == 1))
					{								  
						nodoAMarcar.style.backgroundColor='#3CC';
						$("#"+idNodoAMarcar+"").effect("pulsate",{times:5});
					}else
					{
						if(nodoAMarcar.firstChild.nodeValue < elemento)
						{
							if(existeElemento==true)
							{
								nodoAMarcar.style.backgroundColor='#3CC';
							}else
							{
								if(nodoAMarcar.firstChild.nodeValue==ultimoElemento)
								{
									nodoAMarcar.style.backgroundColor='#F9F';
								}else
								{
									nodoAMarcar.style.backgroundColor='#F9F';
								}
							}
						}else
						{
							if(existeElemento==true)
							{
								nodoAMarcar.style.backgroundColor='#3CC';
							}else
							{
				    			if(nodoAMarcar.firstChild.nodeValue==ultimoElemento)
								{
									nodoAMarcar.style.backgroundColor='#F9F';
								}else
								{
									nodoAMarcar.style.backgroundColor='#F9F';
								}
							}
						}
					}
				}
			}
		}
	ejecutarProximaAnimacionBMas();
}

/*FUNCION QUE VUELVE EL ARBOL AL ESTADO ANTERIOR A REALIZAR UNA BUSQUEDA, RESETENADO LOS COLORES Y ELIMINANDO LAS EXPLICACIONES INCORPORADAS EN FUNCION MARCARCAMINODEBUSQUEDA*/
function rollBackBMas(altura,nodo,posicion,elemento)
{
	var longitudVector=vectorCaminoBMas.length;
	for(var x=0;x<longitudVector;x++)
	{
		var idNodoAMarcar=vectorCaminoBMas[x]
		var nodoAMarcar=document.getElementById(idNodoAMarcar);
		if(nodoAMarcar!=undefined)
		{	
			nodoAMarcar.style.backgroundColor='#D1DFDE';
		}	
	}
	vectorCaminoBMas.length=0;
	var divExplicacionBusqueda=document.getElementById("explicacionBusqueda");
	if(divExplicacionBusqueda && divExplicacionBusqueda.lastChild)
	{
		divExplicacionBusqueda.removeChild(divExplicacionBusqueda.lastChild);
	}
}

/*FUNCION QUE MUESTRA LA CREACION DEL ARBOL EN FUNCION DEL ORDEN QUE LLEGA COMO PARAMETRO CREANDO UN ARBOL VACIO PREPARADO PARA PODER EMPEZAR A INSERTAR, BORRAR Y BUSCAR ELEMENTOS*/
function crearArbolBMas(orden,maxElementos)
{
	vectorNumeracionBMas=new Array();//vector utilizado para almacenar los numeros de nodos a reutilizar
	contadorNumeroNodo=0;
	/*seteo la variable global que representa el ancho total de un nodo*/
	anchoTotalNodo=(anchoElemento*maxElementos)+(anchoPuntero*(maxElementos+1));
	/*creo el div que me representa el nodo raiz*/
	var divNodo=document.createElement('div');
	divNodo.id='N00';
	divNodo.style.position='relative';
	divNodo.style.zIndex=contadorNumeroNodo;//utilizo el zindex solo para guardar el numero de nodo	
	divNodo.style.width=anchoTotalNodo+170;
	/*creo el div que me representa el conjunto de elmentos de la raiz*/
	var divElementos=document.createElement('div');
	divElementos.id="E00";
	divNodo.appendChild(divElementos);
	/*creo los divs que representan los punteros y los elementos*/
	for(var x=0;x<=maxElementos-1;x++)
	{
		var divPuntero=document.createElement('div');
		divPuntero.id='P00'+x;
		divPuntero.style.width=anchoPuntero;
		divPuntero.style.height=30;
		divPuntero.className='puntero';	
		divPuntero.style.position='relative';
		divPuntero.style.cssFloat='left';
		divElementos.appendChild(divPuntero);
		var elementoNuevo=document.createElement('div');
		elementoNuevo.className="elemento";
		elementoNuevo.id='00'+x;
		elementoNuevo.style.width=anchoElemento;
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
	divPuntero.id='P00'+x;
	divPuntero.style.width=anchoPuntero;
	divPuntero.style.height=30;
	divPuntero.className='puntero';	
	divPuntero.style.position='relative';
	divPuntero.style.cssFloat='left';
	divElementos.appendChild(divPuntero);
	var contenedor=document.getElementById('contenedor');
	contenedor.style.width=(anchoTotalNodo*3)+500;
	contenedor.appendChild(divNodo);
	var movimientoArbol=(2*anchoTotalNodo)+(2*anchoElemento);
	$('#N00').animate({top:0, left:movimientoArbol},1250,function(){//rotulo raiz con numero Nodo 0
																	contexto.beginPath();
																	contexto.fillStyle= "green";
																	contexto.font="bold 11px Arial";
																	var posicionNodo=position(divNodo);
																	var container=document.getElementById("contenedor");
																	var posicionContenedor=position(container);
																	var coordenadaXNodo=parseFloat(posicionNodo.left)-parseFloat(posicionContenedor.left)-50;
																	var coordenadaYNodo=parseFloat(posicionNodo.top)-parseFloat(posicionContenedor.top)+15;		
																	contexto.fillText(" Nodo 0",coordenadaXNodo,coordenadaYNodo);
																	contadorNumeroNodo++;
																	ejecutarProximaAnimacionBMas();});	
}

/*FUNCION QUE DIBUJA LOS ENLACES ENTRE LOS NODOS DEL ULTIMO NIVEL POR TRATARSE DE UN ARBOLB+ */
function dibujarEnlaceEntreNodosUltimoNivel(divNodo,posicionContenedor)
{
	if(divNodo.previousSibling.previousSibling==undefined)
	{
		var idNodo=divNodo.id;
		var numeroNodoLimite=parseInt(idNodo.substr(2,idNodo.length-2));
		if(numeroNodoLimite==0)
		{
			var posicionComienzoLista=position(divNodo);
			var origenComienzoX=parseFloat(posicionComienzoLista.left)-parseFloat(posicionContenedor.left)-distanciaEntreRamas;
			var origenComienzoY=parseFloat(posicionComienzoLista.top)-parseFloat(posicionContenedor.top)+15;
			contexto.moveTo(origenComienzoX,origenComienzoY);
			var destinoComienzoX=parseFloat(posicionComienzoLista.left)-parseFloat(posicionContenedor.left);
			var destinoCominezoY=parseFloat(posicionComienzoLista.top)-parseFloat(posicionContenedor.top)+15;
			contexto.lineTo(destinoComienzoX,destinoCominezoY);
			contexto.moveTo(destinoComienzoX,destinoCominezoY);
			contexto.lineTo(destinoComienzoX-5,destinoCominezoY-5);
			contexto.moveTo(destinoComienzoX,destinoCominezoY);
			contexto.lineTo(destinoComienzoX-5,destinoCominezoY+5);
			contexto.stroke();
		}
	}
	if(divNodo.nextSibling!=undefined)
	{
		var divHermanoDerecho=divNodo.nextSibling;
		var posicionOrigen=position(divNodo);
		var coordenadaOrigenX=parseFloat(posicionOrigen.left)-parseFloat(posicionContenedor.left)+anchoTotalNodo;
		var coordenadaOrigenY=parseFloat(posicionOrigen.top)-parseFloat(posicionContenedor.top)+15;
		contexto.moveTo(coordenadaOrigenX,coordenadaOrigenY);
		var posicionDestino=position(divHermanoDerecho);
		var coordenadaDestinoX=parseFloat(posicionDestino.left)-parseFloat(posicionContenedor.left);
		var coordenadaDestinoY=parseFloat(posicionDestino.top)-parseFloat(posicionContenedor.top)+15;
		contexto.lineTo(coordenadaDestinoX,coordenadaDestinoY);
		contexto.moveTo(coordenadaDestinoX,coordenadaDestinoY);
		contexto.lineTo(coordenadaDestinoX-5,coordenadaDestinoY-5);
		contexto.moveTo(coordenadaDestinoX,coordenadaDestinoY);
		contexto.lineTo(coordenadaDestinoX-5,coordenadaDestinoY+5);
		contexto.stroke();
	}else
	{
		var divPadre=divNodo.parentNode;
		var fin=false;
		while((divPadre.id != "N00")&&(fin==false))
		{
			if(divPadre.nextSibling!=undefined)
			{
			 	var divHermanoDerechoPadre=divPadre.nextSibling;
				var idHijoIzquierdoHermanoDerecho=obtenerHijoMasIzquierdodelArbolBMas(divHermanoDerechoPadre);
				var divHermanoDerecho=document.getElementById(idHijoIzquierdoHermanoDerecho);
				var posicionOrigen=position(divNodo);
				var coordenadaOrigenX=parseFloat(posicionOrigen.left)-parseFloat(posicionContenedor.left)+anchoTotalNodo;
				var coordenadaOrigenY=parseFloat(posicionOrigen.top)-parseFloat(posicionContenedor.top)+15;
				contexto.moveTo(coordenadaOrigenX,coordenadaOrigenY);
				var posicionDestino=position(divHermanoDerecho);
				var coordenadaDestinoX=parseFloat(posicionDestino.left)-parseFloat(posicionContenedor.left);
				var coordenadaDestinoY=parseFloat(posicionDestino.top)-parseFloat(posicionContenedor.top)+15;
				contexto.lineTo(coordenadaDestinoX,coordenadaDestinoY);
				contexto.moveTo(coordenadaDestinoX,coordenadaDestinoY);
				contexto.lineTo(coordenadaDestinoX-5,coordenadaDestinoY-5);
				contexto.moveTo(coordenadaDestinoX,coordenadaDestinoY);
				contexto.lineTo(coordenadaDestinoX-5,coordenadaDestinoY+5);
				contexto.stroke();
			}
			if(divPadre.parentNode.id!="N00")
			{
				divPadre=divPadre.parentNode;
			}else
			{
				fin=true;
			}
		}
	}
}

/*FUNCION RECURSIVA QUE OBTIENE EL NODO MAS EXTREMO IZQUIERDO DEL NODO QUE LLEGA COMO PARAMETRO*/
function obtenerHijoMasIzquierdodelArbolBMas(hijoIzquierdo)
{
	if(hijoIzquierdo.childNodes.length > 1)
	{
		id=obtenerHijoMasIzquierdodelArbolBMas(hijoIzquierdo.firstChild.nextSibling);
		return id;
	}else
	{
		return hijoIzquierdo.id;
	}
}

/*FUNCION QUE ROTULA A LOS NODOS DEL ARBOL CON EL NUEMRO QUE LE CORRESPONDE*/
function rotularNodoBMas(divPadre,posicionContenedor)
{
	var idNodoPadre=divPadre.id;
	contexto.fillStyle= "green";
	contexto.font="bold 11px Arial";
	if(idNodoPadre=="N00")
	{
		var posicionNodo=position(divPadre);
		var coordenadaXNodo=parseFloat(posicionNodo.left)-parseFloat(posicionContenedor.left)-20;
		var coordenadaYNodo=parseFloat(posicionNodo.top)-parseFloat(posicionContenedor.top)+10;		
		contexto.fillText("N"+divPadre.style.zIndex,coordenadaXNodo,coordenadaYNodo);
	}
	for(var x=0;x<divPadre.childNodes.length;x++)
	{
		var hijo=divPadre.childNodes[x];
		if(hijo.nodeType === 1 && hijo.id && hijo.id.indexOf("N") === 0)
		{
			var posicionNodo=position(hijo);
			var coordenadaXNodo=parseFloat(posicionNodo.left)-parseFloat(posicionContenedor.left)-20;
			var coordenadaYNodo=parseFloat(posicionNodo.top)-parseFloat(posicionContenedor.top)+10;			
			contexto.fillText("N"+hijo.style.zIndex,coordenadaXNodo,coordenadaYNodo);
		}
	}
}

/*FUNCION QUE DIBUJA LAS LINEAS ENTRE LOS NODOS UTILIZANDO LA ETIQUETA CANVAS HTML5*/
function dibujarEnlaceEntreNodosBMas(divPadre,posicionContenedor)
{
	if((divPadre.childNodes.length-1) <= ordenGlobal)
	{
			var divElementos=divPadre.firstChild;
			var puntero=divElementos.firstChild;
			var hijo=divPadre.firstChild.nextSibling;
			for(var x=1;x<=divPadre.childNodes.length-1;x++)
			{
					if(!puntero || !hijo) break;
					var posicionPuntero=position(puntero);
					var posicionHijo=position(hijo);
					var coordenadaXPuntero=parseFloat(posicionPuntero.left)-parseFloat(posicionContenedor.left);
					var coordenadaYPuntero=parseFloat(posicionPuntero.top)-parseFloat(posicionContenedor.top)+30;
					contexto.moveTo(coordenadaXPuntero,coordenadaYPuntero);
	  				var coordenadaXHijo=parseFloat(posicionHijo.left)-parseFloat(posicionContenedor.left)+(parseFloat((anchoTotalNodo/2)));
					var coordenadaYHijo=parseFloat(posicionHijo.top)-parseFloat(posicionContenedor.top);
					contexto.lineTo(coordenadaXHijo,coordenadaYHijo);
					contexto.stroke();
					if(puntero.nextSibling != undefined)
					{
						puntero=puntero.nextSibling.nextSibling;
					}
					if(hijo.nextSibling!=undefined)
					{
						hijo=hijo.nextSibling;
					}
			}
	}else
	{
			var divElementos=divPadre.firstChild;
			var puntero=divElementos.firstChild;
			var hijo=divPadre.firstChild.nextSibling;
			for(var x=1;x<=divPadre.childNodes.length-2;x++)
			{
					if(!puntero || !hijo) break;
					var posicionPuntero=position(puntero);
					var posicionHijo=position(hijo);
					var coordenadaXPuntero=parseFloat(posicionPuntero.left)-parseFloat(posicionContenedor.left);
					var coordenadaYPuntero=parseFloat(posicionPuntero.top)-parseFloat(posicionContenedor.top)+30;
					contexto.moveTo(coordenadaXPuntero,coordenadaYPuntero);
	  				var coordenadaXHijo=parseFloat(posicionHijo.left)-parseFloat(posicionContenedor.left)+parseFloat((anchoTotalNodo/2));
					var coordenadaYHijo=parseFloat(posicionHijo.top)-parseFloat(posicionContenedor.top);
					contexto.lineTo(coordenadaXHijo,coordenadaYHijo);
					contexto.stroke();
					if(puntero.nextSibling != undefined)
					{
						puntero=puntero.nextSibling.nextSibling;
					}
					if(hijo.nextSibling!=undefined)
					{
						hijo=hijo.nextSibling;
					}
			}
	}
}

/*FUNCION QUE DIBUJA LAS LINEAS ENTRE LOS NODOS UTILIZANDO CANVAS HTML5*/
function dibujarEnlacesBMas()
{
	ajustarTamanioCanvas(divCanvas);
	var container=document.getElementById("contenedor");
	var posicionContenedor=position(container);
	contexto.beginPath();
	$("#contenedor").find("div").each(function(i){
			var idActual=$(this).attr("id");
			var primerPos=idActual[0];
			if(primerPos=="N")
			{
				var divPadre=document.getElementById(idActual);
				rotularNodoBMas(divPadre,posicionContenedor);
				if(divPadre.childNodes.length > 1)
				{
					dibujarEnlaceEntreNodosBMas(divPadre,posicionContenedor);	
				}else
				{
					dibujarEnlaceEntreNodosUltimoNivel(divPadre,posicionContenedor);	
				}
			}
     })
	contexto.closePath();
	habilitarBotonesBMas();
	ejecutarProximaAnimacionBMas();
}

/*FUNCION QUE HACE EL EFECTO DE TITILACION CUANDO SE QUIERE INSERTAR UN ELEMENTO QUE YA EXISTE EN EL ARBOL*/
function marcarElementoExistenteBMas(altura,nodo,posicion){
	 var idElementoExistente=""+altura+nodo+posicion;
	 $("#"+idElementoExistente+"").effect("pulsate",{times:5},500,ejecutarProximaAnimacionBMas);
}

/*FUNCION QUE MUEVE A LA DERECHA UN NODO EN FUNCION DEL ANCHO DE SU HERMANO IZQUIERDO*/
function corrimientoADerechaBMas(idDivNuevoNodoDerecho)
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
				var movimiento=calcularMovimientoEnFuncionAHijosIzquierdos(idDivACorrer);
				divACorrer.style.left=movimiento;
			}
			divACorrer=divACorrer.nextSibling;
		}
	}
}

/*FUNCION QUE RETORNA LA CANTIDAD DE NODOS HOJAS QUE CUELGAN DEL NODO QUE LLEGA COMO PARAMETRO*/
function calcularCantidadHijosRamaBMas(rama)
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
					amount = 1;
					cantidadHijos=cantidadHijos +1;
				}
			}
        });
	return cantidadHijos;
}

/*FUNCION MUY IMPORTANTE!!!! QUE RECIBE UN NODO Y CENTRA SUS HIJOS EN FUNCION A EL. ESTA FUNCION ES UTILIZADA PARA RENDERIZAR EL ARBOL*/
function centrarHijosEnFuncionAPadreBMas(idNodoPadre)
{
	var padre=document.getElementById(idNodoPadre);
	var cantidadHijos=calcularCantidadHijosRamaBMas(padre);
	var ancho=(cantidadHijos * anchoTotalNodo)+((cantidadHijos-1)*distanciaEntreNodos);
	var medio=parseFloat(ancho / 2);
	var posicionHijoMasIzquierdo=medio*(-1);
	//me quedo con el nodo del extremo mas izquierdo del arbol
	var extremoIzquierdo=padre.firstChild.nextSibling;
	while(extremoIzquierdo.childNodes.length > 1)
	{
		extremoIzquierdo=extremoIzquierdo.firstChild.nextSibling;
	}
	var hijoIzquierdo=padre.firstChild.nextSibling;
	//me quedo con la posicion real del nodo mas extremo del arbol
	var posExtremoIzquierdo=position(hijoIzquierdo);
	var leftExtremoIzquierdo=posExtremoIzquierdo.left;
	//me quedo con la posicion real del primer hijo del padre
	var posHijoIzquierdo=position(hijoIzquierdo);
	var leftHijoIzquierdo=posHijoIzquierdo.left;
	//calculo la distancia entre ambos nodos
	var distancia=leftHijoIzquierdo-leftExtremoIzquierdo;
	//acomodo los hijos
	posicionHijoMasIzquierdo=posicionHijoMasIzquierdo+distancia+(anchoTotalNodo/2);
	hijoIzquierdo.style.left=posicionHijoMasIzquierdo;
	corrimientoADerechaBMas(hijoIzquierdo.id);
}

function destruirArbolBMas()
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
	borrarEnlacesBMas();
	ejecutarProximaAnimacionBMas();
}
