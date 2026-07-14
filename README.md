# Visualizador Interactivo de Árboles B, B+ y B*

Este proyecto es una herramienta educativa interactiva diseñada para la enseñanza y el aprendizaje visual de las operaciones y el comportamiento de las estructuras de datos de tipo **Árbol B**, **Árbol B+** y **Árbol B***.

Es utilizada en la cátedra de **Fundamentos de Organización de Datos (FOD)** de la **Facultad de Informática, Universidad Nacional de La Plata (UNLP)**.

## Origen y Créditos

Este desarrollo es un **rework** del proyecto original diseñado por **Emanuel Nucilli** (`emanuel.nucilli@gmail.com`). Se han adaptado y corregido algunos aspectos de la lógica de los algoritmos para adecuarse a las necesidades didácticas de la cátedra.

---

## Estructura del Proyecto

El proyecto está construido principalmente con tecnologías web estándar (HTML, CSS, JavaScript y Canvas), utilizando jQuery para la manipulación del DOM e interacción de la interfaz.

La estructura general es la siguiente:

*   [**index.html**](https://github.com/EzequielReale/HEA/blob/main/index.html): Punto de entrada de la aplicación. Contiene la interfaz de usuario con los formularios para crear, insertar, buscar y eliminar claves en los diferentes tipos de árboles, así como los controles específicos del Árbol B* (políticas de redistribución).
*   [**css/**](https://github.com/EzequielReale/HEA/tree/main/css): Hojas de estilo que definen la presentación visual de la herramienta.
*   [**js/**](https://github.com/EzequielReale/HEA/tree/main/js/): Lógica de negocio y visualización.
    *   **Controladores**:
        *   [controladorArbolB.js](https://github.com/EzequielReale/HEA/blob/main/js/controladorArbolB.js), [controladorArbolBEstrella.js](https://github.com/EzequielReale/HEA/blob/main/js/controladorArbolBEstrella.js), y [controladorArbolBMas.js](https://github.com/EzequielReale/HEA/blob/main/js/controladorArbolBMas.js) enlazan las acciones de la UI con la lógica correspondiente.
    *   **Módulos de Árboles**: Cada árbol cuenta con su propio directorio que separa la lógica del modelo de datos de la lógica visual:
        *   [**js/arbolB/**](https://github.com/EzequielReale/HEA/tree/main/js/arbolB): Algoritmos clásicos de inserción, eliminación y búsqueda en árboles B.
        *   [**js/arbolBMas/**](https://github.com/EzequielReale/HEA/tree/main/js/arbolBMas): Adaptación para árboles B+, donde los datos se almacenan únicamente en las hojas y estas se encuentran enlazadas.
        *   [**js/arbolBEstrella/**](https://github.com/EzequielReale/HEA/tree/main/js/arbolBEstrella): Implementación del árbol B* con redistribución previa a la división (políticas Izquierda, Derecha, etc.) y división de tipo 2-a-3.
    *   **Librerías y Helpers**:
        *   [helperArbol.js](https://github.com/EzequielReale/HEA/blob/main/js/helperArbol.js): Lógica de cálculo de coordenadas y renderizado de los nodos sobre el lienzo Canvas.
        *   [configuracion.js](https://github.com/EzequielReale/HEA/blob/main/js/configuracion.js): Configuración de constantes gráficas y de animación.

---

## Cómo Ejecutar el Proyecto

La aplicación se ejecuta del lado del cliente. Para usarla, simplemente abre el archivo [**index.html**](https://github.com/EzequielReale/HEA/blob/main/index.html) en tu navegador web. No requiere la instalación de un servidor web local ni dependencias de backend.
