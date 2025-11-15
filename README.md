# Registro de Pacientes Veterinaria

Aplicacion creada con React, TypeScript y Zustand para gestionar el registro de pacientes de una clinica veterinaria. Permite agregar, editar y eliminar pacientes mediante un formulario validado con React Hook Form, persistiendo la informacion en el almacenamiento local gracias al middleware de Zustand. Incluye notificaciones con React Toastify y estilos responsivos apoyados en utilidades tipo Tailwind.

## Tecnologias principales

- React 19 + TypeScript
- Vite como bundler
- Zustand con devtools y persist
- React Hook Form para manejo del formulario
- React Toastify para alertas
- Tailwind CSS (via plugin oficial) para estilos

## Requisitos previos

- Node.js 18 o superior
- npm 10 o superior (incluido con Node)
- Git para clonar el repositorio

## Como clonar y ejecutar

```bash
git clone https://github.com/YamilGZ/react-registro-veterinaria-ygz.git
cd react-registro-veterinaria-ygz
npm install
npm run dev
```

El comando `npm run dev` inicia el servidor de desarrollo de Vite y muestra en consola la URL local (por defecto http://localhost:5173). Abre esa direccion en el navegador para usar la aplicacion.

### Scripts adicionales

- `npm run build`: genera la version optimizada en la carpeta `dist`.
- `npm run preview`: sirve localmente la build generada.
- `npm run lint`: ejecuta las reglas de ESLint configuradas.
