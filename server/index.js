const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware CORS - Permitir acceso desde cualquier dispositivo en la red
app.use(cors({
  origin: true, // Permitir cualquier origen
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión a MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sistema-gestion';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB');
    console.log(`Base de datos: ${mongoose.connection.name}`);
  })
  .catch(err => {
    console.error('Error conectando a MongoDB:', err.message);
    console.log('\nVerificar:');
    console.log('   1. Que tu cadena de conexión en .env sea correcta');
    console.log('   2. Que tu IP esté en la whitelist de MongoDB Atlas');
    console.log('   3. Que el usuario y contraseña sean correctos');
    console.log('   4. Que el cluster esté activo en MongoDB Atlas\n');
    process.exit(1);
  });

// Rutas
app.use('/api/clientes', require('./routes/clientes'));
app.use('/api/productos', require('./routes/productos'));
app.use('/api/ventas', require('./routes/ventas'));

// Ruta de prueba
app.get('/api', (req, res) => {
  res.json({ message: 'API del Sistema de Gestión funcionando correctamente' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal!' });
});

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0'; // Escuchar en todas las interfaces

// Obtener la IP local
const os = require('os');
const networkInterfaces = os.networkInterfaces();
let localIP = 'localhost';

// Buscar la primera IP IPv4 que no sea localhost
for (const interfaceName in networkInterfaces) {
  const interfaces = networkInterfaces[interfaceName];
  for (const iface of interfaces) {
    if (iface.family === 'IPv4' && !iface.internal) {
      localIP = iface.address;
      break;
    }
  }
  if (localIP !== 'localhost') break;
}

app.listen(PORT, HOST, () => {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log('🚀 Servidor corriendo correctamente!');
  console.log('═══════════════════════════════════════════════════════');
  console.log(`📍 Local:    http://localhost:${PORT}`);
  console.log(`🌐 Red:      http://${localIP}:${PORT}`);
  console.log(`📡 API:      http://${localIP}:${PORT}/api`);
  console.log('═══════════════════════════════════════════════════════\n');
  console.log('💡 Para acceder desde otros dispositivos:');
  console.log(`   Usa la IP: http://${localIP}:${PORT}`);
  console.log('   (Asegúrate de que estén en la misma red WiFi)\n');
});



