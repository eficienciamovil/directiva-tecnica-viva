# Directiva Técnica Viva

Sistema digital para consulta, aplicación, revisión y mejora continua de directivas técnicas.

---

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18 + Vite + TypeScript |
| Estilos | Tailwind CSS v3 |
| Backend / BD | Supabase (PostgreSQL + Auth + Storage) |
| IA | OpenAI GPT-4o-mini o Claude Haiku (capa abstracta) |
| Deploy | Vercel (recomendado) |

---

## Requisitos previos

- Node.js 18 o superior
- Una cuenta en [supabase.com](https://supabase.com) (plan gratuito suficiente para desarrollo)
- Una clave API de OpenAI **o** de Anthropic

---

## 1. Clonar e instalar

```bash
cd "Dir Tecn"
npm install
```

---

## 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Editá `.env` con tus valores reales:

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGci...
VITE_AI_PROVIDER=openai          # o: anthropic
VITE_OPENAI_API_KEY=sk-proj-...  # si usás openai
VITE_ANTHROPIC_API_KEY=sk-ant-...# si usás anthropic
```

> **Seguridad:** Para producción, las llamadas a la API de IA deben realizarse desde una Supabase Edge Function o un backend propio, no desde el browser. En este MVP las claves se usan directamente desde el cliente para facilitar el desarrollo local.

---

## 3. Configurar Supabase

### 3.1 Crear proyecto

1. Entrá a [supabase.com](https://supabase.com) y creá un nuevo proyecto.
2. Copiá la **Project URL** y la **anon public key** desde *Settings → API*.

### 3.2 Ejecutar el SQL

1. Abrí el **SQL Editor** en el panel de Supabase.
2. Pegá y ejecutá el contenido completo de `supabase/migrations/001_initial_schema.sql`.
3. Verificá que se crearon las tablas: `directives`, `directive_sections`, `improvement_proposals`, `chat_logs`, `user_profiles`.

### 3.3 Asignar rol de administrador

Después de crear tu primera cuenta desde la app, ejecutá este SQL reemplazando el email:

```sql
UPDATE user_profiles SET role = 'admin' WHERE email = 'tu@email.com';
```

### 3.4 Verificar el Storage bucket

El SQL ya crea el bucket `directives` automáticamente. Verificá en *Storage* que aparece con visibilidad pública.

---

## 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abrí [http://localhost:5173](http://localhost:5173).

---

## 5. Flujo de uso inicial

1. **Registrarse** en `/auth` con tu email institucional.
2. **Asignarse rol admin** vía SQL (paso 3.3).
3. **Subir la directiva** en `/subir-directiva`:
   - Completar los datos generales.
   - Adjuntar el archivo PDF/DOCX/MD.
   - Para PDF/DOCX: pegar el texto completo de la directiva en el campo de texto (necesario para el Asistente IA).
   - Publicar como **Vigente**.
4. **Consultar el Asistente IA** en `/chat` — ya puede responder preguntas sobre la directiva.
5. **Registrar propuestas** en `/propuestas` (acceso público, no requiere login).
6. **Gestionar propuestas** en `/admin` (solo administradores).

---

## 6. Estructura del proyecto

```
src/
├── App.tsx                     # Router principal
├── main.tsx                    # Entry point
├── index.css                   # Tailwind + estilos globales
├── types/
│   └── index.ts                # Tipos TypeScript de dominio
├── lib/
│   └── supabase.ts             # Cliente Supabase
├── utils/
│   └── index.ts                # Helpers, labels, formatters
├── context/
│   └── AuthContext.tsx         # Autenticación global
├── hooks/
│   ├── useDirectives.ts
│   └── useProposals.ts
├── services/
│   ├── ai/
│   │   ├── types.ts            # Interfaz AIProvider (capa abstracta)
│   │   ├── openaiProvider.ts   # Implementación OpenAI
│   │   ├── claudeProvider.ts   # Implementación Anthropic
│   │   └── index.ts            # Factory + system prompt
│   ├── directiveService.ts
│   ├── proposalService.ts
│   ├── storageService.ts
│   └── chatService.ts
├── components/
│   ├── layout/
│   │   ├── Layout.tsx
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   └── LoadingSpinner.tsx
│   └── ProtectedRoute.tsx
└── pages/
    ├── Home.tsx                # Landing con estado de directiva vigente
    ├── Auth.tsx                # Login / Registro
    ├── DirectiveUpload.tsx     # Carga de directiva (admin)
    ├── DirectiveView.tsx       # Visualización + historial
    ├── Chat.tsx                # Asistente IA
    ├── Proposals.tsx           # Formulario de propuestas
    └── Admin.tsx               # Panel de gestión (admin)

supabase/
└── migrations/
    └── 001_initial_schema.sql  # DDL completo + RLS + Storage
```

---

## 7. Rutas de la aplicación

| Ruta | Acceso | Descripción |
|------|--------|-------------|
| `/` | Público | Página de inicio |
| `/auth` | Público | Login / Registro |
| `/directiva` | Público | Directiva vigente + historial |
| `/chat` | Público | Asistente IA |
| `/propuestas` | Público | Formulario de propuestas |
| `/subir-directiva` | Admin | Carga de nueva directiva |
| `/admin` | Admin | Panel de gestión de propuestas |

---

## 8. Roles de usuario

| Rol | Permisos |
|-----|----------|
| `reader` | Ver directiva, consultar IA |
| `proposer` | Todo lo de reader + crear propuestas |
| `admin` | Todo lo anterior + subir directivas + gestionar propuestas |

Los roles nuevos se asignan como `reader` por defecto. El admin puede cambiarlos desde Supabase.

---

## 9. Cambiar proveedor de IA

Para cambiar de OpenAI a Anthropic (o viceversa), solo modificá `.env`:

```env
VITE_AI_PROVIDER=anthropic
```

La interfaz `AIProvider` en `src/services/ai/types.ts` permite agregar nuevos proveedores implementando un solo método `chat()`.

---

## 10. Deploy en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

En el dashboard de Vercel, configurar las mismas variables de entorno que en `.env`.

---

## 11. Características futuras planeadas

- [ ] Buscador semántico con embeddings (pgvector)
- [ ] Extracción automática de texto de PDFs (Edge Function)
- [ ] Panel de métricas (consultas más frecuentes, propuestas por estado)
- [ ] Exportación de propuestas a PDF
- [ ] Flujo de aprobación con múltiples etapas
- [ ] Firma digital / validación de autoridad
- [ ] Notificaciones por email al proponente al cambiar estado
- [ ] Comparación de versiones (diff visual)

---

## 12. Soporte

Si encontrás problemas, revisá:

1. Que las variables de entorno estén correctamente configuradas.
2. Que el SQL de migración se ejecutó completo sin errores.
3. Que el bucket `directives` existe en Supabase Storage con visibilidad pública.
4. Que tu usuario tiene rol `admin` en `user_profiles`.

---

*Directiva Técnica Viva — v1.0.0*
