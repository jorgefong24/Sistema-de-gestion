# 📱 Acceso desde Otros Dispositivos

## ✅ Configuración Completada

El sistema ya está configurado para ser accesible desde cualquier dispositivo en tu red local.

## 🚀 Cómo Acceder

### Paso 1: Iniciar el Sistema

Ejecuta el sistema normalmente:
```bash
npm run dev
```

### Paso 2: Ver la IP del Servidor

Cuando inicies el servidor, verás un mensaje como este:
```
═══════════════════════════════════════════════════════
🚀 Servidor corriendo correctamente!
═══════════════════════════════════════════════════════
📍 Local:    http://localhost:5000
🌐 Red:      http://192.168.1.100:5000
📡 API:      http://192.168.1.100:5000/api
═══════════════════════════════════════════════════════

💡 Para acceder desde otros dispositivos:
   Usa la IP: http://192.168.1.100:5000
   (Asegúrate de que estén en la misma red WiFi)
```

**Anota la IP que aparece en "🌐 Red"** (ejemplo: `192.168.1.100`)

### Paso 3: Acceder desde Otros Dispositivos

#### Desde un Teléfono/Tablet:

1. **Conéctate a la misma red WiFi** que tu computadora
2. Abre el navegador (Chrome, Safari, etc.)
3. Ingresa la URL: `http://TU_IP:3000`
   - Ejemplo: `http://192.168.1.100:3000`
4. ¡Listo! Deberías ver la aplicación

#### Desde otra Computadora:

1. **Conéctate a la misma red WiFi**
2. Abre el navegador
3. Ingresa: `http://TU_IP:3000`
4. ¡Listo!

## 🔧 Solución de Problemas

### ❌ No puedo acceder desde mi teléfono

**Verifica:**

1. **Misma red WiFi:**
   - Tu computadora y tu teléfono deben estar en la misma red WiFi
   - No uses datos móviles en el teléfono

2. **Firewall de Windows:**
   - El firewall puede estar bloqueando las conexiones
   - Ve a: Configuración → Firewall de Windows → Permitir una aplicación
   - Permite Node.js y el puerto 3000 y 5000

3. **IP correcta:**
   - Asegúrate de usar la IP que muestra el servidor (no localhost)
   - La IP puede cambiar si te desconectas y reconectas al WiFi

4. **Puertos correctos:**
   - Frontend (React): Puerto **3000**
   - Backend (API): Puerto **5000**
   - Usa el puerto 3000 para acceder desde otros dispositivos

### 🔥 Configurar Firewall de Windows

1. Presiona `Win + R`
2. Escribe: `wf.msc` y presiona Enter
3. Click en "Reglas de entrada" → "Nueva regla"
4. Selecciona "Puerto" → Siguiente
5. TCP → Puertos específicos: `3000,5000` → Siguiente
6. "Permitir la conexión" → Siguiente
7. Marca todas las casillas → Siguiente
8. Nombre: "Sistema de Gestión" → Finalizar

### 📱 Obtener tu IP Manualmente

**En Windows:**
```bash
ipconfig
```
Busca "Dirección IPv4" en la sección de tu adaptador WiFi/Ethernet.

**En Mac/Linux:**
```bash
ifconfig
# o
ip addr
```

## 💡 Consejos

1. **IP estática (opcional):**
   - Si tu IP cambia frecuentemente, configura una IP estática en tu router
   - Esto evitará tener que cambiar la URL cada vez

2. **Acceso rápido:**
   - Guarda la URL como favorito en tu teléfono
   - Ejemplo: `http://192.168.1.100:3000`

3. **Seguridad:**
   - Esta configuración es para desarrollo local
   - Solo funciona en tu red WiFi privada
   - No expone tu aplicación a Internet

## 🎯 Resumen Rápido

1. ✅ Inicia el sistema: `npm run dev`
2. ✅ Anota la IP que muestra el servidor (ej: `192.168.1.100`)
3. ✅ Conecta tu dispositivo a la misma WiFi
4. ✅ Abre: `http://TU_IP:3000` en el navegador del dispositivo
5. ✅ ¡Disfruta!

## 📝 Nota Importante

- El frontend (React) corre en el puerto **3000**
- El backend (API) corre en el puerto **5000**
- Para acceder desde otros dispositivos, usa el puerto **3000**
- El sistema detecta automáticamente la IP y se conecta al backend correcto

