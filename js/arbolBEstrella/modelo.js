document.write("<script type='text/javascript' src='js/controladorArbolBEstrella.js'></script>");
var minElementos;
var maxElementos;//variable que se setea en funcion del orden que selecciona el usuario
var dosTercios;//variable que representa los dos tercios llenos que debe cumplir cada nodo en la fusion de 2 a 3
var tresCuartos;//variable que representa los cuatro tercios llenos que debe cumplir cada nodo en la fusion de 3 a 4
var politica;

function NodoBEstrella(){
	var me=this;
	me.elementos=new Array();
	me.hijos=new Array();
	TreeHelpers.mixin(me);
	
	me.setearValoresEstrella=function(orden,poli)
	{
		ordenGlobal=orden;
		maxElementos=orden-1;
		minElementos=parseInt(((orden*2)-1)/3)-1;
		dosTercios=parseInt(((orden*2)-1)/3);
		if(orden!=4)
		{
			tresCuartos=parseInt((orden*3)/4);
		}else
		{
			tresCuartos=2;
		}
		politica=poli;
		mensaje="- Se creo el \u00e1rbol B* con un orden "+orden+" y pol\u00edtica "+politica;
		encolarOperacion("crearArbolEstrella("+orden+","+maxElementos+")");	
		ejecutarAnimacion();
		encolarOperacion("mostrarMensajeOperacionEstrella('"+mensaje+"')");
	}
	
	me.buscarElemento = function (elemento){ 
		if(me.elementos.indexOf(elemento)!=-1){//existe elemento en el nodo esto hay que implementarlo a mano porque no funca en IE7
			return me.elementos.indexOf(elemento)+"E";//retorno la posicion del elemento en el nodo
		}else
			{
				if(me.hijos.length == 0){//el nodo no tiene hijos
				    posicionABuscar=me.buscarPosicionDeElemento(elemento);
					return "elementos["+posicionABuscar+"]";//no existe el elemento devolver la posicion de insercion
				}else{
						posicionABuscar=me.buscarPosicionDeElemento(elemento);
						if (me.hijos.length >= posicionABuscar){
							return "hijos["+ posicionABuscar+"]."+ me.hijos[posicionABuscar].buscarElemento(elemento);
						}else
						{
							return "elementos["+posicionABuscar+"]";
						}
					}
			}
	}//fin de buscarElemento

	me.borrarElementoDeVector=function(vector,posicion)
	{
		eval(vector+".splice("+posicion+",1)");
	}//fin de borrarElementoDeVector

	me.obtenerMenorRamaDerecha=function(ramaDerecha)
	{
		if(eval(ramaDerecha+".hijos").length == 0)
		{
			elemento=eval(ramaDerecha+".elementos["+0+"]");
			return elemento;
		}else
		{
			me.obtenerMenorRamaDerecha(ramaDerecha+".hijos[0]");
		}
	}//fin de obtenerMenorRamaDerecha

	me.destruirArbolActual=function ()
	{
		arbol=null;
		encolarOperacionEstrella("destruirArbolEstrella()");
		ejecutarAnimacionEstrella();
	}

	// Load extensions dynamically to support modular files
	for (var i = 0; i < NodoBEstrella.extensions.length; i++) {
		NodoBEstrella.extensions[i](me);
	}
}

NodoBEstrella.extensions = [];
