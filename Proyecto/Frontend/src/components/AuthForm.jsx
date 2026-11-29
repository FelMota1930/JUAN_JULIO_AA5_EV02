import { useState } from 'react';

/**
 * Componente de formulario para registro o inicio de sesión.
 * Recibe:
 * - mode: 'register' o 'login'
 * - title: título visible del formulario
 * - submitLabel: texto del botón de envío
 * - onResult: función que recibe el resultado de la petición al backend
 */
function AuthForm({ mode, title, submitLabel, onResult }) {
  // Estados locales para capturar los valores de los campos y el estado de carga
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);

  // Define el endpoint según si el usuario está registrándose o iniciando sesión
  const endpoint =
    mode === 'register'
      ? 'http://localhost:3000/api/auth/register'
      : 'http://localhost:3000/api/auth/login';

  // Maneja el envío del formulario hacia el servicio web en Express
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que la página se recargue
    setCargando(true);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ usuario, password }),
      });

      const data = await response.json();

      // Enviamos el resultado a App.jsx para mostrar el mensaje en pantalla
      onResult({
        ok: response.ok && Boolean(data.autenticado),
        mensaje:
          data.mensaje ||
          (response.ok
            ? 'Operación completada correctamente.'
            : 'Error en la autenticación.'),
      });

      // Limpiamos los campos si la operación fue exitosa
      if (response.ok) {
        setUsuario('');
        setPassword('');
      }
    } catch (error) {
      // Se ejecuta si el servidor de Express está apagado o hay error de red
      console.error('Error al conectar con el servicio web:', error);
      onResult({
        ok: false,
        mensaje:
          'Error de conexión: no se pudo comunicar con el servicio web (verifica que el backend esté encendido).',
      });
    } finally {
      setCargando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-card">
      <h2>{title}</h2>

      <div className="form-group">
        <label htmlFor={`${mode}-usuario`}>Usuario</label>
        <input
          id={`${mode}-usuario`}
          type="text"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          placeholder="Ej. aprendiz01"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor={`${mode}-password`}>Contraseña</label>
        <input
          id={`${mode}-password`}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Ingresa tu contraseña"
          required
        />
      </div>

      <button type="submit" disabled={cargando}>
        {cargando ? 'Enviando...' : submitLabel}
      </button>
    </form>
  );
}

export default AuthForm;