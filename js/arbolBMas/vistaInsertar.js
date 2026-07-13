function insertarSinOverFlowBMas(altura,nodo,posicion,elemento)
{
	/*me quedo con el div donde hay que insertar el elementos*/
	var idInsercion=""+altura+nodo+posicion;
	var divInsercion=document.getElementById(idInsercion);
	if(divInsercion.hasChildNodes())
	{
		ordenarNodoBMas(altura,nodo,elemento);
	}else
	{
		divInsercion.appendChild(document.createTextNode(elemento));
	}
	var idNodoMensaje="N"+altura+nodo;
	var nodoMensaje=document.getElementById(idNodoMensaje);
	var numeroNodoMensaje=nodoMensaje.style.zIndex;
	var mensaje="- Inserci\u00f3n  elemento "+elemento+" en el nodo "+numeroNodoMensaje;
	mostrarMensajeOperacionBMas(mensaje);
}

/*FUNCION QUE ORDENA LOS ELEMENTOS DENTRO DE UN NODO (OBVIAMENTE ORDEN MENOR A MAYOR)*/
function ordenarNodoBMas(altura,pos,elemento)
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

function deshabilitarBotonesBMas()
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

function habilitarBotonesBMas()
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

/*FUNCION QUE INSERTA EL ULTIMO ELEMENTO QUE PRODUCE OVERFLOW HACIENDO TITILAR TODO EL NODO QUE ENTRA EN OVERFLOW*/
function insertarConOverflowBMas(altura,nodo,posicion,elemento)
{
	deshabilitarBotonesBMas();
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
	ordenarNodoBMas(altura,nodo,elemento);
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
	efectoTitilacionBMas(idNodoAInsertar);
}
