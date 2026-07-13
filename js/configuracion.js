var arbol;

function ajustarTamanioCanvas(canvas) {
	var maxRight = 0;
	var maxBottom = 0;
	var container = document.getElementById("contenedor");
	var posicionContenedor = position(container);
	$("#contenedor").find("div").each(function(i){
		var idActual = $(this).attr("id");
		if (idActual && idActual[0] === "N") {
			var pos = position(this);
			var left = pos.left - posicionContenedor.left;
			var top = pos.top - posicionContenedor.top;
			var width = $(this).outerWidth() || 0;
			var height = $(this).outerHeight() || 0;
			if (left + width > maxRight) {
				maxRight = left + width;
			}
			if (top + height > maxBottom) {
				maxBottom = top + height;
			}
		}
	});
	var containerWidth = $("#wrapperContenedor").width() || 1000;
	var containerHeight = $("#wrapperContenedor").height() || 500;
	var newWidth = Math.max(containerWidth, maxRight + 100);
	var newHeight = Math.max(containerHeight, maxBottom + 100);
	if (canvas.width !== newWidth || canvas.height !== newHeight) {
		canvas.width = newWidth;
		canvas.height = newHeight;
		if (typeof contexto !== 'undefined' && contexto) {
			contexto.strokeStyle = '#CCC';
			contexto.lineWidth   = 2;
		}
	}
}

function borrarEnlacesConAjuste(canvas) {
	var containerWidth = $("#wrapperContenedor").width() || 1000;
	var containerHeight = $("#wrapperContenedor").height() || 500;
	canvas.width = containerWidth;
	canvas.height = containerHeight;
}

function soloNumeros(e)
{
	
	var keynum = window.event ? window.event.keyCode : e.which;
	if ( keynum == 8 ) return true;
		return /\d/.test(String.fromCharCode(keynum));
}

function soloNumerosEInsercion(e)
{
	
	var keynum = window.event ? window.event.keyCode : e.which;
	if(keynum == 13)//aprieta enter
	{
		if(arbol!==undefined)
		{
			if(document.getElementById("numeroAInsertar").value!='')
			{
				arbol.insertarElemento(parseInt(document.getElementById("numeroAInsertar").value));
			}else
			{
				alert("No Ingresaste ning\u00fan n\u00famero para insertar en el \u00e1rbol");
			}
		}else
		 {
			 alert("Cree el \u00e1rbol antes de insertar un elemento");
			 }
	}
	if ( keynum == 8 ) return true;
		return /\d/.test(String.fromCharCode(keynum));
}

function resetearCampos()
{
	document.getElementById('tipoArbol').value='arbolB';
	document.getElementById('orden').value='';
	document.getElementById('numeroAInsertar').value='';
	document.getElementById('numeroAEliminar').value='';
	document.getElementById('numeroABuscar').value='';
}

function resetearCamposOperacion()
{
	document.getElementById('numeroAInsertar').value='';
	document.getElementById('numeroAEliminar').value='';
	document.getElementById('numeroABuscar').value='';
}

