NodoBEstrella.extensions.push(function(me) {
	me.eliminarElemento=function(elemento,vuelta,cambio,expresionCambio)
	{
		if(me.elementos.length!=0)
		{
			if(cambio=="intercambio")/*hago esta pregunta porque si el elemento no estaba en una hoja debo quedarme con la expresion 	                                      anterior*/
			{
				expresionEliminacion=expresionCambio;
				var expresion="me."+expresionEliminacion.substring(0,expresionEliminacion.length-3)+".elementos";//me quedo con la cadena cortada hasta elementos
			}else
			{
				 var expresionEliminacion=me.buscarElemento(elemento);
				 var expresion="me."+expresionEliminacion.substring(0,expresionEliminacion.length-3)+".elementos";//me quedo con la cadena cortada hasta elementos
			}
			if(expresionEliminacion[expresionEliminacion.length-1]!="E"){
		    	alert("No existe el elemento a eliminar");
			}else
			{
				expresionEliminacion="me."+expresionEliminacion;
				expresionCompleta=expresionEliminacion.substring(0,expresionEliminacion.length-3)+".elementos["+expresionEliminacion[expresionEliminacion.length-2]+"]";
				//me quedo con el nodo donde se encuentra el elemento a eliminar
				var nodo=expresionCompleta.substring(0, expresionCompleta.lastIndexOf('.elementos['));
				//me quedo con la posicion del elemento a borrar en el arreglo
				var posABorrar=expresionCompleta.match(/\.elementos\[(\d+)\]$/)[1];
				//me quedo con el vector donde esta el elemento a borrar
				var vector=nodo+".elementos";
				//me quedo con el padre del nodo y con el numero de hijo
				var matchPadre=nodo.match(/(.*)\.hijos\[(\d+)\]$/);
				var padre = matchPadre ? matchPadre[1] : "";
				var numeroNodo = matchPadre ? matchPadre[2] : "";
				//me fijo si el nodo a eliminar el elemento es hoja o si no es hoja pero viene de una fusion
				//calculo la altura del arbol donde se va a insertar el nuevo elemento para poder graficar
				alturaGrafico=me.calcularAlturaParaGrafico(expresionCompleta);
				//calculo el numero de nodo donde se va a insertar el nuevo elemento para poder graficar
				if(alturaGrafico < 2)
				{
					posicionPadre=0;
				}else
				{
					posicionPadre=parseInt(expresion.substr(expresion.length-21,1));//posicion del nodo padre  que apunta al hijo actual
				}
				var nodoGrafico=me.calcularNodoParaGrafico(expresionCompleta,alturaGrafico,posicionPadre);
				//calculo la posicion dentro del nodo donde se va a insertar el nuevo elemento para poder graficar
				posicionElementoGrafico=me.calcularPosicionElementoGrafico(expresionCompleta);
				if( (eval(nodo+".hijos.length")==0) || ( (vuelta=="recursion") && (eval(nodo+".hijos.length")!=0) ))
				{
					//pregunto si al eliminar el elemento no se produce underflow
					if(eval(nodo+".elementos.length-1") >= minElementos)//al borrar el elemento no se produce underflow
					{
						me.borrarElementoDeVector(vector,posABorrar);
						if(nodo=="me")//el nodo a eliminar se encuentra en la raiz
						{
							if(vuelta=="recursion")
							{
								encolarOperacion("borrarElementoDeRaizEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
							}else
							{
								encolarOperacion("borrarElementoDeRaizEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
								ejecutarAnimacionEstrella();
							}
						}else
						{
							if(vuelta=="normal")
							{
								if(cambio=="sinIntercambio")
								{
									encolarOperacion("borrarElementoDeNodoHojaSinUnderEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
									ejecutarAnimacionEstrella();
								}else
								{
									encolarOperacion("borrarElementoDeNodoHojaSinUnderEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
								}
							}else
							{
								encolarOperacion("borrarElementoDeNodoHojaSinUnderEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
							}
						}
					}else
					{
						//si es la raiz es un caso especial
						if(nodo=="me")//el elemento a eliminar se encuentra en la raiz
						{
							/*me fijo si viene de una fusion y la raiz ya tiene el minimo hay que disminuir en uno la altura*/
							if((vuelta=="recursion")&&(me.elementos.length==1))
							{
								//borro el elememento de la raiz
								me.borrarElementoDeVector(nodo+".elementos",0);
								//el nodo que se fusiono en la anterior vuelta de la recursion pasa a ser la raiz
								me.elementos=me.hijos[0].elementos;
								me.hijos=me.hijos[0].hijos;
							}else
							{
								if(me.elementos.length==1)
								{
									me.elementos.length=0;
									encolarOperacion("borrarElementoDeRaizEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
									ejecutarAnimacionEstrella();
									alert("Arbol vacio");
								}else
								{
									me.borrarElementoDeVector(vector,posABorrar);
									if(nodo=="me")//el nodo a eliminar se encuentra en la raiz
									{
										if(vuelta=="recursion")
										{
											encolarOperacion("borrarElementoDeRaizEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
										}else
										{
											encolarOperacion("borrarElementoDeRaizEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
											ejecutarAnimacionEstrella();
										}
									}
								}
							}
						}else
						{
							// numeroNodo is already parsed at the top
							if(parseInt(numeroNodo)==0)//es el nodo de mas a la izquierda
							{
								//me quedo con la posicion del hermano adyacente derecho
								posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
								//me quedo con el nodo hermano adyacente derecho
								nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
								//pregunto si el hermano adyacente derecho puede cederme un elemento
								if(eval(nodoDerecho+".elementos.length-1") >= minElementos)//puede cederme
								{
										posIntermedia=parseInt(numeroNodo);
										elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
										// First copy the parent divisor into the slot of the deleted element
										eval(expresionCompleta+"="+elementoAuxiliar);
										
										var keysLeft = eval(nodo+".elementos");
										var keysRight = eval(nodoDerecho+".elementos");
										var allKeys = keysLeft.concat(keysRight);
										allKeys.sort(function(a,b){return a-b;});
										
										var N = allKeys.length;
										var leftCount = Math.ceil((N - 1) / 2);
										var rightCount = N - 1 - leftCount;
										
										var parentKey = allKeys[leftCount];
										var newKeysLeft = allKeys.slice(0, leftCount);
										var newKeysRight = allKeys.slice(leftCount + 1);
										
										// Queue the animations!
										var keysToMove = keysRight.length - rightCount;
										if (eval(nodoDerecho+".hijos").length != 0)
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoIntermedioConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacion("redistribuirAIzqConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoHojaConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											if (cambio == "sinIntercambio")
											{
												ejecutarAnimacionEstrella();
											}
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacion("redistribuirAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										
										// Update in-memory models
										eval(nodo+".elementos = newKeysLeft");
										eval(nodoDerecho+".elementos = newKeysRight");
										eval(padre+".elementos["+posIntermedia+"] = parentKey");
										
										// Move children if any
										var childrenLeft = eval(nodo+".hijos") || [];
										var childrenRight = eval(nodoDerecho+".hijos") || [];
										if (childrenLeft.length > 0 || childrenRight.length > 0) {
											var allChildren = childrenLeft.concat(childrenRight);
											var newChildrenLeft = allChildren.slice(0, leftCount + 1);
											var newChildrenRight = allChildren.slice(leftCount + 1);
											eval(nodo+".hijos = newChildrenLeft");
											eval(nodoDerecho+".hijos = newChildrenRight");
										}
									}else//no puede cederme
									{
										//me quedo con la posicion del hermano adyacente derecho
										posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
										//me quedo con el nodo hermano adyacente derecho
										nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
										//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
										posIntermedia=parseInt(numeroNodo);
										/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento 
										que se elimina*/
										var vectorElementos=new Array();
										var indice=0;
										for(var x=0;x<=eval(nodo+".elementos").length-1;x++)
										{
											if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
											{
												vectorElementos[indice]=eval(nodo+".elementos"+"["+x+"]");
												indice++;
											}
										}
										/*paso the element que dividia los nodos al hermano adyacente derecho */
										elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
										eval(nodoDerecho+".elementos").push(elementoDivisor);
										/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado al nodo derecho*/
										for(var i=0;i<=vectorElementos.length-1;i++)
										{
											eval(nodoDerecho+".elementos").push(vectorElementos[i]);
										}
										/*ordeno el nodo*/
										eval(nodoDerecho+".elementos").sort(function(a,b){return a-b;});
										if(eval(nodo+".hijos").length!=0)//el nodo en under tiene hijos
										{
											for(var x=eval(nodo+".hijos").length-1; x >=0;x--)
											{
												eval(nodoDerecho+".hijos").unshift(eval(nodo+".hijos["+x+"]"));
											}
										}
										/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
										vectorDeHijos=padre+".hijos";
										me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
										if(vuelta=="normal")
										{
											if(cambio=="intercambio")
											{
												deshabilitarBotonesEstrella();
												encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
											}else
											{
												deshabilitarBotonesEstrella();
												encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												ejecutarAnimacionEstrella();
												encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
											}
										}else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
											encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
										}
										
										/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
										me.eliminarElemento(elementoDivisor,"recursion","sinIntercambio","expresion");
									}
							}else
							{
								if( parseInt(numeroNodo) == eval(padre+".hijos.length-1") )//es el nodo de mas a la derecha
								{
									//me quedo con la posicion del hermano adyacente izquierdo
									posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
									//me quedo con el nodo hermano adyacente izquierdo
									nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
									//pregunto si el hermano adyacente izquierdo puede cederme un elemento
									if(eval(nodoIzquierdo+".elementos.length-1") >= minElementos)//puede cederme
									{
										posIntermedia=parseInt(numeroNodo)-1;
										elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
										// First copy the parent divisor into the slot of the deleted element
										eval(expresionCompleta+"="+elementoAuxiliar);
										
										var keysLeft = eval(nodoIzquierdo+".elementos");
										var keysRight = eval(nodo+".elementos");
										var allKeys = keysLeft.concat(keysRight);
										allKeys.sort(function(a,b){return a-b;});
										
										var N = allKeys.length;
										var leftCount = Math.ceil((N - 1) / 2);
										var rightCount = N - 1 - leftCount;
										
										var parentKey = allKeys[leftCount];
										var newKeysLeft = allKeys.slice(0, leftCount);
										var newKeysRight = allKeys.slice(leftCount + 1);
										
										// Queue the animations!
										var keysToMove = keysLeft.length - leftCount;
										if (eval(nodoIzquierdo+".hijos").length != 0)
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoIntermedioConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[allKeys.length - keysRight.length - i];
												encolarOperacion("redistribuirADerConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoHojaConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											if (cambio == "sinIntercambio")
											{
												ejecutarAnimacionEstrella();
											}
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[allKeys.length - keysRight.length - i];
												encolarOperacion("redistribuirADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										
										// Update in-memory models
										eval(nodoIzquierdo+".elementos = newKeysLeft");
										eval(nodo+".elementos = newKeysRight");
										eval(padre+".elementos["+posIntermedia+"] = parentKey");
										
										// Move children if any
										var childrenLeft = eval(nodoIzquierdo+".hijos") || [];
										var childrenRight = eval(nodo+".hijos") || [];
										if (childrenLeft.length > 0 || childrenRight.length > 0) {
											var allChildren = childrenLeft.concat(childrenRight);
											var newChildrenLeft = allChildren.slice(0, leftCount + 1);
											var newChildrenRight = allChildren.slice(leftCount + 1);
											eval(nodoIzquierdo+".hijos = newChildrenLeft");
											eval(nodo+".hijos = newChildrenRight");
										}
									}else//no puede cederme
									{
										//me quedo con la posicion del hermano adyacente izquierdo
										posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
										//me quedo con el nodo hermano adyacente izquierdo
										nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
										//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
										posIntermedia=parseInt(numeroNodo)-1;
										/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento 
										que se elimina*/
										vectorElementos=new Array();
										var indice=0;
										for(var x=0;x<=eval(nodo+".elementos").length-1;x++)
										{
											if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
											{
												vectorElementos[indice]=eval(nodo+".elementos"+"["+x+"]");
												indice++;
											}
										}
										/*paso el elemento que dividia los nodos al hermano adyacente izquierdo */
										elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
										eval(nodoIzquierdo+".elementos").push(elementoDivisor);
										/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado*/
										for(var i=0;i<=vectorElementos.length-1;i++)
										{
											eval(nodoIzquierdo+".elementos").push(vectorElementos[i]);
										}
										/*ordeno el nodo*/
										eval(nodoIzquierdo+".elementos").sort(function(a,b){return a-b;});
										if(eval(nodo+".hijos").length!=0)//el nodo en under tiene hijos
										{
											for(var x=0; x <=eval(nodo+".hijos").length-1;x++)
											{
												eval(nodoIzquierdo+".hijos").push(eval(nodo+".hijos["+x+"]"));
											}
										}
										/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
										vectorDeHijos=padre+".hijos";
										me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
										if(vuelta=="normal")
										{
											if(cambio=="intercambio")
											{
												deshabilitarBotonesEstrella();
												encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
											}else
											{
												deshabilitarBotonesEstrella();
												encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												ejecutarAnimacionEstrella();
												encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
											}
										}else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
											encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
										}
										
										/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
										me.eliminarElemento(elementoDivisor,"recursion","sinIntercambio","expresion");
									}
								}else
								{
									/*Es un nodo intermedio el que produce underflow debo preguntar por la politica elegida */
									if(politica=="derecha")
									{
										//me quedo con la posicion del hermano adyacente derecho
										posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
										//me quedo con el nodo hermano adyacente derecho
										nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
										//pregunto si el hermano adyacente derecho puede cederme un elemento
										if(eval(nodoDerecho+".elementos.length-1") >= minElementos)//puede cederme
										{
											posIntermedia=parseInt(numeroNodo);
											elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
											// First copy the parent divisor into the slot of the deleted element
											eval(expresionCompleta+"="+elementoAuxiliar);
											
											var keysLeft = eval(nodo+".elementos");
											var keysRight = eval(nodoDerecho+".elementos");
											var allKeys = keysLeft.concat(keysRight);
											allKeys.sort(function(a,b){return a-b;});
											
											var N = allKeys.length;
											var leftCount = Math.ceil((N - 1) / 2);
											var rightCount = N - 1 - leftCount;
											
											var parentKey = allKeys[leftCount];
											var newKeysLeft = allKeys.slice(0, leftCount);
											var newKeysRight = allKeys.slice(leftCount + 1);
											
											// Queue the animations!
											var keysToMove = keysRight.length - rightCount;
											if (eval(nodoDerecho+".hijos").length != 0)
											{
												deshabilitarBotonesEstrella();
												encolarOperacion("borrarElementoDeNodoIntermedioConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												for (var i = 0; i < keysToMove; i++) {
													var divKey = allKeys[keysLeft.length - 1 + i];
													encolarOperacion("redistribuirAIzqConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
												}
											}
											else
											{
												deshabilitarBotonesEstrella();
												encolarOperacion("borrarElementoDeNodoHojaConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
												if (cambio == "sinIntercambio")
												{
													ejecutarAnimacionEstrella();
												}
												for (var i = 0; i < keysToMove; i++) {
													var divKey = allKeys[keysLeft.length - 1 + i];
													encolarOperacion("redistribuirAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
												}
											}
											
											// Update in-memory models
											eval(nodo+".elementos = newKeysLeft");
											eval(nodoDerecho+".elementos = newKeysRight");
											eval(padre+".elementos["+posIntermedia+"] = parentKey");
											
											// Move children if any
											var childrenLeft = eval(nodo+".hijos") || [];
											var childrenRight = eval(nodoDerecho+".hijos") || [];
											if (childrenLeft.length > 0 || childrenRight.length > 0) {
												var allChildren = childrenLeft.concat(childrenRight);
												var newChildrenLeft = allChildren.slice(0, leftCount + 1);
												var newChildrenRight = allChildren.slice(leftCount + 1);
												eval(nodo+".hijos = newChildrenLeft");
												eval(nodoDerecho+".hijos = newChildrenRight");
											}
										}else//no puede cederme
										{
											//me quedo con la posicion del hermano adyacente derecho
											posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
											//me quedo con el nodo hermano adyacente derecho
											nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
											//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
											posIntermedia=parseInt(numeroNodo);
											/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento 
											que se elimina*/
											var vectorElementos=new Array();
											var indice=0;
											for(var x=0;x<=eval(nodo+".elementos").length-1;x++)
											{
												if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
												{
													vectorElementos[indice]=eval(nodo+".elementos"+"["+x+"]");
													indice++;
												}
											}
											/*paso el elemento que dividia los nodos al hermano adyacente derecho */
											elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
											eval(nodoDerecho+".elementos").push(elementoDivisor);
											/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado al nodo derecho*/
											for(var i=0;i<=vectorElementos.length-1;i++)
											{
												eval(nodoDerecho+".elementos").push(vectorElementos[i]);
											}
											/*ordeno el nodo*/
											eval(nodoDerecho+".elementos").sort(function(a,b){return a-b;});
											if(eval(nodo+".hijos").length!=0)//el nodo en under tiene hijos
											{
												for(var x=eval(nodo+".hijos").length-1; x >=0;x--)
												{
													eval(nodoDerecho+".hijos").unshift(eval(nodo+".hijos["+x+"]"));
												}
											}
											/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
											vectorDeHijos=padre+".hijos";
											me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
											if(vuelta=="normal")
											{
												if(cambio=="intercambio")
												{
													deshabilitarBotonesEstrella();
													encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
													encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												}else
												{
													deshabilitarBotonesEstrella();
													encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
													ejecutarAnimacionEstrella();
													encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												}
											}else
											{
												deshabilitarBotonesEstrella();
												encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
											}
											/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
											me.eliminarElemento(elementoDivisor,"recursion","sinIntercambio","expresion");
										}
									}else
									{
										if(politica=="izquierda")
										{
											//me quedo con la posicion del hermano adyacente izquierdo
											posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
											//me quedo con el nodo hermano adyacente izquierdo
											nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
											//pregunto si el hermano adyacente izquierdo puede cederme un elemento
											if(eval(nodoIzquierdo+".elementos.length-1") >= minElementos)//puede cederme
											{
												posIntermedia=parseInt(numeroNodo)-1;
												elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
												// First copy the parent divisor into the slot of the deleted element
												eval(expresionCompleta+"="+elementoAuxiliar);
												
												var keysLeft = eval(nodoIzquierdo+".elementos");
												var keysRight = eval(nodo+".elementos");
												var allKeys = keysLeft.concat(keysRight);
												allKeys.sort(function(a,b){return a-b;});
												
												var N = allKeys.length;
												var leftCount = Math.ceil((N - 1) / 2);
												var rightCount = N - 1 - leftCount;
												
												var parentKey = allKeys[leftCount];
												var newKeysLeft = allKeys.slice(0, leftCount);
												var newKeysRight = allKeys.slice(leftCount + 1);
												
												// Queue the animations!
												var keysToMove = keysLeft.length - leftCount;
												if (eval(nodoIzquierdo+".hijos").length != 0)
												{
													deshabilitarBotonesEstrella();
													encolarOperacion("borrarElementoDeNodoIntermedioConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													for (var i = 0; i < keysToMove; i++) {
														var divKey = allKeys[allKeys.length - keysRight.length - i];
														encolarOperacion("redistribuirADerConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
													}
												}
												else
												{
													deshabilitarBotonesEstrella();
													encolarOperacion("borrarElementoDeNodoHojaConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
													if (cambio == "sinIntercambio")
													{
														ejecutarAnimacionEstrella();
													}
													for (var i = 0; i < keysToMove; i++) {
														var divKey = allKeys[allKeys.length - keysRight.length - i];
														encolarOperacion("redistribuirADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
													}
												}
												
												// Update in-memory models
												eval(nodoIzquierdo+".elementos = newKeysLeft");
												eval(nodo+".elementos = newKeysRight");
												eval(padre+".elementos["+posIntermedia+"] = parentKey");
												
												// Move children if any
												var childrenLeft = eval(nodoIzquierdo+".hijos") || [];
												var childrenRight = eval(nodo+".hijos") || [];
												if (childrenLeft.length > 0 || childrenRight.length > 0) {
													var allChildren = childrenLeft.concat(childrenRight);
													var newChildrenLeft = allChildren.slice(0, leftCount + 1);
													var newChildrenRight = allChildren.slice(leftCount + 1);
													eval(nodoIzquierdo+".hijos = newChildrenLeft");
													eval(nodo+".hijos = newChildrenRight");
												}
											}else//no puede cederme
											{
												//me quedo con la posicion del hermano adyacente izquierdo
												posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
												//me quedo con el nodo hermano adyacente izquierdo
												nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
												/*me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos*/
												posIntermedia=parseInt(numeroNodo)-1;
												/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento que se elimina*/
												vectorElementos=new Array();
												var indice=0;
												for(var x=0;x<=eval(nodo+".elementos").length-1;x++)
												{
													if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
													{
														vectorElementos[indice]=eval(nodo+".elementos"+"["+x+"]");
														indice++;
													}
												}
												/*paso el elemento que dividia los nodos al hermano adyacente izquierdo */
												elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
												eval(nodoIzquierdo+".elementos").push(elementoDivisor);
												/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado*/
												for(var i=0;i<=vectorElementos.length-1;i++)
												{
													eval(nodoIzquierdo+".elementos").push(vectorElementos[i]);
												}
												/*ordeno el nodo*/
												eval(nodoIzquierdo+".elementos").sort(function(a,b){return a-b;});
												if(eval(nodo+".hijos").length!=0)//el nodo en under tiene hijos
												{
													for(var x=0; x <=eval(nodo+".hijos").length-1;x++)
													{
														eval(nodoIzquierdo+".hijos").push(eval(nodo+".hijos["+x+"]"));
													}
												}
												/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
												vectorDeHijos=padre+".hijos";
												me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
												if(vuelta=="normal")
												{
													if(cambio=="intercambio")
													{
														deshabilitarBotonesEstrella();
														encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
														encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
													}else
													{
														deshabilitarBotonesEstrella();
														encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
														ejecutarAnimacionEstrella();
														encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
													}
												}else
												{
													deshabilitarBotonesEstrella();
													encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
													encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
												}
												/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
												me.eliminarElemento(elementoDivisor,"recursion","sinIntercambio","expresion");
											}
										}else
										{
											if(politica=="izquierdaODer")
											{
												//me quedo con la posicion del hermano adyacente izquierdo
												posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
												//me quedo con el nodo hermano adyacente izquierdo
												nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
												//pregunto si el hermano adyacente izquierdo puede cederme un elemento
												if(eval(nodoIzquierdo+".elementos.length-1") >= minElementos)//puede cederme
												{
													posIntermedia=parseInt(numeroNodo)-1;
													elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
													// First copy the parent divisor into the slot of the deleted element
													eval(expresionCompleta+"="+elementoAuxiliar);
													
													var keysLeft = eval(nodoIzquierdo+".elementos");
													var keysRight = eval(nodo+".elementos");
													var allKeys = keysLeft.concat(keysRight);
													allKeys.sort(function(a,b){return a-b;});
													
													var N = allKeys.length;
													var leftCount = Math.ceil((N - 1) / 2);
													var rightCount = N - 1 - leftCount;
													
													var parentKey = allKeys[leftCount];
													var newKeysLeft = allKeys.slice(0, leftCount);
													var newKeysRight = allKeys.slice(leftCount + 1);
													
													// Queue the animations!
													var keysToMove = keysLeft.length - leftCount;
													if (eval(nodoIzquierdo+".hijos").length != 0)
													{
														deshabilitarBotonesEstrella();
														encolarOperacion("borrarElementoDeNodoIntermedioConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
														for (var i = 0; i < keysToMove; i++) {
															var divKey = allKeys[allKeys.length - keysRight.length - i];
															encolarOperacion("redistribuirADerConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
														}
													}
													else
													{
														deshabilitarBotonesEstrella();
														encolarOperacion("borrarElementoDeNodoHojaConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
														if (cambio == "sinIntercambio")
														{
															ejecutarAnimacionEstrella();
														}
														for (var i = 0; i < keysToMove; i++) {
															var divKey = allKeys[allKeys.length - keysRight.length - i];
															encolarOperacion("redistribuirADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
														}
													}
													
													// Update in-memory models
													eval(nodoIzquierdo+".elementos = newKeysLeft");
													eval(nodo+".elementos = newKeysRight");
													eval(padre+".elementos["+posIntermedia+"] = parentKey");
													
													// Move children if any
													var childrenLeft = eval(nodoIzquierdo+".hijos") || [];
													var childrenRight = eval(nodo+".hijos") || [];
													if (childrenLeft.length > 0 || childrenRight.length > 0) {
														var allChildren = childrenLeft.concat(childrenRight);
														var newChildrenLeft = allChildren.slice(0, leftCount + 1);
														var newChildrenRight = allChildren.slice(leftCount + 1);
														eval(nodoIzquierdo+".hijos = newChildrenLeft");
														eval(nodo+".hijos = newChildrenRight");
													}
												}else//no puede cederme el hermano izquierdo pregunto por el derecho
												{
													//me quedo con la posicion del hermano adyacente derecho
													posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
													//me quedo con el nodo hermano adyacente derecho
													nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
													//pregunto si el hermano adyacente derecho puede cederme un elemento
													if(eval(nodoDerecho+".elementos.length-1") >= minElementos)//puede cederme
													{
														posIntermedia=parseInt(numeroNodo);
														elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
														// First copy the parent divisor into the slot of the deleted element
														eval(expresionCompleta+"="+elementoAuxiliar);
														
														var keysLeft = eval(nodo+".elementos");
														var keysRight = eval(nodoDerecho+".elementos");
														var allKeys = keysLeft.concat(keysRight);
										allKeys.sort(function(a,b){return a-b;});
										
										var N = allKeys.length;
										var leftCount = Math.ceil((N - 1) / 2);
										var rightCount = N - 1 - leftCount;
										
										var parentKey = allKeys[leftCount];
										var newKeysLeft = allKeys.slice(0, leftCount);
										var newKeysRight = allKeys.slice(leftCount + 1);
										
										// Queue the animations!
										var keysToMove = keysRight.length - rightCount;
										if (eval(nodoDerecho+".hijos").length != 0)
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoIntermedioConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacion("redistribuirAIzqConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoHojaConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											if (cambio == "sinIntercambio")
											{
												ejecutarAnimacionEstrella();
											}
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacion("redistribuirAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										
										// Update in-memory models
										eval(nodo+".elementos = newKeysLeft");
										eval(nodoDerecho+".elementos = newKeysRight");
										eval(padre+".elementos["+posIntermedia+"] = parentKey");
										
										// Move children if any
										var childrenLeft = eval(nodo+".hijos") || [];
										var childrenRight = eval(nodoDerecho+".hijos") || [];
										if (childrenLeft.length > 0 || childrenRight.length > 0) {
											var allChildren = childrenLeft.concat(childrenRight);
											var newChildrenLeft = allChildren.slice(0, leftCount + 1);
											var newChildrenRight = allChildren.slice(leftCount + 1);
											eval(nodo+".hijos = newChildrenLeft");
											eval(nodoDerecho+".hijos = newChildrenRight");
										}
									}else//no puede cederme tampoco el hermano derecho fusiono con el izquierdo
													{
														//me quedo con la posicion del hermano adyacente izquierdo
														posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
														//me quedo con el nodo hermano adyacente izquierdo
														nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
														/*me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos*/
														posIntermedia=parseInt(numeroNodo)-1;
														/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento que se elimina*/
														vectorElementos=new Array();
														var indice=0;
														for(var x=0;x<=eval(nodo+".elementos").length-1;x++)
														{
															if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
															{
																vectorElementos[indice]=eval(nodo+".elementos"+"["+x+"]");
																indice++;
															}
														}
														/*paso el elemento que dividia los nodos al hermano adyacente izquierdo */
														elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
														eval(nodoIzquierdo+".elementos").push(elementoDivisor);
														/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado*/
														for(var i=0;i<=vectorElementos.length-1;i++)
														{
															eval(nodoIzquierdo+".elementos").push(vectorElementos[i]);
														}
														/*ordeno el nodo*/
														eval(nodoIzquierdo+".elementos").sort(function(a,b){return a-b;});
														if(eval(nodo+".hijos").length!=0)//el nodo en under tiene hijos
														{
															for(var x=0; x <=eval(nodo+".hijos").length-1;x++)
															{
																eval(nodoIzquierdo+".hijos").push(eval(nodo+".hijos["+x+"]"));
															}
														}
														/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
														vectorDeHijos=padre+".hijos";
														me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
														if(vuelta=="normal")
														{
															if(cambio=="intercambio")
															{
																deshabilitarBotonesEstrella();
																encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
															}else
															{
																deshabilitarBotonesEstrella();
																encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																ejecutarAnimacionEstrella();
																encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
															}
														}else
														{
															deshabilitarBotonesEstrella();
															encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
															encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
														}
														/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
														me.eliminarElemento(elementoDivisor,"recursion","sinIntercambio","expresion");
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
													//pregunto si el hermano adyacente derecho puede cederme un elemento
													if(eval(nodoDerecho+".elementos.length-1") >= minElementos)//puede cederme
													{
														posIntermedia=parseInt(numeroNodo);
														elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
														// First copy the parent divisor into the slot of the deleted element
														eval(expresionCompleta+"="+elementoAuxiliar);
										
										var keysLeft = eval(nodo+".elementos");
										var keysRight = eval(nodoDerecho+".elementos");
										var allKeys = keysLeft.concat(keysRight);
										allKeys.sort(function(a,b){return a-b;});
										
										var N = allKeys.length;
										var leftCount = Math.ceil((N - 1) / 2);
										var rightCount = N - 1 - leftCount;
										
										var parentKey = allKeys[leftCount];
										var newKeysLeft = allKeys.slice(0, leftCount);
										var newKeysRight = allKeys.slice(leftCount + 1);
										
										// Queue the animations!
										var keysToMove = keysRight.length - rightCount;
										if (eval(nodoDerecho+".hijos").length != 0)
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoIntermedioConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacion("redistribuirAIzqConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoHojaConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											if (cambio == "sinIntercambio")
											{
												ejecutarAnimacionEstrella();
											}
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacion("redistribuirAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										
										// Update in-memory models
										eval(nodo+".elementos = newKeysLeft");
										eval(nodoDerecho+".elementos = newKeysRight");
										eval(padre+".elementos["+posIntermedia+"] = parentKey");
										
										// Move children if any
										var childrenLeft = eval(nodo+".hijos") || [];
										var childrenRight = eval(nodoDerecho+".hijos") || [];
										if (childrenLeft.length > 0 || childrenRight.length > 0) {
											var allChildren = childrenLeft.concat(childrenRight);
											var newChildrenLeft = allChildren.slice(0, leftCount + 1);
											var newChildrenRight = allChildren.slice(leftCount + 1);
											eval(nodo+".hijos = newChildrenLeft");
											eval(nodoDerecho+".hijos = newChildrenRight");
										}
									}else//el hermano derecho no puede ceder pregunto por el hermano izquierdo
													{
															//me quedo con la posicion del hermano adyacente izquierdo
															posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
															//me quedo con el nodo hermano adyacente izquierdo
															nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
															//pregunto si el hermano adyacente izquierdo puede cederme un elemento
															if(eval(nodoIzquierdo+".elementos.length-1") >= minElementos)//puede cederme
															{
										posIntermedia=parseInt(numeroNodo)-1;
										elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
										// First copy the parent divisor into the slot of the deleted element
										eval(expresionCompleta+"="+elementoAuxiliar);
										
										var keysLeft = eval(nodoIzquierdo+".elementos");
										var keysRight = eval(nodo+".elementos");
										var allKeys = keysLeft.concat(keysRight);
										allKeys.sort(function(a,b){return a-b;});
										
										var N = allKeys.length;
										var leftCount = Math.ceil((N - 1) / 2);
										var rightCount = N - 1 - leftCount;
										
										var parentKey = allKeys[leftCount];
										var newKeysLeft = allKeys.slice(0, leftCount);
										var newKeysRight = allKeys.slice(leftCount + 1);
										
										// Queue the animations!
										var keysToMove = keysLeft.length - leftCount;
										if (eval(nodoIzquierdo+".hijos").length != 0)
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoIntermedioConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[allKeys.length - keysRight.length - i];
												encolarOperacion("redistribuirADerConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoHojaConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											if (cambio == "sinIntercambio")
											{
												ejecutarAnimacionEstrella();
											}
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[allKeys.length - keysRight.length - i];
												encolarOperacion("redistribuirADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										
										// Update in-memory models
										eval(nodoIzquierdo+".elementos = newKeysLeft");
										eval(nodo+".elementos = newKeysRight");
										eval(padre+".elementos["+posIntermedia+"] = parentKey");
										
										// Move children if any
										var childrenLeft = eval(nodoIzquierdo+".hijos") || [];
										var childrenRight = eval(nodo+".hijos") || [];
										if (childrenLeft.length > 0 || childrenRight.length > 0) {
											var allChildren = childrenLeft.concat(childrenRight);
											var newChildrenLeft = allChildren.slice(0, leftCount + 1);
											var newChildrenRight = allChildren.slice(leftCount + 1);
											eval(nodoIzquierdo+".hijos = newChildrenLeft");
											eval(nodo+".hijos = newChildrenRight");
										}
									}else
														//no puede cederme tampoco el hermano izquierdo fusiono con hermano derecho
														{
															//me quedo con la posicion del hermano adyacente derecho
															posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
															//me quedo con el nodo hermano adyacente derecho
															nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
															/*me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos*/
															posIntermedia=parseInt(numeroNodo);
															/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento que se elimina*/
															var vectorElementos=new Array();
															var indice=0;
															for(var x=0;x<=eval(nodo+".elementos").length-1;x++)
															{
																if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
																{
																	vectorElementos[indice]=eval(nodo+".elementos"+"["+x+"]");
																	indice++;
																}
															}
															/*paso el elemento que dividia los nodos al hermano adyacente derecho */
															elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
															eval(nodoDerecho+".elementos").push(elementoDivisor);
															/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado al nodo derecho*/
															for(var i=0;i<=vectorElementos.length-1;i++)
															{
																eval(nodoDerecho+".elementos").push(vectorElementos[i]);
															}
															/*ordeno el nodo*/
															eval(nodoDerecho+".elementos").sort(function(a,b){return a-b;});
															if(eval(nodo+".hijos").length!=0)//el nodo en under tiene hijos
															{
																for(var x=eval(nodo+".hijos").length-1; x >=0;x--)
																{
																	eval(nodoDerecho+".hijos").unshift(eval(nodo+".hijos["+x+"]"));
																}
															}
															/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
															vectorDeHijos=padre+".hijos";
															me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
															if(vuelta=="normal")
															{
																if(cambio=="intercambio")
																{
																	deshabilitarBotonesEstrella();
																	encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																	encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																}else
																{
																	deshabilitarBotonesEstrella();
																	encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																	ejecutarAnimacionEstrella();
																	encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																}
															}else
															{
																	deshabilitarBotonesEstrella();
																	encolarOperacion("borrarFusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																	encolarOperacion("fusionConHermanoDerechoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
															}
															/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
															me.eliminarElemento(elementoDivisor,"recursion","sinIntercambio","expresion");
															}
													}
												}else
												{
													/*politica izquierda y derecha, intenta redistribuir con el hermano izquierdo si no puede con el derecho y si tampoco puede fusiona con el izquierdo*/
													//me quedo con la posicion del hermano adyacente izquierdo
													posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
													//me quedo con el nodo hermano adyacente izquierdo
													nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
													//pregunto si el hermano adyacente izquierdo puede cederme un elemento
													if(eval(nodoIzquierdo+".elementos.length-1") >= minElementos)//puede cederme
													{
										posIntermedia=parseInt(numeroNodo)-1;
										elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
										// First copy the parent divisor into the slot of the deleted element
										eval(expresionCompleta+"="+elementoAuxiliar);
										
										var keysLeft = eval(nodoIzquierdo+".elementos");
										var keysRight = eval(nodo+".elementos");
										var allKeys = keysLeft.concat(keysRight);
										allKeys.sort(function(a,b){return a-b;});
										
										var N = allKeys.length;
										var leftCount = Math.ceil((N - 1) / 2);
										var rightCount = N - 1 - leftCount;
										
										var parentKey = allKeys[leftCount];
										var newKeysLeft = allKeys.slice(0, leftCount);
										var newKeysRight = allKeys.slice(leftCount + 1);
										
										// Queue the animations!
										var keysToMove = keysLeft.length - leftCount;
										if (eval(nodoIzquierdo+".hijos").length != 0)
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoIntermedioConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[allKeys.length - keysRight.length - i];
												encolarOperacion("redistribuirADerConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoHojaConUnderADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											if (cambio == "sinIntercambio")
											{
												ejecutarAnimacionEstrella();
											}
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[allKeys.length - keysRight.length - i];
												encolarOperacion("redistribuirADerEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										
										// Update in-memory models
										eval(nodoIzquierdo+".elementos = newKeysLeft");
										eval(nodo+".elementos = newKeysRight");
										eval(padre+".elementos["+posIntermedia+"] = parentKey");
										
										// Move children if any
										var childrenLeft = eval(nodoIzquierdo+".hijos") || [];
										var childrenRight = eval(nodo+".hijos") || [];
										if (childrenLeft.length > 0 || childrenRight.length > 0) {
											var allChildren = childrenLeft.concat(childrenRight);
											var newChildrenLeft = allChildren.slice(0, leftCount + 1);
											var newChildrenRight = allChildren.slice(leftCount + 1);
											eval(nodoIzquierdo+".hijos = newChildrenLeft");
											eval(nodo+".hijos = newChildrenRight");
										}
									}else//no puede cederme el hermano izquierdo pregunto por el derecho
													{
														//me quedo con la posicion del hermano adyacente derecho
														posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
														//me quedo con el nodo hermano adyacente derecho
														nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
														//pregunto si el hermano adyacente derecho puede cederme un elemento
														if(eval(nodoDerecho+".elementos.length-1") >= minElementos)//puede cederme
														{
										posIntermedia=parseInt(numeroNodo);
										elementoAuxiliar=eval(padre+".elementos["+posIntermedia+"]");
										// First copy the parent divisor into the slot of the deleted element
										eval(expresionCompleta+"="+elementoAuxiliar);
										
										var keysLeft = eval(nodo+".elementos");
										var keysRight = eval(nodoDerecho+".elementos");
										var allKeys = keysLeft.concat(keysRight);
										allKeys.sort(function(a,b){return a-b;});
										
										var N = allKeys.length;
										var leftCount = Math.ceil((N - 1) / 2);
										var rightCount = N - 1 - leftCount;
										
										var parentKey = allKeys[leftCount];
										var newKeysLeft = allKeys.slice(0, leftCount);
										var newKeysRight = allKeys.slice(leftCount + 1);
										
										// Queue the animations!
										var keysToMove = keysRight.length - rightCount;
										if (eval(nodoDerecho+".hijos").length != 0)
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoIntermedioConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacion("redistribuirAIzqConHijosEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										else
										{
											deshabilitarBotonesEstrella();
											encolarOperacion("borrarElementoDeNodoHojaConUnderAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoAuxiliar+")");
											if (cambio == "sinIntercambio")
											{
												ejecutarAnimacionEstrella();
											}
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacion("redistribuirAIzqEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+","+(i==0)+")");
											}
										}
										
										// Update in-memory models
										eval(nodo+".elementos = newKeysLeft");
										eval(nodoDerecho+".elementos = newKeysRight");
										eval(padre+".elementos["+posIntermedia+"] = parentKey");
										
										// Move children if any
										var childrenLeft = eval(nodo+".hijos") || [];
										var childrenRight = eval(nodoDerecho+".hijos") || [];
										if (childrenLeft.length > 0 || childrenRight.length > 0) {
											var allChildren = childrenLeft.concat(childrenRight);
											var newChildrenLeft = allChildren.slice(0, leftCount + 1);
											var newChildrenRight = allChildren.slice(leftCount + 1);
											eval(nodo+".hijos = newChildrenLeft");
											eval(nodoDerecho+".hijos = newChildrenRight");
										}
									}else//no puede cederme tampoco el hermano derecho fusiono con el izquierdo
														{
															//me quedo con la posicion del hermano adyacente izquierdo
															posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
															//me quedo con el nodo hermano adyacente izquierdo
															nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
															/*me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos*/
															posIntermedia=parseInt(numeroNodo)-1;
															/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento que se elimina*/
															vectorElementos=new Array();
															var indice=0;
															for(var x=0;x<=eval(nodo+".elementos").length-1;x++)
															{
																if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
																{
																	vectorElementos[indice]=eval(nodo+".elementos"+"["+x+"]");
																	indice++;
																}
															}
															/*paso el elemento que dividia los nodos al hermano adyacente izquierdo */
															elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
															eval(nodoIzquierdo+".elementos").push(elementoDivisor);
															/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado*/
															for(var i=0;i<=vectorElementos.length-1;i++)
															{
																eval(nodoIzquierdo+".elementos").push(vectorElementos[i]);
															}
															/*ordeno el nodo*/
															eval(nodoIzquierdo+".elementos").sort(function(a,b){return a-b;});
															if(eval(nodo+".hijos").length!=0)//el nodo en under tiene hijos
															{
																for(var x=0; x <=eval(nodo+".hijos").length-1;x++)
																{
																	eval(nodoIzquierdo+".hijos").push(eval(nodo+".hijos["+x+"]"));
																}
															}
															/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
															vectorDeHijos=padre+".hijos";
															me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
															if(vuelta=="normal")
															{
																if(cambio=="intercambio")
																{
																	deshabilitarBotonesEstrella();
																	encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																	encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
																}else
																{
																	deshabilitarBotonesEstrella();
																	encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																	ejecutarAnimacionEstrella();
																	encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
																}
															}else
															{
																deshabilitarBotonesEstrella();
																encolarOperacion("borrarFusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
																encolarOperacion("fusionConHermanoIzquierdoEstrella("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
															}
															/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
															me.eliminarElemento(elementoDivisor,"recursion","sinIntercambio","expresion");
														}
												}
											}
										}
									}
								}
							}
						}
					}
				}
			}
			else
				{
					/*el elemento a borrar no esta en una hoja por lo tanto debo intercambiarlo con el elemento mas chico de la rama
					derecha y luego llamar nuevamente al eliminar*/
					var posRamaDerecha=parseInt(posABorrar)+1;
					var ramaDerecha=nodo+".hijos["+posRamaDerecha+"]";
					var elementoAIntercambiar=me.obtenerMenorRamaDerecha(ramaDerecha);
					expresionBusquedaIntercambio=me.buscarElemento(elementoAIntercambiar);
					expresionIntercambio="me."+expresionBusquedaIntercambio;
					expresionIntercambioCompleta=expresionIntercambio.substring(0,expresionIntercambio.length-3)+".elementos["+expresionIntercambio[expresionIntercambio.length-2]+"]";
					elementoAuxiliar=eval(expresionCompleta);
					eval(expresionCompleta+"="+expresionIntercambioCompleta);
					eval(expresionIntercambioCompleta+"="+elementoAuxiliar);
					
					var expresionIntercambio="me."+expresionBusquedaIntercambio.substring(0,expresionBusquedaIntercambio.length-3)+".elementos";//me quedo con la cadena cortada hasta elementos
					var alturaGraficoIntercambio=me.calcularAlturaParaGrafico(expresionIntercambioCompleta);
					if(alturaGraficoIntercambio < 2)
					{
						var posicionPadreIntercambio=0;
					}else
					{
						var posicionPadreIntercambio=parseInt(expresionIntercambio.substr(expresionIntercambio.length-21,1));//posicion del nodo padre  que apunta al hijo actual
					}
					var nodoGraficoIntercambio=me.calcularNodoParaGrafico(expresionIntercambioCompleta,alturaGraficoIntercambio,posicionPadreIntercambio);
					posicionElementoGraficoIntercambio=me.calcularPosicionElementoGrafico(expresionIntercambioCompleta);
					encolarOperacion("intercambiarElementosEstrella("+alturaGraficoIntercambio+","+nodoGraficoIntercambio+","+posicionElementoGraficoIntercambio+","+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");
					ejecutarAnimacionEstrella();
					me.eliminarElemento(elemento,"normal","intercambio",expresionBusquedaIntercambio);
				}
			}
		} else
		{
			alert("arbol vacio");
		}
	}//fin de eliminarElemento
});
