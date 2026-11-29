# Servicio Web de Autenticación (Registro e Inicio de Sesión) — GA7-220501096-AA5-EV01

Este proyecto implementa un servicio web de registro e inicio de sesión compuesto por dos servidores independientes que trabajan en conjunto en entorno local:

1. **Servidor Back-end (`Node.js` + `Express`):** expone los endpoints de registro (`/api/auth/register`) e inicio de sesión (`/api/auth/login`), valida las credenciales, hashea contraseñas con `bcryptjs` y devuelve la respuesta de autenticación satisfactoria o error. Se ejecuta por defecto en **`http://localhost:3000`**.
2. **Servidor Front-end (`React` + `Vite`):** sirve la interfaz web con los formularios de registro e inicio de sesión y consume la API del back-end para mostrar en pantalla los mensajes correspondientes. Se ejecuta por defecto en **`http://localhost:5173`**.

---

## Requisitos previos

* **Node.js** y **npm** instalados en el equipo.
* **Editor de código** (recomendado Visual Studio Code) para abrir y revisar los archivos del proyecto.
* *(Opcional)* **Postman** o **Thunder Client** para probar los endpoints directamente mediante peticiones HTTP.

---

## Cómo abrir y ejecutar el proyecto

Para que la aplicación funcione de forma adecuada, **ambos servidores deben mantenerse encendidos al mismo tiempo** en dos terminales separadas.

### 1. Abrir la carpeta del proyecto
Abre la carpeta raíz del proyecto en **Visual Studio Code** (o ubícate en ella desde la terminal) para acceder a las carpetas `backend` y `frontend`.

### 2. Iniciar el servidor Back-end (Express)
Abre una terminal en la carpeta `backend`, instala las dependencias (si aún no están instaladas), verifica que exista el archivo `.env` con `PORT=3000` y levanta el servidor:

```bash
cd backend
npm install
node server.js
```

Al iniciar correctamente, la consola indicará que el servidor está corriendo en `http://localhost:3000`. **Deja esta terminal abierta** mientras usas o pruebas el sistema.

### 3. Iniciar el servidor Front-end (React + Vite)
Abre una **segunda terminal** en la carpeta `frontend`, instala las dependencias (si aún no están instaladas) y arranca el servidor de desarrollo de Vite:

```bash
cd frontend
npm install
npm run dev
```

Vite mostrará la URL local (normalmente `http://localhost:5173`). Abre ese enlace en tu navegador web.

---

## Verificación de funcionamiento

1. **Desde el navegador (Front-end + Back-end):**
   * Entra a `http://localhost:5173`.
   * Ve a la pestaña **Registrarse**, ingresa un usuario y una contraseña y envía el formulario para crear la cuenta.
   * Cambia a **Iniciar sesión** e ingresa con la contraseña correcta para verificar el mensaje de **autenticación satisfactoria**.
   * Intenta iniciar sesión con una contraseña incorrecta para verificar el mensaje de **error en la autenticación**.
2. **Desde Postman (opcional):**
   * Envía peticiones `POST` a `http://localhost:3000/api/auth/register` y `http://localhost:3000/api/auth/login` con un cuerpo JSON (`{"usuario": "...", "password": "..."}`).