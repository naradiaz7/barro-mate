# Barro Mate

Tienda online de mates y cerámica artesanal. Entrega final del curso de React.

## Funcionalidades
- Catálogo con búsqueda en tiempo real, filtro por categoría y paginador.
- Carrito de compras: agregar, quitar y vaciar.
- Registro e inicio de sesión con Firebase Authentication.
- Panel de gestión (`/admin`), solo para usuarios con sesión iniciada: crear, editar y eliminar productos.
- Diseño adaptable a celular, tablet y escritorio.

## Usuario de prueba
Para entrar al panel de gestión (`/admin`):

- **Correo:** admin@admin.com
- **Contraseña:** admin123

También podés crear una cuenta nueva desde **Registrate**.

**Stack:** React 18, Vite, React Router, Context API, Firebase (Authentication, Firestore y Hosting), React-Bootstrap, styled-components, React Icons y React Helmet (`react-helmet-async`).

## Instalar y ejecutar
Requiere [Node.js](https://nodejs.org) 20 o superior.

```
git clone https://github.com/naradiaz7/barro-mate.git
cd barro-mate/barro-mate
npm install
npm run dev
```

La app queda en http://localhost:5173.

## Configurar Firebase
El archivo `.env` ya tiene los datos del proyecto. Para usar otro, reemplazá sus valores y el nombre del proyecto en `.firebaserc`.

1. En la consola de Firebase, en **Authentication > Método de acceso**, habilitá **Correo electrónico/contraseña**.
2. Creá la base en **Firestore Database**, si no existe.
3. Publicá las reglas de `firestore.rules` (ver "Publicar").
4. Registrate en la app, entrá al **Panel** y tocá **Cargar productos de ejemplo**.

## Publicar
```
npx firebase-tools login
npm run build
npx firebase-tools deploy
```

Esto publica el sitio en Firebase Hosting y reemplaza las reglas de Firestore por las de `firestore.rules`.

## Probar sin tocar los datos reales
Requiere Java. Creá un archivo `.env.local` con `VITE_USE_EMULATORS=true` y ejecutá `npx firebase-tools emulators:start` en otra terminal.

## Estructura
- `src/firebase.js`: conexión con Firebase
- `src/context`: carrito, autenticación y productos
- `src/components`: componentes reutilizables
- `src/pages`: Home, Productos, ProductoDetalle, Carrito, Acceso (login y registro) y Admin
- `public/productos.json`: productos de ejemplo
