# Reto_Asincronico-Calculadora_de_Gastos_Personales

Aplicación web interactiva construida con HTML, CSS y JavaScript que permite registrar, listar y eliminar gastos personales calculando el total en tiempo real, con soporte para persistencia de tema claro/oscuro.


## Estructura del DOM

El documento HTML contiene tres partes principales:

### Header

Contiene el título de la aplicación y el botón para cambiar entre tema claro y oscuro.


### Formulario

Permite ingresar:

- Descripción del gasto.
- Categoría mediante un elemento SELECT.
- Monto del gasto.


El formulario utiliza eventos del DOM para capturar la información ingresada.


### Lista de gastos

Los gastos registrados se agregan dinámicamente mediante JavaScript utilizando:

- createElement()
- innerHTML
- appendChild()


Cada gasto contiene un botón para eliminarlo.


## Funcionamiento del JavaScript

El archivo script.js realiza las siguientes funciones:

### Registro de gastos

Los datos ingresados se almacenan dentro de un arreglo llamado gastos.


### Validaciones

Antes de guardar un gasto se verifica:

- Que la descripción no esté vacía.
- Que el monto sea mayor a cero.


### Cálculo del total

Cada vez que se agrega o elimina un gasto, la función mostrarGastos() actualiza automáticamente el total.


### Eliminación

Cada gasto tiene un identificador único que permite eliminarlo individualmente.


### Tema claro/oscuro

Se utiliza:

classList.toggle()

para agregar o quitar la clase "oscuro".

El tema seleccionado se guarda usando:

localStorage

para mantener la preferencia del usuario.


## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- DOM
- LocalStorage


## Autor

Nombre del estudiante lugar, se escucha el evento `click` directamente en la lista padre (`#expense-list`) y se detecta si la interacción proviene de una clase `.btn-delete`.
