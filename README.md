# Sistema de Gestión

Sistema de gestión completo con frontend React y backend Node.js/Express.

## Características

- ✅ Gestión de Clientes
- ✅ Gestión de Productos
- ✅ Gestión de Ventas
- ✅ Dashboard con estadísticas
- ✅ Interfaz moderna y responsive

## Tecnologías

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT para autenticación (preparado)

### Frontend
- React
- React Router
- Axios
- CSS moderno

## Instalación

### Prerrequisitos
- Node.js (v14 o superior)
- MongoDB (local o remoto)
- npm o yarn

### Pasos

1. **Instalar dependencias del proyecto raíz:**
   ```bash
   npm install
   ```

2. **Instalar dependencias del servidor:**
   ```bash
   cd server
   npm install
   ```

3. **Instalar dependencias del cliente:**
   ```bash
   cd ../client
   npm install
   ```

   O instalar todo de una vez:
   ```bash
   npm run install-all
   ```

4. **Configurar variables de entorno:**
   
   Copia el archivo `.env.example` en la carpeta `server`:
   ```bash
   cd server
   copy .env.example .env
   ```
   
   Edita el archivo `.env` y configura:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/sistema-gestion
   JWT_SECRET=tu_secreto_jwt_aqui
   ```

5. **Iniciar MongoDB:**
   
   Asegúrate de que MongoDB esté corriendo. Si usas MongoDB local:
   ```bash
   mongod
   ```

## Ejecución

### Desarrollo

Para ejecutar tanto el servidor como el cliente simultáneamente:
```bash
npm run dev
```

O ejecutar por separado:

**Servidor (puerto 5000):**
```bash
npm run server
```

**Cliente (puerto 3000):**
```bash
npm run client
```

### Producción

1. **Compilar el frontend:**
   ```bash
   cd client
   npm run build
   ```

2. **Iniciar el servidor:**
   ```bash
   cd server
   npm start
   ```

## Estructura del Proyecto

```
sistema-gestion/
├── server/
│   ├── models/          # Modelos de MongoDB
│   ├── routes/          # Rutas de la API
│   ├── index.js         # Punto de entrada del servidor
│   └── package.json
├── client/
│   ├── public/          # Archivos públicos
│   ├── src/
│   │   ├── components/  # Componentes React
│   │   ├── services/    # Servicios API
│   │   └── App.js       # Componente principal
│   └── package.json
└── package.json         # Scripts del proyecto raíz
```

## API Endpoints

### Clientes
- `GET /api/clientes` - Obtener todos los clientes
- `GET /api/clientes/:id` - Obtener un cliente
- `POST /api/clientes` - Crear cliente
- `PUT /api/clientes/:id` - Actualizar cliente
- `DELETE /api/clientes/:id` - Eliminar cliente

### Productos
- `GET /api/productos` - Obtener todos los productos
- `GET /api/productos/:id` - Obtener un producto
- `POST /api/productos` - Crear producto
- `PUT /api/productos/:id` - Actualizar producto
- `DELETE /api/productos/:id` - Eliminar producto

### Ventas
- `GET /api/ventas` - Obtener todas las ventas
- `GET /api/ventas/:id` - Obtener una venta
- `POST /api/ventas` - Crear venta
- `PUT /api/ventas/:id/estado` - Actualizar estado de venta

## Licencia

ISC



