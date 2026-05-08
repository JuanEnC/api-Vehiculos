# 🚗 API REST de Gestión de Vehículos

Una aplicación *full-stack* construida con **Node.js** y **Express** que implementa una API RESTful para la gestión de un inventario de vehículos. Este proyecto incluye el servidor *backend* (con almacenamiento en memoria basado en POO) y un cliente *frontend* estático que consume los servicios mediante `Fetch API`.

## ✨ Características Principales

* **Servidor Express Modular:** Implementación de rutas RESTful estandarizadas con el framework web Express (v5.2.1).
* **Arquitectura POO:** Lógica de negocio encapsulada en clases (`Vehiculo` e `Inventario`), promoviendo un código limpio y escalable.
* **Almacenamiento en Memoria:** Gestión temporal del inventario utilizando arrays y métodos nativos de ES6 (`find`, `findIndex`, `splice`).
* **Cliente Frontend Integrado:** Interfaz web alojada en la carpeta `public` que permite interactuar visualmente con la API (Agregar, Listar, Buscar y Eliminar vehículos).
* **Manejo de Errores y Códigos de Estado:** Respuestas HTTP adecuadas según la situación (e.g., `201 Created`, `400 Bad Request`, `404 Not Found`, `409 Conflict`).

## 🛠️ Tecnologías y Herramientas

* **Entorno de Ejecución:** Node.js
* **Backend:** Express.js, CORS (Middlewares)
* **Frontend:** HTML5, JavaScript Vanilla (ES6)
* **Módulos:** Configurado con `"type": "module"` en `package.json` para uso de `import/export`.

## 📡 Endpoints de la API

La API expone los siguientes endpoints bajo la ruta base `http://localhost:3000`:

| Método | Endpoint | Descripción | Body (JSON) |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Verifica que la API esté funcionando. | N/A |
| **GET** | `/vehiculo` | Retorna la lista completa de vehículos. | N/A |
| **GET** | `/vehiculo/:placa` | Busca y retorna un vehículo específico por su placa. | N/A |
| **POST** | `/vehiculo` | Registra un nuevo vehículo en el inventario. | `{ "placa": "", "marca": "", "modelo": "" }` |
| **DELETE** | `/vehiculo/:placa` | Elimina un vehículo existente usando su placa. | N/A |

## 📂 Arquitectura del Proyecto

```text
api-Vehiculos/
├── public/              # Archivos estáticos del cliente (Frontend)
│   ├── js/
│   │   └── app.js       # Lógica del cliente y consumo de la API (Fetch)
│   └── index.html       # Interfaz de usuario (Formulario)
├── inventario.js        # Clase Inventario: Lógica de almacenamiento
├── vehiculo.js          # Clase Vehiculo: Modelo de datos
├── server.js            # Punto de entrada de la aplicación Express
└── package.json         # Configuración y dependencias del proyecto Node
```
## ⚙️ Instalación y Uso Local
Para correr este proyecto en tu entorno local, asegúrate de tener Node.js instalado.

Clona el repositorio:

```Bash
git clone [https://github.com/JuanEnC/api-Vehiculos.git](https://github.com/JuanEnC/api-Vehiculos.git)
```
Navega al directorio del proyecto:

```Bash
cd api-Vehiculos
```
Instala las dependencias necesarias (Express y CORS):

```Bash
npm install
```
Inicia el servidor utilizando el script configurado:

```Bash
npm test
```
(El servidor se iniciará en el puerto 3000).

Abre tu navegador web e ingresa a http://localhost:3000 para utilizar la interfaz gráfica o consume los endpoints directamente a través de herramientas como Postman o cURL.

## 👤 Autor
JuanEnC - Estudiante de Ingeniería de Software | Universidad de Colima - Perfil de GitHub

Contacto: jlopezdecardenas@ucol.mx
