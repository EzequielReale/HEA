NodoBMas.extensions.push(function(me) {
	me.eliminarElemento=function(elemento,vuelta,cambio,expresionCambio)
	{
		if(me.elementos.length!=0)
		{
			if(cambio=="sinIntercambio")/*Esta pregunta la hago para saber si se redistribuyo en la vuelta anterior, en tal caso
									//	el elemento a eliminar no necesariamente debe estar en una hoja del arbol*/
			{
				expresionEliminacion=me.buscarElemento(elemento,"me");
				var expresion="me."+expresionEliminacion.substring(0,expresionEliminacion.length-3)+".elementos";//me quedo con la cadena cortada hasta elementos
			}else
			{
				if(cambio=="redistribucion")
				{
					expresionEliminacion=me.buscarElementoRedistribucion(elemento);
				}
			}
			if(expresionEliminacion[expresionEliminacion.length-1]!="E"){
		    	if(vuelta=="normal")
				{
					alert("No existe el elemento a eliminar");
				}
			}else
			{
				expresionEliminacion="me."+expresionEliminacion;
				expresionCompleta=expresionEliminacion.substring(0,expresionEliminacion.length-3)+".elementos["+expresionEliminacion[expresionEliminacion.length-2]+"]";
				//me quedo con el nodo donde se encuentra el elemento a eliminar
				nodo=expresionCompleta.substr(0,expresionCompleta.length-13);
				//me quedo con la posicion del elemento a borrar en el arreglo
				posABorrar=expresionCompleta.substr(expresionCompleta.length-2,1);
				//me quedo con el vector donde esta el elemento a borrar
				vector=expresionCompleta.substr(0,expresionCompleta.length-3);
		        //me quedo con el padre del nodo donde esta el elemento a borrar
				padre=expresionCompleta.substr(0,expresionCompleta.length-22);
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
				//pregunto si al eliminar el elemento no se produce underflow
					if(eval(nodo+".elementos.length-1") >= minElementos)//al borrar el elemento no se produce underflow
					{
						if(vuelta=="normal")
						{
							me.borrarElementoDeVector(vector,posABorrar);
							encolarOperacionBMas("borrarElementoDeNodoHojaSinUnderBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
							ejecutarAnimacionBMas();
							
						}else
						{
							me.borrarElementoDeVector(vector,posABorrar);
							encolarOperacionBMas("borrarElementoDeNodoHojaSinUnderBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
						}
					}else
					{
						//si es la raiz es un caso especial
						if(nodo=="me")//el nodo a eliminar se encuentra en la raiz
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
									encolarOperacionBMas("borrarElementoDeNodoHojaSinUnderBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+")");	
									ejecutarAnimacionBMas();
									alert("\u00e1rbol vacio");
								}
							}
						}else
						{
							//me quedo con el numero de nodo del nodo a eliminar el elemento
							numeroNodo=expresionCompleta.substr(expresionCompleta.length-15,1);
							if(parseInt(numeroNodo)==0)//es el nodo de mas a la izquierda
							{
								//me quedo con la posicion del hermano adyacente derecho
								posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
								//me quedo con el nodo hermano adyacente derecho
								nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
								//pregunto si el hermano adyacente derecho puede cederme un elemento
								if(eval(nodoDerecho+".elementos.length-1") >= minElementos)//puede cederme
								{
										//pueden cederme un elemento el hermano derecho hago la redistribucion
										//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
										posIntermedia=parseInt(numeroNodo);
										//guardo el elemento del nodo padre 
										elementoPadre=eval(padre+".elementos["+posIntermedia+"]");

										if(eval(nodoDerecho+".hijos").length != 0)
										{
											// Internal node! (Behaves like B-Tree but Right-heavy)
											// First copy parent divisor into the slot of the deleted element
											eval(expresionCompleta+"="+elementoPadre);
											
											var keysLeft = eval(nodo+".elementos");
											var keysRight = eval(nodoDerecho+".elementos");
											var allKeys = keysLeft.concat(keysRight);
											allKeys.sort(function(a,b){return a-b;});
											
											var N = allKeys.length;
											var leftCount = Math.floor((N - 1) / 2);
											var rightCount = N - 1 - leftCount;
											
											var parentKey = allKeys[leftCount];
											var newKeysLeft = allKeys.slice(0, leftCount);
											var newKeysRight = allKeys.slice(leftCount + 1);
											
											// Queue the animations!
											var keysToMove = keysRight.length - rightCount;
											deshabilitarBotonesBMas();
											encolarOperacionBMas("borrarElementoDeNodoIntermedioConUnderAIzqBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoPadre+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[keysLeft.length - 1 + i];
												encolarOperacionBMas("redistribuirAIzqConHijosBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+",'extremo')");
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
										}
										else
										{
											// Leaf node! (Cede directly without pulling down)
											var posABorrarEnNodo = me.calcularPosicionElementoGrafico(expresionCompleta);
											me.borrarElementoDeVector(nodo + ".elementos", posABorrarEnNodo);
											
											var keysLeft = eval(nodo+".elementos");
											var keysRight = eval(nodoDerecho+".elementos");
											var allKeys = keysLeft.concat(keysRight);
											allKeys.sort(function(a,b){return a-b;});
											
											var N = allKeys.length;
											var leftCount = Math.floor(N / 2);
											
											var newKeysLeft = allKeys.slice(0, leftCount);
											var newKeysRight = allKeys.slice(leftCount);
											var parentKey = newKeysRight[0];
											
											// Queue the animations!
											var keysToMove = leftCount - keysLeft.length;
											deshabilitarBotonesBMas();
											encolarOperacionBMas("borrarElementoDeNodoHojaConUnderAIzqBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoPadre+")");
											if (vuelta == "normal")
											{
												ejecutarAnimacionBMas();
											}
											for (var i = 0; i < keysToMove; i++) {
												var parentDivisorForAnim = (i == 0) ? elementoPadre : allKeys[leftCount - keysToMove + i];
												encolarOperacionBMas("redistribuirAIzqBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+parentDivisorForAnim+",'extremo')");
											}
											
											// Update in-memory models
											eval(nodo+".elementos = newKeysLeft");
											eval(nodoDerecho+".elementos = newKeysRight");
											eval(padre+".elementos["+posIntermedia+"] = parentKey");
										}
								}else
									{
										//me quedo con la posicion del hermano adyacente derecho
										posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
										//me quedo con el nodo hermano adyacente derecho
										nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
										//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
										posIntermedia=parseInt(numeroNodo);
										/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento 
										que se elimina*/
										vectorElementos=new Array();
										for(x=0;x<=eval(nodo+".elementos").length-1;x++)
										{
											if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
											{
												vectorElementos[x]=eval(nodo+".elementos"+"["+x+"]");
											}
										}
										/*me quedo con el elemento que dividia los nodos que fusionaron */
										elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
										/*paso los elementos del nodo desde donde elimine el elemento sin el elemento eliminado al nodo 				                     derecho*/
										for(i=0;i<=vectorElementos.length-1;i++)
										{
											eval(nodoDerecho+".elementos").push(vectorElementos[i]);
										}
										/*ordeno el nodo*/
										eval(nodoDerecho+".elementos").sort(function(a,b){return a-b;});
										if(eval(nodo+".hijos").length!=0)
										{
											hijosRotacion=nodo+".hijos["+0+"]";
											eval(nodoDerecho+".hijos").unshift(eval(hijosRotacion));
											eval(nodoDerecho+".elementos").unshift(elementoDivisor);
										}
										/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
										vectorDeHijos=padre+".hijos";
										me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
										if(vuelta=="normal")
										{
											
												deshabilitarBotones();
												encolarOperacionBMas("borrarFusionConHermanoDerechoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												ejecutarAnimacionBMas();
												encolarOperacionBMas("fusionConHermanoDerechoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
										}else
										{
											deshabilitarBotones();
											encolarOperacionBMas("borrarFusionConHermanoDerechoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
											encolarOperacionBMas("fusionConHermanoDerechoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
										}
										/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
										me.eliminarElemento(elementoDivisor,"recursion","redistribucion","expresion");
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
										//pueden cederme un elemento el hermano izquierdo hago la redistribucion
										//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
										posIntermedia=parseInt(numeroNodo)-1;
										//guardo el elemento del nodo padre 
										elementoPadre=eval(padre+".elementos["+posIntermedia+"]");

										if(eval(nodoIzquierdo+".hijos").length != 0)
										{
											// Internal node!
											// First copy parent divisor into the slot of the deleted element
											eval(expresionCompleta+"="+elementoPadre);
											
											var keysLeft = eval(nodoIzquierdo+".elementos");
											var keysRight = eval(nodo+".elementos");
											var allKeys = keysLeft.concat(keysRight);
											allKeys.sort(function(a,b){return a-b;});
											
											var N = allKeys.length;
											var leftCount = Math.floor((N - 1) / 2);
											var rightCount = N - 1 - leftCount;
											
											var parentKey = allKeys[leftCount];
											var newKeysLeft = allKeys.slice(0, leftCount);
											var newKeysRight = allKeys.slice(leftCount + 1);
											
											// Queue the animations!
											var keysToMove = keysLeft.length - leftCount;
											deshabilitarBotonesBMas();
											encolarOperacionBMas("borrarElementoDeNodoIntermedioConUnderADerBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoPadre+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[allKeys.length - keysRight.length - i];
												encolarOperacionBMas("redistribuirADerConHijosBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+",'extremo')");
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
										}
										else
										{
											// Leaf node!
											var posABorrarEnNodo = me.calcularPosicionElementoGrafico(expresionCompleta);
											me.borrarElementoDeVector(nodo + ".elementos", posABorrarEnNodo);
											
											var keysLeft = eval(nodoIzquierdo+".elementos");
											var keysRight = eval(nodo+".elementos");
											var allKeys = keysLeft.concat(keysRight);
											allKeys.sort(function(a,b){return a-b;});
											
											var N = allKeys.length;
											var leftCount = Math.floor(N / 2);
											var rightCount = N - leftCount;
											
											var newKeysLeft = allKeys.slice(0, leftCount);
											var newKeysRight = allKeys.slice(leftCount);
											var parentKey = newKeysRight[0];
											
											// Queue the animations!
											var keysToMove = rightCount - keysRight.length;
											deshabilitarBotonesBMas();
											encolarOperacionBMas("borrarElementoDeNodoHojaConUnderADerBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoPadre+")");
											if (vuelta == "normal")
											{
												ejecutarAnimacionBMas();
											}
											for (var i = 0; i < keysToMove; i++) {
												var parentDivisorForAnim = (i == 0) ? elementoPadre : allKeys[leftCount + keysToMove - i];
												encolarOperacionBMas("redistribuirADerBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+parentDivisorForAnim+",'extremo')");
											}
											
											// Update in-memory models
											eval(nodoIzquierdo+".elementos = newKeysLeft");
											eval(nodo+".elementos = newKeysRight");
											eval(padre+".elementos["+posIntermedia+"] = parentKey");
										}
									}else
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
										for(x=0;x<=eval(nodo+".elementos").length-1;x++)
										{
											if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
											{
												vectorElementos[x]=eval(nodo+".elementos"+"["+x+"]");
											}
										}
										/*me quedo con el elemento que hace de divisor entre los nodos que fusionan*/
										elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
										/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado*/
										for(i=0;i<=vectorElementos.length-1;i++)
										{
											eval(nodoIzquierdo+".elementos").push(vectorElementos[i]);
										}
										/*ordeno el nodo*/
										eval(nodoIzquierdo+".elementos").sort(function(a,b){return a-b;});
										if(eval(nodo+".hijos").length!=0)
										{
											hijosRotacion=nodo+".hijos["+0+"]";
											eval(nodoIzquierdo+".hijos").push(eval(hijosRotacion));
											eval(nodoIzquierdo+".elementos").push(elementoDivisor);
											deshabilitarBotonesBMas();
											encolarOperacionBMas("borrarFusionConHermanoIzquierdoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
											encolarOperacionBMas("fusionConHermanoIzquierdoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
										}else
										{
												deshabilitarBotonesBMas();
												encolarOperacionBMas("borrarFusionConHermanoIzquierdoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												ejecutarAnimacionBMas();
												encolarOperacionBMas("fusionConHermanoIzquierdoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
										}
										/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
										vectorDeHijos=padre+".hijos";
										me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
										/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
										me.eliminarElemento(elementoDivisor,"recursion","redistribucion","expresion");
									}
								}else
								{
									/*Es un nodo intermedio el que produce underflow utilizo siempre la politica de pedir primero
									al hermano izquierdo y en caso de que no me pueda pasar preguntar al derecho y si tampoco me 
									puede pasar fusiono con nodo izquierdo*/
									//me quedo con la posicion del hermano adyacente izquierdo
									posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
									//me quedo con el nodo hermano adyacente izquierdo
									nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
									//pregunto si el hermano adyacente izquierdo puede cederme un elemento
									if(eval(nodoIzquierdo+".elementos.length-1") >= minElementos)//puede cederme
									{
										//pueden cederme un elemento el hermano izquierdo hago la redistribucion
										//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
										posIntermedia=parseInt(numeroNodo)-1;
										//guardo el elemento del nodo padre 
										elementoPadre=eval(padre+".elementos["+posIntermedia+"]");

										if(eval(nodoIzquierdo+".hijos").length != 0)
										{
											// Internal node!
											// First copy parent divisor into the slot of the deleted element
											eval(expresionCompleta+"="+elementoPadre);
											
											var keysLeft = eval(nodoIzquierdo+".elementos");
											var keysRight = eval(nodo+".elementos");
											var allKeys = keysLeft.concat(keysRight);
											allKeys.sort(function(a,b){return a-b;});
											
											var N = allKeys.length;
											var leftCount = Math.floor((N - 1) / 2);
											var rightCount = N - 1 - leftCount;
											
											var parentKey = allKeys[leftCount];
											var newKeysLeft = allKeys.slice(0, leftCount);
											var newKeysRight = allKeys.slice(leftCount + 1);
											
											// Queue the animations!
											var keysToMove = keysLeft.length - leftCount;
											deshabilitarBotonesBMas();
											encolarOperacionBMas("borrarElementoDeNodoIntermedioConUnderADerBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoPadre+")");
											for (var i = 0; i < keysToMove; i++) {
												var divKey = allKeys[allKeys.length - keysRight.length - i];
												encolarOperacionBMas("redistribuirADerConHijosBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+",'extremo')");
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
										}
										else
										{
											// Leaf node!
											var posABorrarEnNodo = me.calcularPosicionElementoGrafico(expresionCompleta);
											me.borrarElementoDeVector(nodo + ".elementos", posABorrarEnNodo);
											
											var keysLeft = eval(nodoIzquierdo+".elementos");
											var keysRight = eval(nodo+".elementos");
											var allKeys = keysLeft.concat(keysRight);
											allKeys.sort(function(a,b){return a-b;});
											
											var N = allKeys.length;
											var leftCount = Math.floor(N / 2);
											var rightCount = N - leftCount;
											
											var newKeysLeft = allKeys.slice(0, leftCount);
											var newKeysRight = allKeys.slice(leftCount);
											var parentKey = newKeysRight[0];
											
											// Queue the animations!
											var keysToMove = rightCount - keysRight.length;
											deshabilitarBotonesBMas();
											encolarOperacionBMas("borrarElementoDeNodoHojaConUnderADerBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoPadre+")");
											if (vuelta == "normal")
											{
												ejecutarAnimacionBMas();
											}
											for (var i = 0; i < keysToMove; i++) {
												var parentDivisorForAnim = (i == 0) ? elementoPadre : allKeys[leftCount + keysToMove - i];
												encolarOperacionBMas("redistribuirADerBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+parentDivisorForAnim+",'extremo')");
											}
											
											// Update in-memory models
											eval(nodoIzquierdo+".elementos = newKeysLeft");
											eval(nodo+".elementos = newKeysRight");
											eval(padre+".elementos["+posIntermedia+"] = parentKey");
										}
									}else
									{
										/*no puede cederme un elemento el hermano izquierdo por lo tanto le pregunto al hermano
										derecho*/
										//me quedo con la posicion del hermano adyacente derecho
										posicionHermanoDer=parseInt(nodo.substr(nodo.length-2,1))+1;
										//me quedo con el nodo hermano adyacente derecho
										nodoDerecho=nodo.substr(0,nodo.length-2)+posicionHermanoDer+"]";
										//pregunto si el hermano adyacente derecho puede cederme un elemento
										if(eval(nodoDerecho+".elementos.length-1") >= minElementos)//puede cederme
										{
											//pueden cederme un elemento el hermano derecho hago la redistribucion
											//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
											posIntermedia=parseInt(numeroNodo);
											/*guardo el elemento del nodo padre que sera reemplazado por el elemento mas chico del
											nodoDerecho*/
											elementoPadre=eval(padre+".elementos["+posIntermedia+"]");

											if(eval(nodoDerecho+".hijos").length != 0)
											{
												// Internal node! (Behaves like B-Tree but Right-heavy)
												// First copy parent divisor into the slot of the deleted element
												eval(expresionCompleta+"="+elementoPadre);
												
												var keysLeft = eval(nodo+".elementos");
												var keysRight = eval(nodoDerecho+".elementos");
												var allKeys = keysLeft.concat(keysRight);
												allKeys.sort(function(a,b){return a-b;});
												
												var N = allKeys.length;
												var leftCount = Math.floor((N - 1) / 2);
												var rightCount = N - 1 - leftCount;
												
												var parentKey = allKeys[leftCount];
												var newKeysLeft = allKeys.slice(0, leftCount);
												var newKeysRight = allKeys.slice(leftCount + 1);
												
												// Queue the animations!
												var keysToMove = keysRight.length - rightCount;
												deshabilitarBotonesBMas();
												encolarOperacionBMas("borrarElementoDeNodoIntermedioConUnderAIzqBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoPadre+")");
												for (var i = 0; i < keysToMove; i++) {
													var divKey = allKeys[keysLeft.length - 1 + i];
													encolarOperacionBMas("redistribuirAIzqConHijosBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+divKey+",'extremo')");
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
											}
											else
											{
												// Leaf node! (Cede directly without pulling down)
												var posABorrarEnNodo = me.calcularPosicionElementoGrafico(expresionCompleta);
												me.borrarElementoDeVector(nodo + ".elementos", posABorrarEnNodo);
												
												var keysLeft = eval(nodo+".elementos");
												var keysRight = eval(nodoDerecho+".elementos");
												var allKeys = keysLeft.concat(keysRight);
												allKeys.sort(function(a,b){return a-b;});
												
												var N = allKeys.length;
												var leftCount = Math.floor(N / 2);
												
												var newKeysLeft = allKeys.slice(0, leftCount);
												var newKeysRight = allKeys.slice(leftCount);
												var parentKey = newKeysRight[0];
												
												// Queue the animations!
												var keysToMove = leftCount - keysLeft.length;
												deshabilitarBotonesBMas();
												encolarOperacionBMas("borrarElementoDeNodoHojaConUnderAIzqBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoPadre+")");
												if (vuelta == "normal")
												{
													ejecutarAnimacionBMas();
												}
												for (var i = 0; i < keysToMove; i++) {
													var parentDivisorForAnim = (i == 0) ? elementoPadre : allKeys[leftCount - keysToMove + i];
													encolarOperacionBMas("redistribuirAIzqBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+parentDivisorForAnim+",'extremo')");
												}
												
												// Update in-memory models
												eval(nodo+".elementos = newKeysLeft");
												eval(nodoDerecho+".elementos = newKeysRight");
												eval(padre+".elementos["+posIntermedia+"] = parentKey");
											}
										}else
										{
											/*El hermano derecho tampoco puede cederme por lo tanto hago una fusion con el hermano
											izquierdo*/
											//me quedo con la posicion del hermano adyacente izquierdo
											posicionHermanoIzq=parseInt(nodo.substr(nodo.length-2,1))-1;
											//me quedo con el nodo hermano adyacente izquierdo
											nodoIzquierdo=nodo.substr(0,nodo.length-2)+posicionHermanoIzq+"]";
											//me quedo con la posicion del elemento del nodo padre que hace de divisor entre los nodos
											posIntermedia=parseInt(numeroNodo)-1;
											/*me quedo con los elementos del nodo donde esta el elemento a eliminar sin el elemento 
											que se elimina*/
											vectorElementos=new Array();
											for(x=0;x<=eval(nodo+".elementos").length-1;x++)
											{
												if(eval(nodo+".elementos"+"["+x+"]")!=elemento)
												{
													vectorElementos[x]=eval(nodo+".elementos"+"["+x+"]");
												}
											}
											/*me quedo con el elemento que hace de divisor entre los nodos que fusionan*/
											elementoDivisor=eval(padre+".elementos["+posIntermedia+"]");
											/*paso los elementos del nodo donde elimine el elemento sin el elemento eliminado*/
											for(i=0;i<=vectorElementos.length-1;i++)
											{
												eval(nodoIzquierdo+".elementos").push(vectorElementos[i]);
											}
											/*ordeno el nodo*/
											eval(nodoIzquierdo+".elementos").sort(function(a,b){return a-b;});
											if(eval(nodo+".hijos").length!=0)
											{
												hijosRotacion=nodo+".hijos["+0+"]";
												eval(nodoIzquierdo+".hijos").push(eval(hijosRotacion));
												eval(nodoIzquierdo+".elementos").push(elementoDivisor);
												deshabilitarBotonesBMas();
												encolarOperacionBMas("borrarFusionConHermanoIzquierdoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												encolarOperacionBMas("fusionConHermanoIzquierdoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
											}else
											{
												deshabilitarBotonesBMas();
												encolarOperacionBMas("borrarFusionConHermanoIzquierdoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+")");
												ejecutarAnimacionBMas();
												encolarOperacionBMas("fusionConHermanoIzquierdoBMas("+alturaGrafico+","+nodoGrafico+","+posicionElementoGrafico+","+elementoDivisor+",'extremo'"+")");
											}
											/*Elimino el nodo completo donde se encontraba el elemento a eliminar por la fusion*/
											vectorDeHijos=padre+".hijos";
											me.borrarElementoDeVector(vectorDeHijos,numeroNodo);
											/*llamo recursivamente para eliminar el elemento del padre que se unio con la fusion*/
											me.eliminarElemento(elementoDivisor,"recursion","redistribucion","expresion");
										}
										
									}
								}
							}
						}
					}
			}
		}else
		{
			alert("\u00e1rbol vacio");
		}
	}//fin de eliminarElemento
});
