NodoBEstrella.extensions.push(function(me) {
   me.deDosATres=function(nodoOverflow,nodoHermano,padre,posPadre,numeroNodo,expresion,expresionCompleta,politica,operacion)
   {
	   /*creo un unico vector con los elementos del nodo que desbordo, el separador del padre y los elementos del hermano*/
	   var vectorTotal=new NodoBEstrella();
	   if(operacion=="fusionADerecha")
	   {
			/*paso los elementos del nodo que desbordo a vector total*/
	   		for(var h=0;h<=eval(nodoOverflow+".elementos").length-1;h++)
	   		{
		   		vectorTotal.elementos[h]=eval(nodoOverflow+".elementos["+h+"]");
	   		}
	   		/*paso los hijos del nodo que desbordo a vector total si tiene*/
	   		if(eval(nodoOverflow+".hijos").length !=0)
	   		{
	   			for(var h=0;h<=eval(nodoOverflow+".hijos").length-1;h++)
	   			{
		   			vectorTotal.hijos[h]=eval(nodoOverflow+".hijos["+h+"]");
	   			}
	   		}
	   		/*paso el elemento divisor entre los nodos a vector total*/
	   		vectorTotal.elementos[vectorTotal.elementos.length]=eval(padre+".elementos["+posPadre+"]");
	   		/*paso los elementos del hermano a vector total*/
	   		for(var v=0;v<=eval(nodoHermano+".elementos").length-1;v++)
	   		{
		   		vectorTotal.elementos[vectorTotal.elementos.length]=eval(nodoHermano+".elementos["+v+"]");
	   		}
	   		if(eval(nodoHermano+".hijos").length !=0)
	   		{
	   			/*paso los hijos del hermano a vector total si tiene*/
	   			for(var i=0;i<=eval(nodoHermano+".hijos").length-1;i++)
	   			{
		   			vectorTotal.hijos[vectorTotal.hijos.length]=eval(nodoHermano+".hijos["+i+"]");
	   			}	
	   		}
	   }else
	   {
		   if(operacion=="fusionAIzquierda")
		   {
			   /*paso los elementos del nodo hermano a vector total*/
	   			for(h=0;h<=eval(nodoHermano+".elementos").length-1;h++)
	   			{
		   			vectorTotal.elementos[h]=eval(nodoHermano+".elementos["+h+"]");
	   			}
	   			/*paso los hijos del nodo hermano a vector total si tiene*/
	   			if(eval(nodoHermano+".hijos").length !=0)
	   			{
	   				for(h=0;h<=eval(nodoHermano+".hijos").length-1;h++)
	   				{
		   				vectorTotal.hijos[h]=eval(nodoHermano+".hijos["+h+"]");
	   				}
	   			}
	   			/*paso el elemento divisor entre los nodos a vector total*/
	   			vectorTotal.elementos[vectorTotal.elementos.length]=eval(padre+".elementos["+posPadre+"]");
	   			/*paso los elementos del nodo que desbordo a vector total*/
	   			for(v=0;v<=eval(nodoOverflow+".elementos").length-1;v++)
	   			{
		   			vectorTotal.elementos[vectorTotal.elementos.length]=eval(nodoOverflow+".elementos["+v+"]");
	   			}
	   			if(eval(nodoOverflow+".hijos").length !=0)
	   			{
	   				/*paso los hijos del nodo que desbordo a vector total si tiene*/
	   				for(v=0;v<=eval(nodoOverflow+".hijos").length-1;v++)
	   				{
		   				vectorTotal.hijos[vectorTotal.hijos.length]=eval(nodoOverflow+".hijos["+v+"]");
	   				}
	   			}
		   }
	   }
	   /*creo los tres vectores que representan los nuevos nodos*/
	   var vectorUno=new NodoBEstrella();
	   var vectorDos=new NodoBEstrella();
	   var contadorVectorDos=0;
	   var vectorTres=new NodoBEstrella();
	   var contadorVectorTres=0;
	   for(var h=0;h<=vectorTotal.elementos.length-1;h++)
	   {
		   if(h < dosTercios)
		   {
			   vectorUno.elementos[h]=vectorTotal.elementos[h];
		   }else
		   {
			   if((h > dosTercios)&&(h < dosTercios+dosTercios+1))
		       {
				   vectorDos.elementos[contadorVectorDos]=vectorTotal.elementos[h];
				   contadorVectorDos++;
				}else
				{
					if(h > dosTercios+dosTercios+1)
					{
						vectorTres.elementos[contadorVectorTres]=vectorTotal.elementos[h];
						contadorVectorTres++;
					}
				}
		   }
	   }
	   contadorVectorDos=0;
	   contadorVectorTres=0;
	   if(vectorTotal.hijos.length !=0)
	   {
			for(var h=0;h<=vectorTotal.hijos.length-1;h++)
	   		{
		   		if(h <= dosTercios)
		   		{
			   		vectorUno.hijos[h]=vectorTotal.hijos[h];
		   		}else
		   		{
			   		if((h > dosTercios)&&(h <= dosTercios+dosTercios+1))
		       		{
				   		vectorDos.hijos[contadorVectorDos]=vectorTotal.hijos[h];
				   		contadorVectorDos++;
					}else
						{
							if(h > dosTercios+dosTercios+1)
							{
								vectorTres.hijos[contadorVectorTres]=vectorTotal.hijos[h];
								contadorVectorTres++;
							}
						}
		   			}
	   			}
		}
	   //me quedo con los divisores
	   separadorUno=vectorTotal.elementos[dosTercios];
	   separadorDos=vectorTotal.elementos[dosTercios+dosTercios+1];
	   //borro el elemento separador original
	   me.borrarElementoDeVector(padre+".elementos",posPadre);
	   //inserto los tres nodos creados como hijos del nivel superior
	   if(operacion=="fusionADerecha")
	   {
		   eval(padre+".hijos").splice(numeroNodo,2,vectorUno,vectorDos,vectorTres);
	   }else
	   {
		   	if(operacion=="fusionAIzquierda")
		   	{
				eval(padre+".hijos").splice(numeroNodo-1,2,vectorUno,vectorDos,vectorTres);
			}
		}
	   //llamo a insertar elemento con los dos elementos que deben promocionar
	   //corto expresion para moverme en altura en el arbol
		expresionRecursiva=expresion.substr(0,expresion.length-19)+".elementos";
	   //posicion del nodo padre  que apunta al hijo actual
		posicionNodoPadre=parseInt(expresion.substr(expresion.length-12,1));
		expresionCompleta=expresion.substr(0,expresionCompleta.length-22)+".elementos[0]";
		me.insertoElemento(separadorUno,expresionRecursiva,expresionCompleta,"recursion",politica);
		me.insertoElemento(separadorDos,expresionRecursiva,expresionCompleta,"recursion",politica)
   }//finde deDosATres
   
   me.deTresACuatro = function(nodoOverflow,nodoIzquierdo,nodoDerecho,padre,posIntermedia,posIntermediaSiguiente,numeroNodo,expresion,expresionCompleta,politica)
   	{
		/*creo un unico vector que contendra los elementos del nodoIzquierda, los elementos separadores del padre, los elementos del 
		nodo que desbordo y los elementos del nodo Derecho*/
		vectorTotal=new NodoBEstrella;
		/*paso los elementos del nodo izquierdo al nodo total*/
		for(h=0;h<=eval(nodoIzquierdo+".elementos").length-1;h++)
		{
			vectorTotal.elementos[h]=eval(nodoIzquierdo+".elementos["+h+"]");
		}
		/*si el nodo Izquierdo tiene hijos los paso a vector total*/
		if(eval(nodoIzquierdo+".hijos").length != 0)
		{
			for(h=0;h<=eval(nodoIzquierdo+".hijos").length-1;h++)
			{
				vectorTotal.hijos[h]=eval(nodoIzquierdo+".hijos["+h+"]");
			}
		}
		/*paso el primer elemento divisor a vector total*/
		vectorTotal.elementos[vectorTotal.elementos.length]=eval(padre+".elementos["+posIntermedia+"]");
		/*paso los elementos del vector que desbordo a vector total*/
		for(x=0;x<=eval(nodoOverflow+".elementos").length-1;x++)
		{
			vectorTotal.elementos[vectorTotal.elementos.length]=eval(nodoOverflow+".elementos["+x+"]");
		}
		/*si el nodo que desbordo tiene hijos los paso a vector total*/
		if(eval(nodoOverflow+".hijos").length !=0)
		{
			for(x=0;x<=eval(nodoOverflow+".hijos").length-1;x++)
			{
				vectorTotal.hijos[vectorTotal.hijos.length]=eval(nodoOverflow+".hijos["+x+"]");
			}
		}
		/*paso el segundo elemento divisor a vector total*/
		vectorTotal.elementos[vectorTotal.elementos.length]=eval(padre+".elementos["+posIntermediaSiguiente+"]");
		/*paso los elementos del nodo derecho a vector total*/
		for(j=0;j<=eval(nodoDerecho+".elementos").length-1;j++)
		{
			vectorTotal.elementos[vectorTotal.elementos.length]=eval(nodoDerecho+".elementos["+j+"]");
		}
		/*si tiene paso los hijos del nodo derecho a vector total*/
		if(eval(nodoDerecho+".hijos").length != 0)
		{
			for(j=0;j<=eval(nodoDerecho+".hijos").length-1;j++)
			{
				vectorTotal.hijos[vectorTotal.hijos.length]=eval(nodoDerecho+".hijos["+j+"]");
			}
		}
		/*creo los cuatro nodos que representan los nuevos nodos*/
		vectorUno=new NodoBEstrella;
		vectorDos=new NodoBEstrella;
		vectorTres=new NodoBEstrella;
		vectorCuatro=new NodoBEstrella;
		contadorDos=0;
		contadorTres=0;
		contadorCuatro=0;
		/*separo los elementos del vector total en los 4 nodos*/
		for(var h=0;h<=vectorTotal.elementos.length-1;h++)
		{
			if(h < tresCuartos)
			{
				vectorUno.elementos[h]=vectorTotal.elementos[h];
			}else
			{
				if(( h > tresCuartos)&&( h < tresCuartos+tresCuartos+1))
				{
					vectorDos.elementos[contadorDos]=vectorTotal.elementos[h];
					contadorDos++;
				}else
				{
					if (( h > 2*tresCuartos+1)&&( h < 3*tresCuartos+2))
					{
						vectorTres.elementos[contadorTres]=vectorTotal.elementos[h];
						contadorTres++;
					}else
					{
						if(h > 3*tresCuartos+2)
						{
							vectorCuatro.elementos[contadorCuatro]=vectorTotal.elementos[h];
							contadorCuatro++;
						}
					}
				}
			}
		}
		/*separo los hijos del vector total en los 4 nodos*/
		contadorDos=0;
		contadorTres=0;
		contadorCuatro=0;
		if(vectorTotal.hijos.length !=0)
		{
				for(h=0;h<=vectorTotal.hijos.length-1;h++)
	   			{
		   			if(h <= tresCuartos)
		   			{
			   			vectorUno.hijos[h]=vectorTotal.hijos[h];
		   			}else
		   			{
			   			if((h > tresCuartos)&&(h <= 2*tresCuartos+1))
		       			{
				   			vectorDos.hijos[contadorDos]=vectorTotal.hijos[h];
				   			contadorDos++;
						}else
						{
							if ((h > 2*tresCuartos+1)&&( h <= 3*tresCuartos+2))
							{
								vectorTres.hijos[contadorTres]=vectorTotal.hijos[h];
								contadorTres++;
							}else
							{
								if (h > 3*tresCuartos+2)
								{
									vectorCuatro.hijos[contadorCuatro]=vectorTotal.hijos[h];
									contadorCuatro++;
								}
							}
						}
		   			}
	   			}
		   }
		   /*me quedo con los elementos separadores*/
		   separadorUno=vectorTotal.elementos[tresCuartos];
		   separadorDos=vectorTotal.elementos[tresCuartos+tresCuartos+1];
		   separadorTres=vectorTotal.elementos[tresCuartos+tresCuartos+tresCuartos+2];
		   /*borro los elementos separadores del padre*/
		   me.borrarElementoDeVector(padre+".elementos",posIntermedia);
		   me.borrarElementoDeVector(padre+".elementos",posIntermedia);
		   /*inserto los nodos creados*/
		   eval(padre+".hijos").splice(numeroNodo-1,3,vectorUno,vectorDos,vectorTres,vectorCuatro);
		   //llamo a insertar elemento con los tres elementos que deben promocionar
	   		//corto expresion para moverme en altura en el arbol
			expresionRecursiva=expresion.substr(0,expresion.length-19)+".elementos";
	   		//posicion del nodo padre  que apunta al hijo actual
			posicionNodoPadre=parseInt(expresion.substr(expresion.length-12,1));
			expresionCompleta=expresion.substr(0,expresionCompleta.length-22)+".elementos[0]";
			me.insertoElemento(separadorUno,expresionRecursiva,expresionCompleta,"recursion",politica);
			me.insertoElemento(separadorDos,expresionRecursiva,expresionCompleta,"recursion",politica);
			me.insertoElemento(separadorTres,expresionRecursiva,expresionCompleta,"recursion",politica)
	}//fin de deTresACuatro
});
