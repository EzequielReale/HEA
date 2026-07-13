document.write("<script type='text/javascript' src='js/controladorArbolB.js'></script>");
var minElementos;
var maxElementos; //variable que se setea en funcion del orden que selecciona el usuario
var politica;

function NodoB(){
	var me=this;
	me.elementos=new Array();
	me.hijos=new Array();
	TreeHelpers.mixin(me);
	me.setearValores=function(orden, poli)
	{
		ordenGlobal=orden;
		maxElementos=orden-1;
		minElementos=parseInt((orden/2)-1);
		politica=poli;
		mensaje="- Se creo el \u00e1rbol B con un orden "+orden+" y pol\u00edtica "+politica;
		encolarOperacion("crearArbol("+orden+","+maxElementos+")");	
		ejecutarAnimacion();
		encolarOperacion("mostrarMensajeOperacion('"+mensaje+"')");	
	}
	
	me.buscarElemento = function (elemento){ 
		if(me.elementos.indexOf(elemento)!=-1){//existe elemento en el nodo esto hay que implementarlo a mano porque no funca en IE7
			return me.elementos.indexOf(elemento)+"E";//retorno la posicion del elemento en el nodo
		}else
			{
				if(me.hijos.length == 0){//el nodo no tiene hijos
					var posicionABuscar=me.buscarPosicionDeElemento(elemento);
					return "elementos["+posicionABuscar+"]";//no existe el elemento devolver la posicion de insercion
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
		
	}//fin de buscarElemento

	me.buscarElementoEnArbol = function (elemento)
	{ 
	   if(me.elementos.length != 0 )
	   {
		
				var expresion=me.buscarElemento(elemento);
				if(expresion[expresion.length-1]=="E")
				{
					expresion="me."+expresion;
					expresionCompleta=expresion.substring(0,expresion.length-3)+".elementos["+expresion[expresion.length-2]+"]";
				}else
				{
					expresionCompleta="me."+expresion;
					expresion="me."+expresion.substring(0,expresion.length-3);//me quedo con la cadena cortada hasta elementos
				}
		  		var alturaGrafico=me.calcularAlturaParaGrafico(expresionCompleta);
		 		//me quedo con el ultimo elemento en la secuencia de busqueda en el caso que no exista el elemento a buscar en el arbol
		 		if(expresion[expresion.length-1]!="E")
		 		{ //no existe el elemento en el arbol
			   		existeElemento=false;
			   		if(eval(expresionCompleta)==undefined)//el elemento a buscar es mayor a todos los elementos del nodo
			   		{
						ultimaPosicion=parseInt(expresionCompleta.substr(expresionCompleta.length-2,1))-1;
					 	expresionUltimoElemento=expresionCompleta.substr(0,expresionCompleta.length-2)+ultimaPosicion+"]";
					 	ultimoElementoABuscar=eval(expresionUltimoElemento);
			   		}else
		 			{
			 			ultimoElementoABuscar=eval(expresionCompleta);
		 			}
					var divBusqueda=document.getElementById("explicacionBusqueda");
					$("#explicacionBusqueda").removeClass("explicacionBusquedaPositiva");
                    $("#explicacionBusqueda").addClass("explicacionBusquedaNegativa");
					divBusqueda.appendChild(document.createTextNode("Elemento no encontrado"));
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
				for(var h=0;h<=alturaGrafico;h++)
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
					 for(var j=0;j<=parseInt(cantidadElementosNodo);j++)
					 {
							var posicionNodo=""+h+nodoGrafico+j;
							vectorCamino.push(posicionNodo);
					 }
				}
				encolarOperacion("marcarCaminoBusqueda("+elemento+","+ultimoElementoABuscar+","+existeElemento+")");
				ejecutarAnimacion();
	   }else
	   {
		   arbolLimpio=true;
		   alert("El \u00e1rbol no tiene elementos");
		}
	}//fin de buscarElementoEnArbol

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
			elemento=me.obtenerMenorRamaDerecha(ramaDerecha+".hijos[0]");
			return elemento;
		}
	}//fin de obtenerMenorRamaDerecha

	me.destruirArbolActual=function ()
	{
		arbol=null;
		encolarOperacion("destruirArbol()");
		ejecutarAnimacion();
	}

	for (var i = 0; i < NodoB.extensions.length; i++) {
		NodoB.extensions[i](me);
	}
}
NodoB.extensions = [];