$(document).ready(function (){
	resetearCampos();
	$("#insertar").click(function() { 
		if(arbol!=undefined)
		{
			if(arbolLimpio)
			{
				if(document.getElementById("numeroAInsertar").value!='')
				{
						if(document.getElementById('tipoArbol').value=='arbolB*')
						{
							politica=obtenerPolitica();
							arbol.insertarElemento(parseFloat(document.getElementById("numeroAInsertar").value),politica);
							resetearCamposOperacion();
						}else
						{
							arbol.insertarElemento(parseFloat(document.getElementById("numeroAInsertar").value));
							resetearCamposOperacion();
						}
					
				}else
				{
					alert("Ingrese un n\u00famero para insertar en el \u00e1rbol");
				}
			}else
			{
				alert("Debe limpiar el \u00e1rbol antes de insertar un elemento nuevo");
			}
		}else
		{
			alert("Cree el \u00e1rbol antes de insertar un elemento");
		}
     });
	
	$("#busco").click(function() { 
		if(arbolLimpio==true)
		{
			if(arbol!=undefined)
			{
				if(document.getElementById("numeroABuscar").value!='')
				{
					arbolLimpio=false;
					arbol.buscarElementoEnArbol(parseInt(document.getElementById("numeroABuscar").value));
				}else
				{
					alert("Ingrese un n\u00famero para buscar en el \u00e1rbol");
				}
			}else
			{
				alert("Cree el \u00e1rbol antes de buscar un elemento");
			}
		}else
		{
			alert("Debe limpiar el \u00e1rbol antes de realizar otra b\u00fasqueda");
		}
     });
	
	$("#resetear").click(function() { 
		if(arbol!=undefined)
		{
			arbolLimpio=true;
			var tipo = document.getElementById('tipoArbol').value;
			if(tipo=='arbolB')
			{
				rollBack();
			}else if(tipo=='arbolB+')
			{
				rollBackBMas();
			}else
			{
				rollBackEstrella();
			}
			resetearCamposOperacion();
		}else
		{
			alert("No se ha creado el \u00e1rbol");
		}
     });
	
	$("#crearArbol").click(function() { 
		if(!arbolLimpio)
		{
			alert("Debe limpiar el \u00e1rbol antes de crear uno nuevo");
			return;
		}

		var orden = parseInt(document.getElementById("orden").value);
		if(isNaN(orden) || orden < 4)
		{
			alert("El \u00e1rbol a crear debe tener al menos orden 4");
			return;
		}

		var tipo = document.getElementById('tipoArbol').value;

		if(arbol==undefined)
		{
			crearYSetearArbol(tipo, orden);
		}else
		{
			var desicion=confirm("Ya existe un \u00e1rbol creado. Realmente desea crear un \u00e1rbol nuevo y destruir el actual?");
			if(desicion)
			{
				arbol.destruirArbolActual();
				crearYSetearArbol(tipo, orden);
			}else
			{
				if(tipoArbol=="arbolB")
				{
					document.getElementById('tipoArbol').selectedIndex=0;
					$("#opcionesArbolEstrella").addClass("nadaEstrella").removeClass("todoEstrella");
				}else if(tipoArbol=="arbolB+")
				{
					document.getElementById('tipoArbol').selectedIndex=1;
					$("#opcionesArbolEstrella").addClass("nadaEstrella").removeClass("todoEstrella");
				}else
				{
					document.getElementById('tipoArbol').selectedIndex=2;
					$("#opcionesArbolEstrella").addClass("todoEstrella").removeClass("nadaEstrella");
				}
			}
		}
     });

	function crearYSetearArbol(tipo, orden) {
		creoArbol();
		var politica=obtenerPolitica();
		deshabilitarPoliticas();
		if(tipo=='arbolB')
		{
			arbol.setearValores(orden, politica);
			tipoArbol="arbolB";
		}else if(tipo=='arbolB+')
		{
			arbol.setearValoresBMas(orden, politica);
			tipoArbol="arbolB+";
		}else
		{
			arbol.setearValoresEstrella(orden,politica);
			tipoArbol="arbolB*";
		}
	}
	
	$("#eliminar").click(function() { 
			if(arbol!=undefined)
			{
				if(arbolLimpio)
				{
					if(document.getElementById("numeroAEliminar").value!='')
					{
		
						arbol.eliminarElemento(parseInt(document.getElementById("numeroAEliminar").value),"normal","sinIntercambio","expresion");  
						resetearCamposOperacion();
					
					}else
					{
						alert("Ingrese un n\u00famero para eliminar del \u00e1rbol");
					}
				}else
				{
					alert("Debe limpiar el \u00e1rbol antes de eliminar un elemento");
				}
			}else
			{
				alert("Cree el \u00e1rbol antes de eliminar un elemento");
			}
		
     });
	
})

function creoArbol()
{
	var tipo = document.getElementById('tipoArbol').value;
	if(tipo === 'arbolB')
	{
		arbol=new NodoB();
	}else if(tipo === 'arbolB+')
	{
		arbol=new NodoBMas();
	}else if(tipo === 'arbolB*')
	{
		arbol=new NodoBEstrella();
	}
}

function obtenerPolitica()
{
	for(var i=0;i<document.getElementById('form1').politica.length;i++)
	{
		if(document.getElementById('form1').politica[i].checked)
		{
			 poli=document.getElementById('form1').politica[i].value;
		}
	}
	return poli;
}

function deshabilitarPoliticas()
{
	
	for(var i=0;i<document.getElementById('form1').politica.length;i++)
	{
		document.getElementById('form1').politica[i].disabled=true;
		
	}
}

function habilitarPoliticas()
{
	for(var i=0;i<document.getElementById('form1').politica.length;i++)
	{
		document.getElementById('form1').politica[i].disabled=false;
		
	}
}