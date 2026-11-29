// Cargamos las variables de entorno desde el archivo .env
require('dotenv').config();

const app = require('./src/app');

// Tomamos el puerto del archivo .env o usamos el 3000 por defecto
const PORT = process.env.PORT || 3000;

// Iniciamos el servidor HTTP
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});