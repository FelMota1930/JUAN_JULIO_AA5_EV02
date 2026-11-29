# Especificación de Endpoints — Servicio Web de Autenticación (GA7-220501096-AA5-EV02)

* **Servidor / URL Base (Entorno Local):** `http://localhost:3000`
* **Formato de intercambio de datos:** JSON (`Content-Type: application/json`)
* **Tecnología Back-end:** Node.js + Express

---

## 1. Registro de Usuario

Permite crear una nueva cuenta de usuario validando que los campos no estén vacíos y que el nombre de usuario no haya sido registrado previamente.

* **Método HTTP:** `POST`
* **Ruta relativa:** `/api/auth/register`
* **URL completa:** `http://localhost:3000/api/auth/register`

### Cuerpo de la petición (Request Body — JSON)
```json
{
  "usuario": "aprendiz01",
  "password": "Password123"
}
```

### Posibles respuestas del servidor

* **201 Created (Registro exitoso):**
```json
{
  "autenticado": true,
  "mensaje": "Usuario registrado satisfactoriamente.",
  "usuario": "aprendiz01"
}
```

* **400 Bad Request (Faltan datos obligatorios):**
```json
{
  "autenticado": false,
  "mensaje": "Error: debe proporcionar un usuario y una contraseña."
}
```

* **409 Conflict (Usuario ya existente):**
```json
{
  "autenticado": false,
  "mensaje": "Error: el nombre de usuario ya se encuentra registrado."
}
```

---

## 2. Inicio de Sesión (Autenticación)

Valida las credenciales ingresadas contra los usuarios registrados y retorna confirmación de autenticación satisfactoria o error en la autenticación.

* **Método HTTP:** `POST`
* **Ruta relativa:** `/api/auth/login`
* **URL completa:** `http://localhost:3000/api/auth/login`

### Cuerpo de la petición (Request Body — JSON)
```json
{
  "usuario": "aprendiz01",
  "password": "Password123"
}
```

### Posibles respuestas del servidor

* **200 OK (Autenticación satisfactoria):**
```json
{
  "autenticado": true,
  "mensaje": "Autenticación satisfactoria.",
  "usuario": "aprendiz01"
}
```

* **400 Bad Request (Faltan datos obligatorios):**
```json
{
  "autenticado": false,
  "mensaje": "Error en la autenticación: ingrese usuario y contraseña."
}
```

* **401 Unauthorized (Usuario inexistente o contraseña incorrecta):**
```json
{
  "autenticado": false,
  "mensaje": "Error en la autenticación: usuario o contraseña incorrectos."
}
```

---

## 3. Verificación de Estado del Servicio

Endpoint auxiliar para comprobar que el servidor de Express se encuentra activo y escuchando peticiones.

* **Método HTTP:** `GET`
* **Ruta relativa:** `/`
* **URL completa:** `http://localhost:3000/`

### Respuesta del servidor (`200 OK`)
```json
{
  "mensaje": "Servicio web de autenticación activo."
}
```