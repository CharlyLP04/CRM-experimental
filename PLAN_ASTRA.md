# 🚀 Plan Maestro: Personalización y Evolución de Twenty CRM para Astra

> **Objetivo:** Transformar el repositorio de código abierto [twentyhq/twenty](https://github.com/twentyhq/twenty) en el CRM y sistema operativo comercial propio de la empresa, aplicando *white-labeling* integral, modelado de negocio personalizado y un roadmap de mejoras tecnológicas y de IA.
>
> **Destinatario ejecutor:** Diseñado para **GPT-6 Astra** y agentes autónomos, siguiendo los estándares de `AGENTS.md` y las directivas de calidad (`autonomous-tdd`, `cross-package-refactor`, `security-critic-audit`).

---

## 🏗️ 1. Mapeo Arquitectónico del Repositorio (Monorepo Nx + Yarn 4)

Twenty es un monorepo TypeScript estructurado con Nx. Las áreas de intervención clave son:

```mermaid
flowchart TD
    subgraph Frontend ["packages/twenty-front (React SPA + Vite + Jotai + Linaria)"]
        UI_BRAND["Vistas, Auth, Favicon, Sidebar, Login"]
        DASHBOARDS["Dashboards y Vistas Kanban/Tabla"]
    end

    subgraph DesignSystem ["packages/twenty-ui (Tokens & Componentes)"]
        THEME["Tokens de Color, Tipografía, Logos, Botones"]
    end

    subgraph Backend ["packages/twenty-server (NestJS + GraphQL + BullMQ)"]
        AUTH_MAIL["Plantillas de Correo, Metadata, Seeding"]
        API_JOBS["APIs REST/GraphQL, Workers de Fondo, Webhooks"]
    end

    subgraph SDK ["packages/twenty-sdk & twenty-shared"]
        MODELS["Objetos de Negocio, Schemas Zod, Lógica Común"]
    end

    DesignSystem --> Frontend
    Backend <--> Frontend
    SDK --> Backend
    SDK --> Frontend
```

| Paquete | Rol | Modificaciones necesarias |
| :--- | :--- | :--- |
| `packages/twenty-ui` | Sistema de componentes y tokens | Colores primarios/secundarios, fuentes corporativas, librerías de iconos y componentes base. |
| `packages/twenty-front` | Frontend React (Vite) | Pantallas de login/registro, logotipo en sidebar, favicon, metadata HTML, navegación personalizada. |
| `packages/twenty-server` | Backend NestJS | Plantillas de email con branding, webhooks de integración, servicios de IA y lógica de negocio. |
| `packages/twenty-sdk` | Definición de datos como código | Entidades y campos específicos de la empresa (modelos no estándar). |

---

## 🎨 2. Fase 1: White-Labeling e Identidad de la Empresa

Para desvincular la marca Twenty y dotar al sistema de la identidad corporativa:

### 2.1. Tokens Visuales y Paleta de Color (`packages/twenty-ui`)
1. **Paleta de Colores Corporativos:**
   - Modificar las variables de tema claro y oscuro en el paquete `twenty-ui` (`src/theme/`).
   - Definir:
     - `brand-primary`: Color insignia de la empresa.
     - `brand-accent`: Color de llamadas a la acción (*CTAs*).
     - `background` y `surface`: Tonos neutros adaptados a la guía de estilo.
2. **Tipografía:**
   - Sustituir la tipografía predeterminada por la fuente corporativa oficial (ej. Inter, Geist, Plus Jakarta Sans o la tipografía de marca).

### 2.2. Sustitución de Activos y UI (`packages/twenty-front`)
1. **Identificadores de Marca:**
   - Reemplazar isotipos y logotipos en formato SVG en la barra lateral (*Left Navigation Drawer*) y en la barra superior.
   - Actualizar `favicon.ico`, `apple-touch-icon.png` y los títulos/metadatos OpenGraph en `index.html`.
2. **Pantallas de Acceso y Onboarding:**
   - Personalizar las pantallas de:
     - Inicio de sesión (`/login`)
     - Registro y verificación de dos factores (`/sign-in`, `/verify`)
     - Invitación a miembros de equipo (`/invite`)
   - Agregar el tagline y fondo de marca o ilustraciones propias.

### 2.3. Comunicaciones y Correos Transaccionales (`packages/twenty-server`)
1. **Plantillas de Email:**
   - Modificar las plantillas de invitación, restablecimiento de contraseña y notificaciones diarias en `twenty-server/src/engine/core-modules/email/`.
   - Incorporar cabecera con el logotipo de la empresa, pie de página legal corporativo y dominio emisor (`soporte@tudominio.com`).

---

## 💼 3. Fase 2: Modelado de Datos Adaptado a la Empresa

El CRM debe adaptarse al modelo de ingresos real de la empresa y no limitarse a los campos genéricos:

```mermaid
erDiagram
    COMPANIA ||--o{ CONTACTO : tiene
    COMPANIA ||--o{ OPORTUNIDAD : genera
    OPORTUNIDAD ||--o{ CONTRATO_PROYECTO : formaliza
    CONTACTO ||--o{ INTERACCION : registra
    OPORTUNIDAD ||--o{ ACTIVIDAD_IA : analiza
```

1. **Objetos y Entidades Personalizadas:**
   - Usar `twenty-sdk` o la API de metadatos para generar entidades específicas del sector:
     - *Servicios B2B / Consultoría:* Proyectos, Propuestas, Horas facturables.
     - *Inmobiliario:* Propiedades, Visitas, Contratos de arrendamiento.
     - *E-commerce / Retail:* Pedidos, Devoluciones, Valor de vida del cliente (LTV).
2. **Pipelines y Fases de Venta:**
   - Configurar las etapas del embudo comercial con las tasas de probabilidad y SLAs acordes a los procesos comerciales internos.
3. **Control de Accesos Basado en Roles (RBAC):**
   - Perfiles diferenciados: Vendedores, Project Managers, Finanzas y Dirección Ejecutiva.

---

## 💡 4. Fase 3: Roadmap de Mejoras de Alto Impacto

A continuación se detallan las mejoras que elevarán este CRM de un gestor de contactos estándar a una plataforma de alta productividad:

### 🌟 Mejora A: Copiloto de Ventas con IA (AI Sales Agent)
* **Objetivo:** Reducir un 60% el tiempo que los comerciales dedican a tareas administrativas.
* **Implementación técnica:**
  * Crear un módulo en `twenty-server` conectado a OpenAI/Gemini/Anthropic.
  * **Lead Enrichment & Scoring:** Clasificación automática de la probabilidad de cierre del prospecto en función de su perfil e interacciones.
  * **Resumen de Reuniones y Correos:** Extracción automática de notas de reunión y tareas pendientes a partir del historial de emails y llamadas.
  * **Redactor de Respuestas:** Botón "Generar respuesta sugerida" dentro de la vista de contacto.

### 📱 Mejora B: Integración Nativa con WhatsApp Business y Telefonía
* **Objetivo:** Centralizar el canal más común de ventas directas.
* **Implementación técnica:**
  * Webhook listener en `packages/twenty-server/src/modules/` para recibir mensajes entrantes de WhatsApp Cloud API.
  * Registro de conversaciones y archivos adjuntos directamente en el *timeline* del contacto.
  * Disparador de mensajes con plantillas aprobadas desde botones de acción en `twenty-front`.

### 🔄 Mejora C: Conector de Facturación y ERP (Finanzas en Tiempo Real)
* **Objetivo:** Eliminar la duplicidad de captura de datos entre ventas y contabilidad.
* **Implementación técnica:**
  * Cola en **BullMQ** que detecta el estado `Deal Closed-Won` (Oportunidad Ganada).
  * Emisión automática de borrador de factura o alta de cliente en el sistema administrativo/ERP mediante webhook/API.

### 📊 Mejora D: Dashboard Ejecutivo de Analítica Avanzada
* **Objetivo:** Visibilidad instantánea para la toma de decisiones.
* **Implementación técnica:**
  * Componentes en `twenty-front` con gráficos de:
    * *Pipeline Velocity* (Velocidad del embudo de ventas).
    * *CAC* (Costo de adquisición) vs. *LTV* (Valor de vida).
    * Rendimiento individual de los representantes comerciales.

---

## 🛠️ 5. Guía de Ejecución para Astra (Protocolo TDD y Estándares)

Para mantener la estabilidad y permitir actualizar Twenty con futuras versiones del proyecto original (*upstream*):

> [!IMPORTANT]
> **Regla de oro de mantenimiento:** 
> 1. Crear una rama dedicada `custom/enterprise-edition` a partir de una versión etiquetada (*git tag* estable, ej. `v0.x.y`).
> 2. Mantener la configuración de branding mediante variables de entorno y temas modulares para facilitar la integración (*git rebase* o *cherry-pick*) de parches de seguridad del repositorio principal.

### Comandos de Verificación para Astra

```bash
# 1. Instalar dependencias del monorepo
yarn install

# 2. Comprobar que no hay errores de tipos TypeScript
yarn nx run-many --target=typecheck --all

# 3. Ejecutar pruebas unitarias de backend y frontend
yarn nx test twenty-server
yarn nx test twenty-front

# 4. Validar construcción completa
yarn nx build twenty-front
yarn nx build twenty-server

# 5. Ejecutar linter y formato
yarn lint
```

---

## 📋 6. Prompt Maestro Listo para Entregar a Astra

Copia y pega la siguiente instrucción en tu conversación con **GPT-6 Astra** para iniciar la implementación:

````markdown
### 🎯 DIRECTIVA DE TRABAJO PARA ASTRA: Personalización y White-Labeling de Twenty CRM

Actúa como Tech Lead Full-Stack y Arquitecto de Software. Tu misión es personalizar y transformar el repositorio clonado de Twenty CRM (https://github.com/twentyhq/twenty) en el CRM corporativo de la empresa.

Sigue estrictamente las reglas de `AGENTS.md` (tipado estricto, TDD loop, seguridad de credenciales y cambios quirúrgicos sin romper la suite de pruebas).

#### Fase 1: Identidad Corporativa (White-labeling)
1. Localiza el sistema de temas en `packages/twenty-ui` y parametriza los tokens de color primario, secundario y de acento.
2. Sustituye las referencias de marca y logotipos en `packages/twenty-front` (favicon, layout principal, navbar, login).
3. Revisa y personaliza las plantillas de correo en `packages/twenty-server` para utilizar el branding de la empresa.

#### Fase 2: Auditoría y Mejoras
1. Diseña un módulo extensible en `packages/twenty-server` para conectar webhooks entrantes (WhatsApp/ERP).
2. Agrega soporte para un endpoint de enriquecimiento/resumen con IA para los registros de leads y notas.
3. Asegura que todos los cambios pasen `yarn nx run-many --target=typecheck --all` y `yarn test`.

Proporciona un reporte con el resumen de archivos modificados y los comandos ejecutados para validar la compilación y los tests.
````
