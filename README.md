# SmartChef

SmartChef es una aplicación web full-stack diseñada para transformar tu experiencia en la cocina. Utilizando inteligencia artificial, la aplicación sugiere recetas basadas en los ingredientes que ya tienes, ayudando a reducir el desperdicio de alimentos, ahorrar tiempo y fomentar la creatividad culinaria.

Este proyecto fue desarrollado con una arquitectura desacoplada, separando el frontend (React) del backend (Node.js/Express), lo que facilita su mantenimiento y escalabilidad.

## Estructura del Proyecto

El repositorio está organizado como un monorepo con dos directorios principales: `smartchef-frontend` y `smartchef-backend`.

### `smartchef-frontend`

El frontend está construido con React (usando Vite) y sigue una estructura organizada por funcionalidades para aislar las distintas vistas y componentes.

```
smartchef-frontend/
└── src/
    ├── assets/
    ├── components/
    │   └── Header.jsx
    ├── pages/
    │   ├── LandingPage.jsx
    │   ├── Home.jsx
    │   └── ...
    ├── styles/
    │   └── ...
    └── App.jsx
```

* **`App.jsx`**: Es el componente raíz de la aplicación. Su principal responsabilidad es configurar el enrutador (react-router-dom) para gestionar la navegación y renderizar la página correspondiente a la URL actual.

* **`src/components/`**: Almacena componentes de UI reutilizables que son compartidos a través de diferentes páginas. Por ejemplo, Header.jsx define la barra de navegación que se usa en toda la aplicación.

* **`src/pages/`**: Cada archivo en este directorio representa una vista o página completa de la aplicación. Esta separación permite un desarrollo modular y organizado de las distintas funcionalidades (ej. LandingPage.jsx para visitantes, Home.jsx para usuarios autenticados).

* **`src/styles/`**: Contiene los archivos CSS dedicados a cada componente o página, permitiendo un manejo de estilos modular y evitando colisiones.


### `smartchef-backend`

El backend sigue una arquitectura modular que separa las responsabilidades del servidor, la lógica de negocio y el acceso a datos.

```
smartchef-backend/
├── config/
│   └── database.js
├── controllers/
│   └── authController.js
├── middleware/
│   ├── authMiddleware.js
│   └── validation.js
├── models/
│   └── User.js
├── routes/
│   └── authRoutes.js
└── server.js
```

* **`server.js`**: Es el punto de entrada de la aplicación backend. Su responsabilidad es configurar el servidor Express, aplicar middlewares globales (como cors y express.json), establecer la conexión con la base de datos y montar las rutas de la API.

* **`config/`**: Contiene la configuración de la aplicación.

* **`database.js`**: Gestiona la conexión con la base de datos MongoDB a través de Mongoose, manejando la lógica de conexión y errores.

* **`models/`**: Define los esquemas de datos de la aplicación usando Mongoose.

* **`User.js`**: Define la estructura de un usuario en la base de datos. Incluye lógica de negocio del modelo, como la encriptación de contraseñas antes de guardarlas (pre-save hook).

* **`routes/`**: Define los endpoints de la API.

* **`authRoutes.js`**: Agrupa todas las rutas relacionadas con la autenticación (ej. /register, /login, /profile) y las asocia con sus respectivos controladores y middlewares.

* **`controllers/`**: Contiene la lógica de negocio.

* **`authController.js`**: Maneja la lógica para registrar, autenticar y obtener el perfil de un usuario. Es el intermediario entre las peticiones y los modelos de datos.

* **`middleware/`**: Módulos que se ejecutan entre la petición y el controlador.

* **`validation.js`**: Valida que los datos de entrada (ej. email, contraseña) cumplan con el formato y los requisitos esperados.

* **`authMiddleware.js`**: Protege las rutas verificando la validez del token JWT enviado por el cliente.




## Dependencias Principales

### Frontend

* **`react`**: Librería principal para construir la interfaz de usuario.

* **`react-router-dom`**: Para gestionar la navegación y las rutas del lado del cliente.

* **`lucide-react`**: Librería de íconos SVG ligera y personalizable.

### Backend

* **`express`**: Framework para construir el servidor y la API REST.

* **`mongoose`**: ODM para modelar los datos y conectarse a la base de datos MongoDB.

* **`jsonwebtoken`**: Para implementar la autenticación basada en tokens (JWT).

* **`bcryptjs`**: Para encriptar de forma segura las contraseñas de los usuarios.

* **`cors`**: Para permitir que el frontend se comunique con el backend.

* **`dotenv`**: Para gestionar variables de entorno de forma segura.

### Cómo Empezar

Para ejecutar este proyecto, asegúrate de tener los prerrequisitos instalados y sigue estos pasos:

# Prerrequisitos

* **`Node.js (v18 o superior)`**

* **`MongoDB`**

* **`Git`**


# Pasos

1. Clona el repositorio:
   
```sh
git clone [https://github.com/Gonza054/proyecto-SmartChef.git](https://github.com/Gonza054/proyecto-SmartChef.git)
cd proyecto-SmartChef
```

2. Instala y ejecuta el Backend:
   
```sh
cd smartchef-backend
npm install
npm start
```

3. Abre una nueva terminal, instala y ejecuta el Frontend:
   
```sh
cd smartchef-frontend
npm install
npm run dev
```
