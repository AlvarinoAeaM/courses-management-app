# 📚 Courses Management App

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

Una aplicación moderna para gestión de cursos con interfaz intuitiva y componentes reutilizables.

## ✨ Características Principales

### 📖 Gestión de Cursos
- **CRUD completo** de cursos
- **Categorización** y etiquetado
- **Búsqueda y filtros** avanzados
- **Vista de tarjetas** y lista

### 👨‍🎓 Gestión de Estudiantes
- **Inscripción** a cursos
- **Seguimiento** de progreso
- **Historial** de cursos completados

### 📊 Dashboard Analítico
- **Estadísticas** de cursos
- **Métricas** de participación
- **Gráficos** interactivos
- **Reportes** personalizables

### 🎨 UI/UX Moderna
- **Diseño responsive** para todos los dispositivos
- **Modo oscuro/claro** automático
- **Animaciones** fluidas
- **Componentes** accesibles

## 🛠️ Stack Tecnológico

```
Frontend
├── React 18.3          # Library UI
├── TypeScript 5.8      # Type safety
├── Vite 5.4           # Build tool
├── React Router 6.30   # Navegación
└── TanStack Query 5.83 # Data management

UI/UX
├── shadcn/ui          # Componentes de calidad
├── Radix UI           # Primitivos accesibles
├── Tailwind CSS 3.4   # Styling
├── Lucide React       # Iconos
└── Recharts 2.15      # Gráficos

Forms
├── React Hook Form 7.61
└── Zod 3.25           # Validación
```

## 🚀 Instalación

### Prerrequisitos
- Node.js 18.x o superior
- npm o yarn

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/AlvarinoAeaM/courses-management-app.git
cd courses-management-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en desarrollo**
```bash
npm run dev
```

App disponible en `http://localhost:5173`

### Scripts

```bash
npm run dev          # Desarrollo
npm run build        # Build producción
npm run preview      # Preview build
npm run lint         # ESLint
```

## 📖 Uso

### Gestionar Cursos

1. **Crear Curso**
   - Click en "Nuevo Curso"
   - Completa información
   - Guarda

2. **Editar Curso**
   - Click en curso existente
   - Modifica datos
   - Actualiza

3. **Eliminar Curso**
   - Click en ícono de eliminar
   - Confirma acción

### Inscribir Estudiantes

1. Selecciona un curso
2. Click en "Inscribir Estudiante"
3. Completa formulario
4. Confirma inscripción

## 📁 Estructura

```
courses-management-app/
├── src/
│   ├── components/
│   │   ├── courses/      # Gestión de cursos
│   │   ├── students/     # Gestión de estudiantes
│   │   ├── dashboard/    # Dashboard
│   │   ├── layout/       # Layout components
│   │   └── ui/           # UI components
│   ├── hooks/            # Custom hooks
│   ├── types/            # TypeScript types
│   ├── lib/              # Utilities
│   └── pages/            # App pages
├── public/               # Static assets
└── package.json
```

## 💾 Persistencia

Datos guardados en **localStorage**:
- Cursos
- Estudiantes
- Inscripciones
- Configuraciones

## 🎨 Personalización

### Temas
Modo claro/oscuro con `next-themes`

### Colores
Edita `tailwind.config.ts` para personalizar

## 📝 Roadmap

- [ ] Backend API
- [ ] Autenticación
- [ ] Notificaciones
- [ ] Certificados automáticos
- [ ] Integración con LMS
- [ ] App móvil

## 🚢 Deployment

### Vercel
```bash
vercel
```

### Netlify
```bash
npm run build
# Deploy carpeta dist/
```

## 🤝 Contribuciones

Contribuciones bienvenidas. Abre un PR!

## 📄 Licencia

MIT License

## 👤 Autor

**Enrique Alvarino**
- LinkedIn: [Enrique Alvarino](https://www.linkedin.com/in/abdenago-enrique-alvarino-medina-a1882814b/)
- GitHub: [@AlvarinoAeaM](https://github.com/AlvarinoAeaM)
- Email: alvarinomedina@gmail.com

---

⭐ Si este proyecto te fue útil, considera darle una estrella!

**Última actualización**: Febrero 2026
