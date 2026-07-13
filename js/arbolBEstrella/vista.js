document.write("<script type='text/javascript' src='js/jquery-1.3.2.min.js'></script>");
document.write("<script type='text/javascript' src='js/jquery-ui-1.7.2.custom.min.js'></script>");

/*FUNCION QUE HACE EL EFECTO DE TITILACION CUANDO SE QUIERE INSERTAR UN ELEMENTO QUE YA EXISTE EN EL ARBOL*/
function marcarElementoExistenteEstrella(altura,nodo,posicion){
	 var idElementoExistente=""+altura+nodo+posicion;
	 $("#"+idElementoExistente+"").effect("pulsate",{times:5},500,ejecutarProximaAnimacion);
}

// Mappings to shared helper functions in helperArbol.js
var borrarEnlacesEstrella = sharedBorrarEnlaces;
function mostrarMensajeOperacionEstrella(mensaje) { sharedMostrarMensajeOperacion(mensaje, ejecutarProximaAnimacionEstrella); }
function efectoTitilacionEstrella(idNodoATitilar) { sharedEfectoTitilacion(idNodoATitilar, ejecutarProximaAnimacionEstrella); }
function decrementarAlturaEstrella(nodo) { sharedDecrementarAltura(nodo, decrementarAlturaEstrella); }
function modificarAlturaHijosRaizEstrella(nodo) { sharedModificarAlturaHijosRaiz(nodo, modificarAlturaHijosRaizEstrella); }
var calcularAnchoADerechoRamaEstrella = sharedCalcularAnchoADerechoRama;
var calcularAnchoAIzquierdoRamaEstrella = sharedCalcularAnchoAIzquierdoRama;
function moverArbolParaScrollEstrella() { sharedMoverArbolParaScroll(obtenerHijoMasIzquierdodelArbolEstrella, dibujarEnlacesEstrella); }
function moverArbolParaScrollEstrellaSinEnlaces() { sharedMoverArbolParaScroll(obtenerHijoMasIzquierdodelArbolEstrella); }

/*FUNCION QUE ROTULA A LOS NODOS DEL ARBOL CON EL NUEMRO QUE LE CORRESPONDE*/
function rotularNodoEstrella(divPadre,posicionContenedor)
{
	var idNodoPadre=divPadre.id;
	contexto.fillStyle= "green";
	contexto.font="bold 11px Arial";
	if(idNodoPadre=="N00")
	{
		var posicionNodo=position(divPadre);
		var coordenadaXNodo=parseFloat(posicionNodo.left)-parseFloat(posicionContenedor.left)-20;
		var coordenadaYNodo=parseFloat(posicionNodo.top)-parseFloat(posicionContenedor.top)+15;		
		contexto.fillText("N"+divPadre.style.zIndex,coordenadaXNodo,coordenadaYNodo);
	}
	for(var x=0;x<divPadre.childNodes.length;x++)
	{
		var hijo=divPadre.childNodes[x];
		if(hijo.nodeType === 1 && hijo.id && hijo.id.indexOf("N") === 0)
		{
			var posicionNodo=position(hijo);
			var coordenadaXNodo=parseFloat(posicionNodo.left)-parseFloat(posicionContenedor.left)-20;
			var coordenadaYNodo=parseFloat(posicionNodo.top)-parseFloat(posicionContenedor.top)+15;			
			contexto.fillText("N"+hijo.style.zIndex,coordenadaXNodo,coordenadaYNodo);
		}
	}
}

/*FUNCION QUE DIBUJA LAS LINEAS ENTRE LOS NODOS UTILIZANDO LA ETIQUETA CANVAS HTML5*/
function dibujarEnlaceEntreNodosEstrella(divPadre,posicionContenedor)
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
function dibujarEnlacesEstrella()
{
	ajustarTamanioCanvas(divCanvas);
	var container=document.getElementById("contenedor");
	var posicionContenedor=positionEstrella(container);
	contexto.beginPath();
	$("#contenedor").find("div").each(function(i){
			var idActual=$(this).attr("id");
			var primerPos=idActual[0];
			if(primerPos=="N")
			{
				var divPadre=document.getElementById(idActual);
				rotularNodoEstrella(divPadre,posicionContenedor);
				if(divPadre.childNodes.length > 1)
				{
					dibujarEnlaceEntreNodosEstrella(divPadre,posicionContenedor);	
				}
			}
     })
	contexto.closePath();
	ejecutarProximaAnimacionEstrella();	
}

