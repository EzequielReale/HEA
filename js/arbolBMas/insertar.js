NodoBMas.extensions.push(function(me) {
	me.insertarElemento = function (elemento){ 
		var expresion=me.buscarElemento(elemento,"me");
		if(expresion[expresion.length-1]=="E"){
			expresion="me."+expresion;
			expresionCompleta=expresion.substring(0,expresion.length-3)+".elementos["+expresion[expresion.length-2]+"]";
			//calculo la altura donde se encuentra el elemento en el grafico
			alturaGrafico=me.calcularAlturaParaGrafico(expresionCompleta);
			//calculo el nodo donde se encuentra el elemento en el grafico
			var posicionPadre=expresion.substr(expresion.length-14,1);//posicion del nodo padre  que apunta al hijo actual
			nodoGrafico=me.calcularNodoParaGrafico(expresionCompleta,alturaGrafico,posicionPadre);
			//calculo la posicion dentro del nodo donde se encuentra el elemento
			posicionElementoGrafico=expresion[expresion.length-2];
			encolarOperacionBMas("marcarElementoExistente("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+");");
			ejecutarAnimacionBMas();
			mensaje="- Ha intentado insertar el elemento "+elemento+" el cual ya existe en el \u00e1rbol";
			encolarOperacionBMas("mostrarMensajeOperacion('"+mensaje+"')");
		}else{	
				 expresionCompleta="me."+expresion;
				 expresion="me."+expresion.substring(0,expresion.length-3);//me quedo con la cadena cortada hasta elementos
				 me.insertoElemento(elemento,expresion,expresionCompleta,"normal");
			  }	
	}//fin de insertarElemento
	
	me.insertoElemento = function (elemento,expresion,expresionCompleta,vueltaProceso){ 
		var longitudNodo=eval(expresion).length;
		//calculo la altura del arbol donde se va a insertar el nuevo elemento para poder graficar
		var alturaGrafico=me.calcularAlturaParaGrafico(expresionCompleta);
		if(alturaGrafico < 4)//PRECONDICION SE INSERTA HASTA LA ALTURA 4 DEL ARBOL
		{
			//calculo el numero de nodo donde se va a insertar el nuevo elemento para poder graficar
			if(alturaGrafico < 2)
			{
				var posicionPadre=0;
			}else
			{
				var posicionPadre=parseInt(expresion.substr(expresion.length-21,1));//posicion del nodo padre  que apunta al hijo actual
			}
			var nodoGrafico=me.calcularNodoParaGrafico(expresionCompleta,alturaGrafico,posicionPadre);
			//calculo la posicion dentro del nodo donde se va a insertar el nuevo elemento para poder graficar
			var posicionElementoGrafico=me.calcularPosicionElementoGrafico(expresionCompleta);
			if( longitudNodo < maxElementos)
			{ //hay lugar en el nodo para insertar en elemento;
			  eval(expresion).push(elemento);
			  eval(expresion).sort(function(a,b){return a-b;});
			  if(vueltaProceso=="normal")//inserto el elemento en el grafico si no viene de la recursion
			  {
				   encolarOperacionBMas("insertarSinOverFlowBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+");");
				   ejecutarAnimacionBMas();
			  }
			}else
			{
				eval(expresion).push(elemento);
				eval(expresion).sort(function(a,b){return a-b;});
				//me quedo con la posicion del elemento a promocionar
				var tieneHijos = (eval(expresion.substring(0, expresion.length - 9) + "hijos").length != 0);
				posicionAPromocionar = tieneHijos ? Math.floor((eval(expresion).length - 1) / 2) : Math.floor(eval(expresion).length / 2);
				//me quedo con el elemento que se promociona
				elementoAPromocionar=eval(expresion+"[posicionAPromocionar]");
				hijosNodoActual=expresion.substr(0,expresion.length-10);	
				//creo los dos vectores que me representan la division
				var nodoIzquierdo=new NodoB();
				var nodoDerecho=new NodoB();
				//distribuyo los elementos menores al elemento a promocionar al nodo izquierdo
				for(var i=0;i<=eval(expresion).length-1;i++)
				{
					if(eval(expresion+"[i]") < elementoAPromocionar)
					{
					    nodoIzquierdo.elementos[i]=eval(expresion+"[i]");
					}
				}
				/*distribuyo los elementos mayores al elemento a promocionar al nodo derecho y si es un nodo terminal tambien el 
				elemento que promociona por tratarse de un arbol B+*/
				contadorRepeticion=0;
				for(var i=0;i<=eval(expresion).length-1;i++)
				{
					if(eval(expresion+"[i]") > elementoAPromocionar)
					{
						nodoDerecho.elementos[contadorRepeticion]=eval(expresion+"[i]");	
						contadorRepeticion++;
					}else
					{
						    if((eval(hijosNodoActual+".hijos").length==0)&&(eval(expresion+"[i]") == elementoAPromocionar))
							{//es un nodo hoja hago la copia del elemento a promocionar
								nodoDerecho.elementos[contadorRepeticion]=eval(expresion+"[i]");	
								contadorRepeticion++;
							}
					}
				}
				if(expresion=="me.elementos")//es la raiz del arbol
				{
					//en el caso que el nodo a dividir tenga hijos los reubico en los nuevos nodos creados por la division
					if( me.hijos.length != 0)
					{
							posicionDerecha=0;
							for(var i=0;i<=eval(expresion).length;i++)
							{
								if(i <= posicionAPromocionar)
								{
					    			nodoIzquierdo.hijos[i]=me.hijos[i];
								}else
								{
									nodoDerecho.hijos[posicionDerecha]=me.hijos[i];
									posicionDerecha++;
								}
							}
					}	
					me.elementos[0]=elementoAPromocionar;
					me.elementos.length=1;
					me.hijos[0]=nodoIzquierdo;
					me.hijos[1]=nodoDerecho;
					me.hijos.length=2;
					if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
					{
					 	//deshabilito los botones mientras se este realizando la animacion
						deshabilitarBotones();
						encolarOperacionBMas("insertarConOverflowBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
						ejecutarAnimacionBMas();
						encolarOperacionBMas("partirRaizBMas("+elementoAPromocionar+")");
					}else
					{
						deshabilitarBotones();
						encolarOperacionBMas("insertarConOverflowBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
						encolarOperacionBMas("partirRaizBMas("+elementoAPromocionar+")");
					}
				}else//no es la raiz del arbol
				{
					//en el caso que el nodo a dividir tenga hijos los reubico en los nuevos nodos creados por la division
					if(parseInt(eval(hijosNodoActual+".hijos").length) != 0)
					{
							posicionDerecha=0;
							for(var i=0;i<=eval(expresion).length;i++)
							{
								if(i <= posicionAPromocionar)
								{
					    			nodoIzquierdo.hijos[i]=eval(hijosNodoActual+".hijos["+i+"]");
								}else
								{
									nodoDerecho.hijos[posicionDerecha]=eval(hijosNodoActual+".hijos["+i+"]");
									posicionDerecha++;
								}
							}
					}	
					//me quedo con la expresion que me representa al nodo padre
					nodoPadre=expresion.substr(0,expresion.length-19);
					if(nodoPadre=="me")//me quedo con la altura del nodo padre
					{
						 //me quedo con la altura del nodo padre
					 	alturaNodoPadre=0;
					}else
					{
						alturaNodoPadre=expresion.substr(expresion.length-21,1);
					}
					//corto expresion para moverme en altura en el arbol
					expresionRecursiva=expresion.substr(0,expresion.length-19)+".elementos";
					//representa los hijos del padre del nodo que estoy parado "me.hijos"
					expresionHijosNodoPadre=expresion.substr(0,expresion.length-13);
			    	//posicion del nodo padre  que apunta al hijo actual
					posicionNodoPadre=parseInt(expresion.substr(expresion.length-12,1));
					//incremento la posicion del nodo padre asi linkeo el hermano derecho
					proximaPosicionNodoPadre=posicionNodoPadre+1;
					var expresionCompleta=expresion.substr(0,expresionCompleta.length-22)+".elementos["+posicionNodoPadre+"]";
					if( parseInt(posicionNodoPadre) == parseInt(eval(expresionHijosNodoPadre+".length-1")))//nodo a dividir el mas derecho
					{
						eval(expresionHijosNodoPadre+"["+posicionNodoPadre+"]=nodoIzquierdo");
						eval(expresionHijosNodoPadre+"["+proximaPosicionNodoPadre+"]=nodoDerecho");
						if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
						{
							deshabilitarBotones();
							encolarOperacionBMas("insertarConOverflowBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
							ejecutarAnimacionBMas();
							encolarOperacionBMas("partirNodoBMas("+alturaGrafico+','+nodoGrafico+','+posicionAPromocionar+','+elementoAPromocionar+','+alturaNodoPadre+",'"+vueltaProceso+"')");
						}else
						{
							deshabilitarBotones();
							encolarOperacionBMas("insertarConOverflowBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
							encolarOperacionBMas("partirNodoBMas("+alturaGrafico+','+nodoGrafico+','+posicionAPromocionar+','+elementoAPromocionar+','+alturaNodoPadre+",'"+vueltaProceso+"')");
						}
					}else
					{
						//tengo que hacer un corrimiento del vector de hijos del nodo padre del nodo actual
						//me quedo con todos los hijos del nodo padre del nodo que esta dividiendo
						vectorAuxiliar=new Array();
						vectorOriginal=new Array();
						vectorOriginal=eval(expresionHijosNodoPadre);
						me.copiarVector(vectorOriginal,vectorAuxiliar);
						//reemplazo las posiciones del nodo padre para que apunten a los nuevos vectores creados por la division
						//me quedo con la posicion desde donde comienzo a hacer el linkeo
						posicionInicio=parseInt(posicionNodoPadre)+2;
						//me quedo con la posicion de fin del linkeo
						posicionFin=eval(expresionHijosNodoPadre).length;
						for(i=posicionInicio;i<=posicionFin;i++)
						{
							r=i-1;
							eval(expresionHijosNodoPadre+"["+i+"]=vectorAuxiliar["+r+"]");
						}
						eval(expresionHijosNodoPadre+"["+posicionNodoPadre+"]=nodoIzquierdo");
						eval(expresionHijosNodoPadre+"["+proximaPosicionNodoPadre+"]=nodoDerecho");
						if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
						{
							deshabilitarBotones();
							encolarOperacionBMas("insertarConOverflowBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
							ejecutarAnimacionBMas();
							encolarOperacionBMas("partirNodoBMas("+alturaGrafico+','+nodoGrafico+','+posicionAPromocionar+','+elementoAPromocionar+','+alturaNodoPadre+",'"+vueltaProceso+"')");
						}else
						{
							deshabilitarBotones();
							encolarOperacionBMas("insertarConOverflowBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
							encolarOperacionBMas("partirNodoBMas("+alturaGrafico+','+nodoGrafico+','+posicionAPromocionar+','+elementoAPromocionar+','+alturaNodoPadre+",'"+vueltaProceso+"')");
						}		
					}
					me.insertoElemento(elementoAPromocionar,expresionRecursiva,expresionCompleta,"recursion");
				}
			}//fin del else
		}else
		{
			alert("Una sesi\u00f3n de aprendizaje permite hacer inserciones hasta la altura 4, puede reiniciar el \u00e1rbol y seguir con otra sesi\u00f3n");
		}
	}//fin de insertoElemento
});
