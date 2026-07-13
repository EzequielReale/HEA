document.write("<script type='text/javascript' src='js/controladorArbolBMas.js'></script>");
var minElementos;
var maxElementos; //variable que se setea en funcion del orden que selecciona el usuario
var politica;

function NodoBMas(){
	var me=this;
	me.elementos=new Array();
	me.hijos=new Array();
	TreeHelpers.mixin(me);
	
	me.setearValoresBMas=function(orden, poli)
	{
		ordenGlobal=orden;
		maxElementos=orden-1;
		minElementos=parseInt((orden/2)-1);
		politica=poli;
		mensaje="- Se creo el \u00e1rbol B+ con un orden "+orden+" y pol\u00edtica "+politica;
		encolarOperacionBMas("crearArbolBMas("+orden+","+maxElementos+")");	
		ejecutarAnimacionBMas();
		encolarOperacionBMas("mostrarMensajeOperacion('"+mensaje+"')");
	}
	
	me.buscarElemento = function (elemento,expresionBusqueda){ 
			if((eval(expresionBusqueda+".hijos").length==0)&&(eval(expresionBusqueda+".elementos").indexOf(elemento)!=-1))
			{
				return eval(expresionBusqueda+".elementos").indexOf(elemento)+"E";
			}else
			{
				posicionABuscar=eval(expresionBusqueda+".buscarPosicionDeElemento("+elemento+")")
				if(eval(expresionBusqueda+".hijos").length==0)
				{
					return "elementos["+posicionABuscar+"]"; 
				}else
				{
					if(eval(expresionBusqueda+".hijos").length >= posicionABuscar)
					{
						return "hijos["+ posicionABuscar+"]."+ me.buscarElemento(elemento,expresionBusqueda+".hijos["+posicionABuscar+"]");
					}else
					{
						return "elementos["+posicionABuscar+"]";
					}
				}
			}
	}//fin de buscarElemento
	
	me.buscarElementoRedistribucion = function (elemento){ 
		if(me.elementos.indexOf(elemento)!=-1){
			return me.elementos.indexOf(elemento)+"E";
		}else
		{
				if(me.hijos.length == 0){//el nodo no tiene hijos
					var posicionABuscar=me.buscarPosicionDeElemento(elemento);
					return "elementos["+posicionABuscar+"]";
				}else{
						var posicionABuscar=me.buscarPosicionDeElemento(elemento);
						if (me.hijos.length >= posicionABuscar){
							return "hijos["+ posicionABuscar+"]."+ me.hijos[posicionABuscar].buscarElemento(elemento);
						}else
						{
							return "elementos["+posicionABuscar+"]";
						}
					}
		}
	}//fin de buscarElementoRedistribucion
	
	me.buscarElementoEnArbol = function (elemento)
	{ 
	   if(me.elementos.length != 0 )
	   {
				var expresion=me.buscarElemento(elemento,"me");
				if(expresion[expresion.length-1]=="E")
				{
					expresion="me."+expresion;
					expresionCompleta=expresion.substring(0,expresion.length-3)+".elementos["+expresion[expresion.length-2]+"]";
				}else
				{
					expresionCompleta="me."+expresion;
					expresion="me."+expresion.substring(0,expresion.length-3);
				}
		  		var alturaGrafico=me.calcularAlturaParaGrafico(expresionCompleta);
		 		if(expresion[expresion.length-1]!="E")
		 		{ //no existe el elemento en el arbol
			   		existeElemento=false;
			   		var divBusqueda=document.getElementById("explicacionBusqueda");
					$("#explicacionBusqueda").removeClass("explicacionBusquedaPositiva");
                    $("#explicacionBusqueda").addClass("explicacionBusquedaNegativa");
					divBusqueda.appendChild(document.createTextNode("Elemento no encontrado"));
					if(eval(expresionCompleta)==undefined)
			   		{
						ultimaPosicion=parseInt(expresionCompleta.substr(expresionCompleta.length-2,1))-1;
					 	expresionUltimoElemento=expresionCompleta.substr(0,expresionCompleta.length-2)+ultimaPosicion+"]";
					 	ultimoElementoABuscar=eval(expresionUltimoElemento);
			   		}else
		 			{
			 			ultimoElementoABuscar=eval(expresionCompleta);
		 			}
		  		}else
		  		{
					ultimoElementoABuscar=eval(expresionCompleta);
					existeElemento=true;
					var divBusqueda=document.getElementById("explicacionBusqueda");
					$("#explicacionBusqueda").removeClass("explicacionBusquedaNegativa");
                    $("#explicacionBusqueda").addClass("explicacionBusquedaPositiva");
					divBusqueda.appendChild(document.createTextNode("Elemento encontrado"));
				}
				corrimientoElementos=0;
				corrimientoExpresion=11;
				for(h=0;h<=alturaGrafico;h++)
				{
		  			if(h==0)
					{
						expresionParcial="me.elementos[1]";
					}else
					{
						expresionParcial=expresionCompleta.substring(0,corrimientoExpresion)+".elementos[1]";
						corrimientoExpresion=corrimientoExpresion+9;
					}
				     if(alturaGrafico==0)
					 {
						 cantidadElementosNodo=expresionCompleta.substr(expresionCompleta.length-2,1);
					 }else
					 {
						 if(h!=alturaGrafico)
						 {
						 	corrimientoElementos=corrimientoElementos+9;
						 }else
						 {
							 corrimientoElementos=corrimientoElementos+13;
						 }
						 cantidadElementosNodo=expresionCompleta.substr(corrimientoElementos,1);
					 }
					 if( h >= 2)
					 {
						posicionPadre=expresionParcial.substr(expresionParcial.length-24,1);
					  }else
					  {
						  posicionPadre=0;
					  }
					  altura=h;
					 var nodoGrafico=me.calcularNodoParaGrafico(expresionParcial,altura,posicionPadre);
					 
					 for(j=0;j<=parseInt(cantidadElementosNodo);j++)
					 {
							var posicionNodo=""+h+nodoGrafico+j;
							vectorCaminoBMas.push(posicionNodo);
					 }
				}
				encolarOperacion("marcarCaminoBusquedaBMas("+elemento+","+ultimoElementoABuscar+","+existeElemento+")");
				ejecutarAnimacionBMas();
	   }else
	   {
		   arbolLimpio=true;
		   alert("El \u00e1rbol no tiene elementos");
		}
	}

	me.borrarElementoDeVector=function(vector,posicion)
	{
		eval(vector+".splice("+posicion+",1)");
	}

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
	}
     
	me.destruirArbolActual=function ()
	{
		arbol=null;
		encolarOperacionBMas("destruirArbolBMas()");
		ejecutarAnimacionBMas();
		habilitarPoliticas();
	}
	
	for (var i = 0; i < NodoBMas.extensions.length; i++) {
		NodoBMas.extensions[i](me);
	}
}
NodoBMas.extensions = [];
