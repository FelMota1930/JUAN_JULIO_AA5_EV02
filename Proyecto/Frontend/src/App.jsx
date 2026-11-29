import { useState } from 'react';
import AuthForm from './components/AuthForm';
import './index.css';

/**
 * Componente principal de la aplicación.
 * Permite alternar entre Registro e Inicio de Sesión y muestra la respuesta del servicio web.
 */
function App() {
  // Controla qué pestaña está activa: 'login' o 'register'
  const [activeTab, setActiveTab] = useState('login');

  // Almacena el último mensaje devuelto por el backend ({ ok: boolean, mensaje: string })
  const [feedback, setFeedback] = useState(null);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setFeedback(null); // Limpia el mensaje anterior al cambiar de pestaña
  };

  return (
    <main className="container">
      <h1>Servicio Web de Autenticación</h1>
      <p className="subtitle">
        Registro e inicio de sesión conectado a Node.js + Express
      </p>

      {/* Selector entre Inicio de Sesión y Registro */}
      <div className="tabs">
        <button
          type="button"
          className={activeTab === 'login' ? 'active' : ''}
          onClick={() => handleTabChange('login')}
        >
          Iniciar sesión
        </button>
        <button
          type="button"
          className={activeTab === 'register' ? 'active' : ''}
          onClick={() => handleTabChange('register')}
        >
          Registrarse
        </button>
      </div>

      {/* Renderiza el formulario correspondiente */}
      {activeTab === 'login' ? (
        <AuthForm
          mode="login"
          title="Inicio de sesión"
          submitLabel="Ingresar"
          onResult={setFeedback}
        />
      ) : (
        <AuthForm
          mode="register"
          title="Registro de usuario"
          submitLabel="Crear cuenta"
          onResult={setFeedback}
        />
      )}

      {/* Mensaje de autenticación satisfactoria o error */}
      {feedback && (
        <div
          role="alert"
          className={`feedback ${feedback.ok ? 'feedback-success' : 'feedback-error'}`}
        >
          {feedback.mensaje}
        </div>
      )}
    </main>
  );
}

export default App;