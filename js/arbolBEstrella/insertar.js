NodoBEstrella.extensions.push(function(me) {
	me.insertarElemento = function (elemento,politica){ 
		var expresion=me.buscarElemento(elemento);
		if(expresion[expresion.length-1]=="E"){
			expresion="me."+expresion;
			expresionCompleta=expresion.substring(0,expresion.length-3)+".elementos["+expresion[expresion.length-2]+"]";
			//calculo la altura donde se encuentra el elemento en el grafico
			var alturaGrafico=me.calcularAlturaParaGrafico(expresionCompleta);
			//calculo el nodo donde se encuentra el elemento en el grafico
			var posicionPadre=expresion.substr(expresion.length-14,1);//posicion del nodo padre  que apunta al hijo actual
			var nodoGrafico=me.calcularNodoParaGrafico(expresionCompleta,alturaGrafico,posicionPadre);
			//calculo la posicion dentro del nodo donde se encuentra el elemento
			var posicionElementoGrafico=expresion[expresion.length-2];
			encolarOperacion("marcarElementoExistenteEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+");");
			ejecutarAnimacionEstrella();
			mensaje="- Ha intentado insertar el elemento "+elemento+" el cual ya existe en el \u00e1rbol";
			encolarOperacion("mostrarMensajeOperacionEstrella('"+mensaje+"')");
		}else{	
			expresionCompleta="me."+expresion;
			expresion="me."+expresion.substring(0,expresion.length-3);//me quedo con la cadena cortada hasta elementos
			me.insertoElemento(elemento,expresion,expresionCompleta,"normal",politica);
		}	
	}//fin de insertarElemento
	
	me.insertoElemento = function (elemento,expresion,expresionCompleta,vueltaProceso,politica)
	{ 
		longitudNodo=eval(expresion).length;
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
				if(vueltaProceso=="normal")
				{
				   encolarOperacion("insertarSinOverFlowEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+","+"'vueltaNormal'"+");");
				   ejecutarAnimacionEstrella();
				}else
				{
					encolarOperacion("insertarSinOverFlowEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+","+"'vueltaRecursion'"+");");
				}
			  	
			}else
			{
				if(expresion=="me.elementos")//es la raiz del arbol es un caso especial
				{
					//inserto elemento en el nodo
					eval(expresion).push(elemento);
					//ordeno el vector
					eval(expresion).sort(function(a,b){return a-b;});
					//me quedo con la posicion del elemento a promocionar
					posicionAPromocionar=parseInt(eval(expresion).length/2);
					//me quedo con el elemento que se promociona
					elementoAPromocionar=eval(expresion+"[posicionAPromocionar]");
					hijosNodoActual=expresion.substr(0,expresion.length-10);	
					//creo los dos vectores que me representan la division
					var nodoIzquierdo=new NodoBEstrella();
					var nodoDerecho=new NodoBEstrella();
					//distribuyo los elementos menores al elemento a promocionar al nodo izquierdo
					for(var i=0;i<=eval(expresion).length-1;i++)
					{
						if(eval(expresion+"[i]") < elementoAPromocionar)
						{
					    	nodoIzquierdo.elementos[i]=eval(expresion+"[i]");
						}
					}
					//distribuyo los elementos mayores al elemento a promocionar al nodo derecho
					contadorRepeticion=0;
					for(var i=0;i<=eval(expresion).length-1;i++)
					{
						if(eval(expresion+"[i]") > elementoAPromocionar)
						{
							nodoDerecho.elementos[contadorRepeticion]=eval(expresion+"[i]");	
							contadorRepeticion++;
						}
					}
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
						deshabilitarBotonesEstrella();
						encolarOperacion("insertarConOverflowEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
						ejecutarAnimacionEstrella();
						encolarOperacion("partirRaizEstrella("+elementoAPromocionar+")");
					}else
					{
						deshabilitarBotonesEstrella();
						encolarOperacion("insertarConOverflowEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
						encolarOperacion("partirRaizEstrella("+elementoAPromocionar+")");
					}

				}//fin de si es la raiz del arbol
				else
				{
					//me quedo con el nodo donde se encuentra el elemento a insertar
					nodo=expresionCompleta.substr(0,expresionCompleta.length-13);
		        	//me quedo con el padre del nodo donde esta el elemento a insertar
					padre=expresionCompleta.substr(0,expresionCompleta.length-22);
					//me quedo con el numero de nodo del nodo a insertar el elemento
					numeroNodo=expresionCompleta.substr(expresionCompleta.length-15,1);
					if(parseInt(numeroNodo)==0)//es el nodo de mas a la izquierda
					{
						//me quedo con la posicion del hermano adyacente derecho
						posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
						//me quedo con el nodo hermano adyacente derecho
						nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
						//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
						posIntermedia=parseInt(numeroNodo);
						//pregunto si el hermano adyacente derecho puede cederme un elemento
						if(eval(nodoDerecho+".elementos").length < maxElementos)//puede cederme
						{
							//inserto el elemento
							eval(nodo+".elementos").push(elemento);
							//ordeno el nodo
							eval(nodo+".elementos").sort(function(a,b){return a-b;});
							//me quedo con el elemento mas grande del nodo donde inserte
							posicionMaxima=eval(nodo+".elementos").length-1;
							elementoMaximo=eval(nodo+".elementos["+posicionMaxima+"]");
							/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas chicos del nodo hermano*/
							if(eval(nodo+".hijos").length !=0)
							{
								var posicionHijoRota=posicionMaxima+1;
								hijosRotacion=nodo+".hijos["+posicionHijoRota+"]";
								eval(nodoDerecho+".hijos").unshift(eval(hijosRotacion));
								//elimino los hijos que pasaron 
								me.borrarElementoDeVector(nodo+".hijos",posicionHijoRota);
							}
							//guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del nodo en over
							elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
							//reemplazo el elemento del padre por el elemento mas grande del nodo en over
							eval(padre+".elementos["+posIntermedia+"]="+elementoMaximo);
							//borro el elemento que sube a la raiz
							vectorElementos=nodo+".elementos";
							me.borrarElementoDeVector(vectorElementos,posicionMaxima);
							//paso el elemento que se encontraba en el padre como minimo del hermano derecho
							eval(nodoDerecho+".elementos").unshift(elementoAuxiliar);
							if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
							{
					 			//deshabilito los botones mientras se este realizando la animacion
								deshabilitarBotonesEstrella();
								encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
								ejecutarAnimacionEstrella();
								encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
							}else
							{
								//deshabilito los botones mientras se este realizando la animacion
								deshabilitarBotonesEstrella();
								encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
								encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
							}
						}
						else
						{
							/*el hermano derecho esta completo debo fusionar los dos nodos completo y hacer tres  2/3 llenos*/
							//guardo el elemento del nodo padre
							elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
							/*inserto el elemento en el nodo donde se produce overflow*/
							eval(expresion).push(elemento);
							eval(expresion).sort(function(a,b){return a-b;});
							if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
							{
					 			//deshabilito los botones mientras se este realizando la animacion
								deshabilitarBotonesEstrella();
								encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
								ejecutarAnimacionEstrella();
								encolarOperacion("deDosAtresConHermanoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
							}else
							{
								//deshabilito los botones mientras se este realizando la animacion
								deshabilitarBotonesEstrella();
								encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
								encolarOperacion("deDosAtresConHermanoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
							}
							/*llamo a la funcion que me fusiona creando de dos nodos tres 2/3 partes llenos*/
							me.deDosATres(nodo,nodoDerecho,padre,posIntermedia,numeroNodo,expresion,expresionCompleta,politica,"fusionADerecha");
						}
					}else
					{
						if( parseInt(numeroNodo) == eval(padre+".hijos.length-1") )//es el nodo de mas a la derecha
						{
							//me quedo con la posicion del hermano adyacente izquierdo
							posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
							//me quedo con el nodo hermano adyacente izquierdo
							nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
							//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
							posIntermedia=parseInt(numeroNodo)-1;
							//pregunto si el hermano adyacente izquierdo puede cederme un elemento
							if(eval(nodoIzquierdo+".elementos").length < maxElementos)//puede cederme
							{
								//inserto el elemento en el nodo
								eval(nodo+".elementos").push(elemento);
								eval(nodo+".elementos").sort(function(a,b){return a-b;});
								//me quedo con el elemento minimo del nodo donde se inserta que pasara al padre
								elementoMinimo=eval(nodo+".elementos[0]");
								//guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del nodoIzq
								elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
								/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas grandes del nodo donde
								se esta borrando*/
								posicionHijoRota=0;
								if(eval(nodo+".hijos").length !=0)
								{
									hijosRotacion=nodo+".hijos["+posicionHijoRota+"]";
									eval(nodoIzquierdo+".hijos").push(eval(hijosRotacion));
									//elimino los hijos que pasaron 
									me.borrarElementoDeVector(nodo+".hijos",posicionHijoRota);
								}
								//paso el elemento minimo del nodo a insertar al padre
								eval(padre+".elementos["+posIntermedia+"]="+elementoMinimo);
								//borro el elemento que sube a la raiz
								vectorElementos=nodo+".elementos";
								me.borrarElementoDeVector(vectorElementos,0);
								//paso el elemento que estaba en el padre como maximo del hermano izquierdo
								eval(nodoIzquierdo+".elementos").push(elementoAuxiliar);
								if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
								{
					 				//deshabilito los botones mientras se este realizando la animacion
									deshabilitarBotonesEstrella();
									encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
									ejecutarAnimacionEstrella();
									encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
								}else
								{
									//deshabilito los botones mientras se este realizando la animacion
									deshabilitarBotonesEstrella();
									encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
									encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
								}
							}else
							{
								/*el hermano izquierdo esta completo debo fusionar los dos nodos completo y hacer tres  2/3 llenos*/
								/*inserto el elemento en el nodo donde se produce overflow*/
								eval(expresion).push(elemento);
								/*ordeno el nodo*/
								eval(expresion).sort(function(a,b){return a-b;});
								//guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del nodoIzq
								elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
								if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
								{
					 				//deshabilito los botones mientras se este realizando la animacion
									deshabilitarBotonesEstrella();
									encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
									ejecutarAnimacionEstrella();
									encolarOperacion("deDosAtresConHermanoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
								}else
								{
									//deshabilito los botones mientras se este realizando la animacion
									deshabilitarBotonesEstrella();
									encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
									encolarOperacion("deDosAtresConHermanoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
								}
								/*llamo a la funcion que me fusiona creando de dos nodos tres 2/3 partes llenos*/
								me.deDosATres(nodo,nodoIzquierdo,padre,posIntermedia,numeroNodo,expresion,expresionCompleta,politica,"fusionAIzquierda");
							}
						}else
						{
							/*al ser un nodo intermedio debo preguntar por la politica elegida*/
							if(politica=="derecha")
							{
								//me quedo con la posicion del hermano adyacente derecho
								posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
								//me quedo con el nodo hermano adyacente derecho
								nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
								//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
								posIntermedia=parseInt(numeroNodo);
								//pregunto si el hermano adyacente derecho puede cederme un elemento
				    			if(eval(nodoDerecho+".elementos").length < maxElementos)//puede cederme
								{
									//inserto el elemento
									eval(nodo+".elementos").push(elemento);
									//ordeno el nodo
									eval(nodo+".elementos").sort(function(a,b){return a-b;});
									//me quedo con the element mas grande del nodo donde inserte
									posicionMaxima=eval(nodo+".elementos").length-1;
									elementoMaximo=eval(nodo+".elementos["+posicionMaxima+"]");
									/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas grande del nodo donde
									se esta borrando*/
									if(eval(nodo+".hijos").length !=0)
									{
										hijosRotacion=nodo+".hijos["+posicionMaxima+"]";
										eval(nodoDerecho+".hijos").unshift(eval(hijosRotacion));
										//elimino los hijos que pasaron 
										me.borrarElementoDeVector(nodo+".hijos",posicionMaxima);
									}
									//guardo el elemento del nodo padre que sera reemplazado por el elemento mas chico del nodoDer
									elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
									//reemplazo el elemento del padre por el elemento que se iba a insertar en el nodo
									eval(padre+".elementos["+posIntermedia+"]="+elementoMaximo);
									//borro el elemento que sube a la raiz
									vectorElementos=nodo+".elementos";
									me.borrarElementoDeVector(vectorElementos,posicionMaxima);
									//paso el elemento que se encontraba en el padre como minimo del hermano derecho
									eval(nodoDerecho+".elementos").unshift(elementoAuxiliar);
									if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
									{
					 					//deshabilito los botones mientras se este realizando la animacion
										deshabilitarBotonesEstrella();
										encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
										ejecutarAnimacionEstrella();
										encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
									}else
									{
										//deshabilito los botones mientras se este realizando la animacion
										deshabilitarBotonesEstrella();
										encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
										encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
									}
								}
								else
								{
									/*el hermano derecho esta completo debo fusionar los dos nodos completo y hacer tres  2/3 llenos*/
							   		elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
							   		/*inserto el elemento en el nodo donde se produce overflow*/
									eval(expresion).push(elemento);
									/*ordeno el nodo*/
									eval(expresion).sort(function(a,b){return a-b;});
									if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
									{
					 					//deshabilito los botones mientras se este realizando la animacion
										deshabilitarBotonesEstrella();
										encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
										ejecutarAnimacionEstrella();
										encolarOperacion("deDosAtresConHermanoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
									}else
									{
										//deshabilito los botones mientras se este realizando la animacion
										deshabilitarBotonesEstrella();
										encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
										encolarOperacion("deDosAtresConHermanoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
									}
									/*llamo a la funcion que me fusiona creando de dos nodos tres 2/3 partes llenos*/
									me.deDosATres(nodo,nodoDerecho,padre,posIntermedia,numeroNodo,expresion,expresionCompleta,politica,"fusionADerecha");
							   }		
							}else
							{
								if(politica=="izquierda")
								{
									//me quedo con la posicion del hermano adyacente izquierdo
									posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
									//me quedo con el nodo hermano adyacente izquierdo
									nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
									//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
									posIntermedia=parseInt(numeroNodo)-1;
									//pregunto si el hermano adyacente izquierdo puede cederme un elemento
									if(eval(nodoIzquierdo+".elementos").length < maxElementos)//puede cederme
									{
										//inserto el elemento en el nodo
										eval(nodo+".elementos").push(elemento);
										eval(nodo+".elementos").sort(function(a,b){return a-b;});
										//me quedo con el elemento minimo del nodo donde se inserta que pasara al padre
										elementoMinimo=eval(nodo+".elementos[0]");
										//guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del nodoIzq
										elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
										/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas chicos del nodo donde
										se esta borrando*/
										posicionHijoRota=0;
										if(eval(nodo+".hijos").length !=0)
										{
											hijosRotacion=nodo+".hijos["+posicionHijoRota+"]";
											eval(nodo+".hijos").push(eval(hijosRotacion));
											//elimino los hijos que pasaron 
											me.borrarElementoDeVector(nodo+".hijos",posicionHijoRota);
										}
										//paso el elemento minimo del nodo a insertar al padre
										eval(padre+".elementos["+posIntermedia+"]="+elementoMinimo);
										//borro el elemento que sube a la raiz
										vectorElementos=nodo+".elementos";
										me.borrarElementoDeVector(vectorElementos,0);
										//paso el elemento que estaba en el padre como maximo del hermano izquierdo
										eval(nodoIzquierdo+".elementos").push(elementoAuxiliar);
										if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
										{
					 						//deshabilito los botones mientras se este realizando la animacion
											deshabilitarBotonesEstrella();
											encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
											ejecutarAnimacionEstrella();
											encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
										}else
										{
											//deshabilito los botones mientras se este realizando la animacion
											deshabilitarBotonesEstrella();
											encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
											encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
										}
									}else
									{
										/*el hermano izquierdo esta completo debo fusionar los dos nodos completo y hacer tres  2/3 llenos*/
										/*inserto el elemento en el nodo donde se produce overflow*/
										eval(expresion).push(elemento);
										/*ordeno el nodo*/
										eval(expresion).sort(function(a,b){return a-b;});
										//guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del nodoIzq
										elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
										if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
										{
					 						//deshabilito los botones mientras se este realizando la animacion
											deshabilitarBotonesEstrella();
											encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
											ejecutarAnimacionEstrella();
											encolarOperacion("deDosAtresConHermanoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
										}else
										{
											//deshabilito los botones mientras se este realizando la animacion
											deshabilitarBotonesEstrella();
											encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
											encolarOperacion("deDosAtresConHermanoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
										}
										/*llamo a la funcion que me fusiona creando de dos nodos tres 2/3 partes llenos*/
										me.deDosATres(nodo,nodoIzquierdo,padre,posIntermedia,numeroNodo,expresion,expresionCompleta,politica,"fusionAIzquierda");
									}
								}else
								{
									if(politica=="izquierdaODer")
									{
										//me quedo con la posicion del hermano adyacente izquierdo
										posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
										//me quedo con el nodo hermano adyacente izquierdo
										nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
										//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
										posIntermedia=parseInt(numeroNodo)-1;
										//pregunto si el hermano adyacente izquierdo puede cederme un elemento
										if(eval(nodoIzquierdo+".elementos").length < maxElementos)//puede cederme
										{
											//inserto el elemento en el nodo
											eval(nodo+".elementos").push(elemento);
											eval(nodo+".elementos").sort(function(a,b){return a-b;});
											//me quedo con el elemento minimo del nodo donde se inserta que pasara al padre
											elementoMinimo=eval(nodo+".elementos[0]");
											//guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del nodoIzq
											elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
											/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas chicos del nodo donde
										se esta borrando*/
											posicionHijoRota=0;
											if(eval(nodo+".hijos").length !=0)
											{
												hijosRotacion=nodo+".hijos["+posicionHijoRota+"]";
												eval(nodo+".hijos").push(eval(hijosRotacion));
												//elimino los hijos que pasaron 
												me.borrarElementoDeVector(nodo+".hijos",posicionHijoRota);
											}
											//paso el elemento minimo del nodo a insertar al padre
											eval(padre+".elementos["+posIntermedia+"]="+elementoMinimo);
											//borro el elemento que sube a la raiz
											vectorElementos=nodo+".elementos";
											me.borrarElementoDeVector(vectorElementos,0);
											//paso el elemento que estaba en el padre como maximo del hermano izquierdo
											eval(nodoIzquierdo+".elementos").push(elementoAuxiliar);
											if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
											{
					 							//deshabilito los botones mientras se este realizando la animacion
												deshabilitarBotonesEstrella();
												encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
												ejecutarAnimacionEstrella();
												encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											}else
											{
												//deshabilito los botones mientras se este realizando la animacion
												deshabilitarBotonesEstrella();
												encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
												encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											}
										}else
										{
											//me quedo con la posicion del hermano adyacente derecho
											posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
											//me quedo con el nodo hermano adyacente derecho
											nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
											//pregunto si el hermano adyacente derecho puede cederme un elemento
				    						if(eval(nodoDerecho+".elementos").length < maxElementos)//puede cederme
											{
												//inserto el elemento
												eval(nodo+".elementos").push(elemento);
												//ordeno el nodo
												eval(nodo+".elementos").sort(function(a,b){return a-b;});
												//me quedo con el elemento mas grande del nodo donde inserte
												posicionMaxima=eval(nodo+".elementos").length-1;
												elementoMaximo=eval(nodo+".elementos["+posicionMaxima+"]");
												/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas grande del nodo donde se esta borrando*/
												if(eval(nodo+".hijos").length !=0)
												{
													hijosRotacion=nodo+".hijos["+posicionMaxima+"]";
													eval(nodoDerecho+".hijos").unshift(eval(hijosRotacion));
													//elimino los hijos que pasaron 
													me.borrarElementoDeVector(nodo+".hijos",posicionMaxima);
												}
												//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
												posIntermedia=parseInt(numeroNodo);
												/*guardo el elemento del nodo padre que sera reemplazado por el elemento mas chico del nodoDer*/
												elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
												//reemplazo el elemento del padre por el elemento que se iba a insertar en el nodo
												eval(padre+".elementos["+posIntermedia+"]="+elementoMaximo);
												//borro el elemento que sube a la raiz
												vectorElementos=nodo+".elementos";
												me.borrarElementoDeVector(vectorElementos,posicionMaxima);
												//paso el elemento que se encontraba en el padre como minimo del hermano derecho
												eval(nodoDerecho+".elementos").unshift(elementoAuxiliar);
												if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
												{
					 								//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
													encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
													ejecutarAnimacionEstrella();
													encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												}else
												{
													//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
													encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
													encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												}
											}
											else
											{
												/*el hermano izquierdo esta completo y el derecho tambien debo fusionar el nodo con el izquierdo y hacer tres  2/3 llenos*/
												/*inserto el elemento en el nodo donde se produce overflow*/
												eval(expresion).push(elemento);
												/*ordeno el nodo*/
												eval(expresion).sort(function(a,b){return a-b;});
												//guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del nodoIzq
												elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
												if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
												{
					 								//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
													encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
													ejecutarAnimacionEstrella();
													encolarOperacion("deDosAtresConHermanoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												}else
												{
													//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
													encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
													encolarOperacion("deDosAtresConHermanoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												}
												/*llamo a la funcion que me fusiona creando de dos nodos tres 2/3 partes llenos*/
												me.deDosATres(nodo,nodoIzquierdo,padre,posIntermedia,numeroNodo,expresion,expresionCompleta,politica,"fusionAIzquierda");
											}
										}
									}else
									{
										if(politica=="derOIzq")
										{
											//me quedo con la posicion del hermano adyacente derecho
											posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
											//me quedo con el nodo hermano adyacente derecho
											nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
											//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
											posIntermedia=parseInt(numeroNodo);
											//pregunto si el hermano adyacente derecho puede cederme un elemento
				    						if(eval(nodoDerecho+".elementos").length < maxElementos)//puede cederme
											{
												//inserto el elemento
												eval(nodo+".elementos").push(elemento);
												//ordeno el nodo
												eval(nodo+".elementos").sort(function(a,b){return a-b;});
												//me quedo con el elemento mas grande del nodo donde inserte
												posicionMaxima=eval(nodo+".elementos").length-1;
												elementoMaximo=eval(nodo+".elementos["+posicionMaxima+"]");
							                	/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas grande del nodo donde se esta borrando*/
												if(eval(nodo+".hijos").length !=0)
												{
													hijosRotacion=nodo+".hijos["+posicionMaxima+"]";
													eval(nodoDerecho+".hijos").unshift(eval(hijosRotacion));
													//elimino los hijos que pasaron 
													me.borrarElementoDeVector(nodo+".hijos",posicionMaxima);
												}
												/*guardo el elemento del nodo padre que sera reemplazado por el elemento mas chico del nodoDer*/
												elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
												//reemplazo el elemento del padre por el elemento que se iba a insertar en el nodo
												eval(padre+".elementos["+posIntermedia+"]="+elementoMaximo);
												//borro el elemento que sube a la raiz
												vectorElementos=nodo+".elementos";
												me.borrarElementoDeVector(vectorElementos,posicionMaxima);
												//paso el elemento que se encontraba en el padre como minimo del hermano derecho
												eval(nodoDerecho+".elementos").unshift(elementoAuxiliar);
												if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
												{
					 								//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
													encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
													ejecutarAnimacionEstrella();
													encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												}else
												{
													//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
													encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
													encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												}
											}
											else
											{
												//me quedo con la posicion del hermano adyacente izquierdo
												posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
												//me quedo con el nodo hermano adyacente izquierdo
												nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
												//pregunto si el hermano adyacente izquierdo puede cederme un elemento
												if(eval(nodoIzquierdo+".elementos").length < maxElementos)//puede cederme
												{
													//inserto el elemento en el nodo
													eval(nodo+".elementos").push(elemento);
													eval(nodo+".elementos").sort(function(a,b){return a-b;});
													//me quedo con el elemento minimo del nodo donde se inserta que pasara al padre
													elementoMinimo=eval(nodo+".elementos[0]");
													/*me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos*/
													posIntermedia=parseInt(numeroNodo)-1;
													/*guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del nodoIzq*/
													elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
													/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas chicos del nodo donde se esta borrando*/
													posicionHijoRota=0;
													if(eval(nodo+".hijos").length !=0)
													{
														hijosRotacion=nodo+".hijos["+posicionHijoRota+"]";
														eval(nodo+".hijos").push(eval(hijosRotacion));
														//elimino los hijos que pasaron 
														me.borrarElementoDeVector(nodo+".hijos",posicionHijoRota);
													}			
													//paso el elemento minimo del nodo a insertar al padre
													eval(padre+".elementos["+posIntermedia+"]="+elementoMinimo);
													//borro el elemento que sube a la raiz
													vectorElementos=nodo+".elementos";
													me.borrarElementoDeVector(vectorElementos,0);
													//paso el elemento que estaba en el padre como maximo del hermano izquierdo
													eval(nodoIzquierdo+".elementos").push(elementoAuxiliar);
													if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
													{
					 									//deshabilito los botones mientras se este realizando la animacion
														deshabilitarBotonesEstrella();
														encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
														ejecutarAnimacionEstrella();
														encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													}else
													{
														//deshabilito los botones mientras se este realizando la animacion
														deshabilitarBotonesEstrella();
														encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
														encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													}
												}else
												{
													/*el hermano izquierdo esta completo y el derecho tambien debo fusionar el nodo con el derecho y hacer tres  2/3 llenos*/
													/*inserto el elemento en el nodo donde se produce overflow*/
													elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
													eval(expresion).push(elemento);
													/*ordeno el nodo*/
													eval(expresion).sort(function(a,b){return a-b;});
													if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
													{
					 									//deshabilito los botones mientras se este realizando la animacion
														deshabilitarBotonesEstrella();
														encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
														ejecutarAnimacionEstrella();
														encolarOperacion("deDosAtresConHermanoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													}else
													{
														//deshabilito los botones mientras se este realizando la animacion
														deshabilitarBotonesEstrella();
														encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
														encolarOperacion("deDosAtresConHermanoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													}
													/*llamo a la funcion que me fusiona creando de dos nodos tres 2/3 partes llenos*/
													me.deDosATres(nodo,nodoDerecho,padre,posIntermedia,numeroNodo,expresion,expresionCompleta,politica,"fusionADerecha");
												}
											}
										}else
										{
											/*POLITICA IZQUIERDA Y DERECHA*/
											//me quedo con la posicion del hermano adyacente izquierdo
											posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
											//me quedo con el nodo hermano adyacente izquierdo
											nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
											//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
											posIntermedia=parseInt(numeroNodo)-1;
											//pregunto si el hermano adyacente izquierdo puede cederme un elemento
											if(eval(nodoIzquierdo+".elementos").length < maxElementos)//puede cederme
											{
												//inserto el elemento en el nodo
												eval(nodo+".elementos").push(elemento);
												eval(nodo+".elementos").sort(function(a,b){return a-b;});
												//me quedo con el elemento minimo del nodo donde se inserta que pasara al padre
												elementoMinimo=eval(nodo+".elementos[0]");
												/*guardo el elemento del nodo padre que sera reemplazado por el elemento mas grande del  nodoIzq*/
												elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
												/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas chicos del nodo donde se esta borrando*/
												posicionHijoRota=0;
												if(eval(nodo+".hijos").length !=0)
												{
													hijosRotacion=nodo+".hijos["+posicionHijoRota+"]";
													eval(nodo+".hijos").push(eval(hijosRotacion));
													//elimino los hijos que pasaron 
													me.borrarElementoDeVector(nodo+".hijos",posicionHijoRota);
												}
												//paso el elemento minimo del nodo a insertar al padre
												eval(padre+".elementos["+posIntermedia+"]="+elementoMinimo);
												//borro el elemento que sube a la raiz
												vectorElementos=nodo+".elementos";
												me.borrarElementoDeVector(vectorElementos,0);
												//paso el elemento que estaba en el padre como maximo del hermano izquierdo
												eval(nodoIzquierdo+".elementos").push(elementoAuxiliar);
												if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
												{
					 								//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
													encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
													ejecutarAnimacionEstrella();
													encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												}else
												{
													//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
													encolarOperacion("insertarConOverflowRedistibuirIzquierda("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
													encolarOperacion("pasarElementoANodoIzquierdo("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												}
											}else
											{
												//me quedo con la posicion del hermano adyacente derecho
												posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
												//me quedo con el nodo hermano adyacente derecho
												nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
												//pregunto si el hermano adyacente derecho puede cederme un elemento
				    							if(eval(nodoDerecho+".elementos").length < maxElementos)//puede cederme
												{
													//inserto el elemento
													eval(nodo+".elementos").push(elemento);
													//ordeno el nodo
													eval(nodo+".elementos").sort(function(a,b){return a-b;});
													//me quedo con el elemento mas grande del nodo donde inserte
													posicionMaxima=eval(nodo+".elementos").length-1;
													elementoMaximo=eval(nodo+".elementos["+posicionMaxima+"]");
													/*si el elemento que rota tiene hijos deben pasar a ser los hijos mas grande del nodo donde se esta borrando*/
													if(eval(nodo+".hijos").length !=0)
													{
														hijosRotacion=nodo+".hijos["+posicionMaxima+"]";
														eval(nodoDerecho+".hijos").unshift(eval(hijosRotacion));
														//elimino los hijos que pasaron 
														me.borrarElementoDeVector(nodo+".hijos",posicionMaxima);
													}
													/*me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos*/
													posIntermedia=parseInt(numeroNodo);
													/*guardo el elemento del nodo padre que sera reemplazado por el elemento mas chico del nodoDer*/
													elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
													//reemplazo el elemento del padre por el elemento que se iba a insertar en el nodo
													eval(padre+".elementos["+posIntermedia+"]="+elementoMaximo);
													//borro el elemento que sube a la raiz
													vectorElementos=nodo+".elementos";
													me.borrarElementoDeVector(vectorElementos,posicionMaxima);
													//paso el elemento que se encontraba en el padre como minimo del hermano derecho
													eval(nodoDerecho+".elementos").unshift(elementoAuxiliar);
													if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
													{
					 									//deshabilito los botones mientras se este realizando la animacion
													deshabilitarBotonesEstrella();
														encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
														ejecutarAnimacionEstrella();
														encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													}else
													{
														//deshabilito los botones mientras se este realizando la animacion
														deshabilitarBotonesEstrella();
														encolarOperacion("insertarConOverflowRedistibuirDerecha("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
														encolarOperacion("pasarElementoANodoDerecho("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													}
												}
												else
												{
													/*el hermano izquierdo esta completo y el derecho tambien debo fusionar el nodo con ambos hermanos y hacer 4 nodos 3/4 llenos*/
													elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
													/*inserto el elemento en el nodo donde se produce overflow*/
													eval(expresion).push(elemento);
													/*ordeno el nodo*/
													eval(expresion).sort(function(a,b){return a-b;});
													if(vueltaProceso=="normal")//inserto en el grafico si no viene de la recursion
													{
					 									//deshabilito los botones mientras se este realizando la animacion
														deshabilitarBotonesEstrella();
														encolarOperacion("insertarConOverflowPoliticaY("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
														ejecutarAnimacionEstrella();
														encolarOperacion("detresACuatro("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													}else
													{
														//deshabilito los botones mientras se este realizando la animacion
														deshabilitarBotonesEstrella();
														encolarOperacion("insertarConOverflowPoliticaY("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elemento+")");
														encolarOperacion("detresACuatro("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													}
													/*llamo a la funcion que me fusiona creando de dos nodos tres 2/3 partes llenos*/
													me.deTresACuatro(nodo,nodoIzquierdo,nodoDerecho,padre,posIntermedia,posIntermedia+1,numeroNodo,expresion,expresionCompleta,politica);
												}
											}
										}
									}
								}
							}
						}
					}
				}//fin del else del si es la raiz del arbol 
			}//fin del else
		}else //fin de aturaGrafico< 4
		{
			alert("Una sesin de aprendizaje permite hacer inserciones hasta la altura 4, puede reiniciar el rbol y seguir con otra sesin");
		}
	}//fin de insertoElemento
	
	me.imprimirArbol = function (elementos,hijos){ 
		for(var i=0;i<=elementos.length-1;i++)
		{
			alert(elementos[i]);
		}
		if(hijos.length!=0){
			for(var j=0;j<=hijos.length-1;j++)
			{
				me.imprimirArbol(hijos[j].elementos,hijos[j].hijos);
			}
		}
	}//fin de imprimirArbol
	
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
					var ultimaPosicion=parseInt(expresionCompleta.substr(expresionCompleta.length-2,1))-1;
					var expresionUltimoElemento=expresionCompleta.substr(0,expresionCompleta.length-2)+ultimaPosicion+"]";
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
			var corrimientoElementos=0;
			var corrimientoExpresion=11;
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
			encolarOperacion("marcarCaminoBusquedaEstrella("+elemento+","+ultimoElementoABuscar+","+existeElemento+")");
			ejecutarAnimacionEstrella();
		}else
		{
			arbolLimpio=true;
			alert("El rbol no tiene elementos");
		}
	}//fin de buscarElementoEnArbol
});
