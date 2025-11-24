# CITEIN Backend - API REST

Servidor Node.js/Express que proporciona las APIs para la aplicación móvil CITEIN.

## 📋 Requisitos

- Node.js >= 20
- npm o yarn
- MongoDB (opcional, actualmente usa JSON local)

## 🚀 Instalación

### 1. Instalar Dependencias

```bash
cd Final_backend
npm install
```

### 2. Configurar Variables de Entorno

Edita el archivo `.env`:

```env
PORT=3000
HOST=localhost
# Para permitir acceso desde dispositivos:
# HOST=0.0.0.0
```

### 3. Ejecutar el Servidor

**Modo Desarrollo (con auto-reload):**
```bash
npm run dev
```

**Modo Producción:**
```bash
node index.js
```

El servidor estará disponible en `http://localhost:3000`

## 📡 Endpoints Disponibles

### GET /api/conferencias
Obtiene todas las actividades/conferencias.

**Respuesta:**
```json
[
  {
    "id": 1,
    "titulo": "Registro y Entrega de Brazaletes",
    "ponente": "Comité Organizador",
    "horario": "07:30 - 09:00",
    "lugar": "Laboratorio de Prototipos",
    "descripcion": "Solo en este horario se entrega brazalete...",
    "categoria": "Logística"
  },
  ...
]
```

### GET /api/conferencias/:id
Obtiene los detalles de una actividad específica.

**Parámetros:**
- `id` (number): ID de la actividad

**Respuesta:**
```json
{
  "id": 1,
  "titulo": "Registro y Entrega de Brazaletes",
  "ponente": "Comité Organizador",
  "horario": "07:30 - 09:00",
  "lugar": "Laboratorio de Prototipos",
  "descripcion": "Solo en este horario...",
  "categoria": "Logística"
}
```

### GET /
Ruta de prueba - verifica que el servidor está funcionando.

## 🔧 Estructura del Proyecto

```
Final_backend/
├── index.js                 # Punto de entrada
├── routes/
│   └── conferencias.js      # Rutas de actividades
├── data/
│   └── conferencias.json    # Base de datos JSON
├── .env                     # Variables de entorno
├── package.json             # Dependencias
└── node_modules/
```

## 🗂️ Datos de Ejemplo (conferencias.json)

El archivo contiene un array de conferencias con la siguiente estructura:

```json
{
  "id": 1,
  "titulo": "Título de la actividad",
  "ponente": "Nombre del ponente",
  "horario": "HH:MM - HH:MM",
  "lugar": "Ubicación del evento",
  "descripcion": "Descripción detallada",
  "categoria": "Categoría (Logística, Competencia, etc.)"
}
```

## 🔄 Agregar Nuevas Actividades

Edita el archivo `data/conferencias.json` y agrega un nuevo objeto al array:

```json
{
  "id": 8,
  "titulo": "Nueva Actividad",
  "ponente": "Nombre del Ponente",
  "horario": "13:00 - 14:00",
  "lugar": "Lugar de la actividad",
  "descripcion": "Descripción de la actividad",
  "categoria": "Categoría"
}
```

## 🐛 Troubleshooting

### Puerto 3000 ya en uso
```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### CORS Error
Asegúrate de que CORS está habilitado en `index.js`:
```javascript
app.use(cors()); // Permite peticiones desde cualquier origen
```

### Errores de Conexión desde la App
1. Verifica que el servidor está corriendo
2. Revisa la IP correcta en `services.ts` de la app
3. Para emulador: usa `10.0.2.2` en lugar de `localhost`
4. Para dispositivo: usa la IP local del computador

## 📝 Scripts

```bash
npm run dev      # Ejecuta con nodemon (desarrollo)
npm start        # Ejecuta node directamente
```

## 🔌 Middleware

- **CORS**: Permite peticiones desde cualquier origen
- **Express JSON**: Parsea requests con formato JSON

## 📦 Dependencias

- **express**: Framework web
- **cors**: Manejo de CORS
- **dotenv**: Carga de variables de entorno
- **nodemon** (dev): Auto-reload en cambios

## 🚀 Despliegue

Para desplegar a producción:

1. Configura las variables de entorno
2. Ejecuta `node index.js`
3. Asegúrate de tener HTTPS en producción
4. Configura el firewall para permitir puerto 3000

## 📞 Soporte

Para problemas o preguntas sobre el backend, contacta al equipo de desarrollo.