/*FUNCION QUE MARCA EL CAMINO HACIA UN ELEMENTO CAMBIANDO DE COLOR CADA ELEMENTO E INDICANDO SI SE MUEVE A DERECHA O IZQUIERDA EN FUNCION DE SI EL ELEMENTO ES MAYOR O MENOS AL ELEMENTO EN QUE SE ENCUENTRA EN UN MOMENTO DADO LA BUSQUEDA*/
function marcarCaminoBusquedaEstrella(elemento,ultimoElemento,existeElemento)
{
	for(var x=0;x<vectorCamino.length;x++)
	{
		var idNodoAMarcar=vectorCamino[x];
		var nodoAMarcar=document.getElementById(idNodoAMarcar);
		if(nodoAMarcar!=undefined)
		{
			if(nodoAMarcar.hasChildNodes())
			{
					if(nodoAMarcar.firstChild.nodeValue==elemento)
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
	ejecutarProximaAnimacionEstrella();
}

/*FUNCION QUE VUELVE EL ARBOL AL ESTADO ANTERIOR A REALIZAR UNA BUSQUEDA, RESETENADO LOS COLORES Y ELIMINANDO LAS EXPLICACIONES INCORPORADAS EN FUNCION MARCARCAMINODEBUSQUEDA*/
function rollBackEstrella()
{
	var longitudVector=vectorCamino.length;
	for(var x=0;x<longitudVector;x++)
	{
		var idNodoAMarcar=vectorCamino[x]
		var nodoAMarcar=document.getElementById(idNodoAMarcar);
		if(nodoAMarcar!=undefined)
		{	
			nodoAMarcar.style.backgroundColor='#D1DFDE';
		}	
	}
	vectorCamino.length=0;
	var divExplicacionBusqueda=document.getElementById("explicacionBusqueda");
	if(divExplicacionBusqueda && divExplicacionBusqueda.lastChild)
	{
		divExplicacionBusqueda.removeChild(divExplicacionBusqueda.lastChild);
	}
}

function destruirArbolEstrella()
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
	borrarEnlacesEstrella();
	ejecutarProximaAnimacionEstrella();
}

/*FUNCION QUE MUEBRA LA CREACION DEL ARBOL EN FUNCION DEL ORDEN QUE LLEGA COMO PARAMETRO CREANDO UN ARBOL VACIO PREPARADO PARA PODER EMPEZAR A INSERTAR, BORRAR Y BUSCAR ELEMENTOS*/
function crearArbolEstrella(orden,maxElementos)
{
	vectorNumeracionEstrella=new Array();
	contadorNumeroNodo=0;
	anchoTotalNodo=(anchoElemento*maxElementos)+(anchoPuntero*(maxElementos+1));
	var divNodo=document.createElement('div');
	divNodo.id='N00';
	divNodo.style.position='relative';
	divNodo.style.zIndex="0";
	divNodo.style.width=anchoTotalNodo+170;
	var divElementos=document.createElement('div');
	divElementos.id="E00";
	divNodo.appendChild(divElementos);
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
	$('#N00').animate({top:0, left:movimientoArbol},1250,function(){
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
																 	ejecutarProximaAnimacionEstrella();});	
}

function obtenerHijoMasIzquierdodelArbolEstrella(hijoIzquierdo)
{
	if(hijoIzquierdo.childNodes.length > 1)
	{
		id=obtenerHijoMasIzquierdodelArbolEstrella(hijoIzquierdo.firstChild.nextSibling);
		return id;
	}else
	{
		return hijoIzquierdo.id;
	}
}
