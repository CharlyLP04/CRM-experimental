# AGENTS.md - Reglas y Directivas para Agentes de Desarrollo

Este archivo define las reglas operativas, arquitectura y convenciones para agentes de IA autónomos (GPT-6 Astra, Antigravity, Claude Code, Cursor) en este repositorio.

## 1. Convenciones Generales
- **Tipado Estricto:** Prohibido el uso de `any` no justificado. Todos los inputs externos deben validarse mediante esquemas (Zod, Pydantic, etc.).
- **Modificaciones:** Realizar ediciones quirúrgicas. Preservar comentarios existentes y formato del código.
- **Seguridad:** Ninguna clave, contraseña o token sensible debe quedar en código. Usar variables de entorno (`.env.local` / `.env`).

## 2. Flujo de Trabajo Autónomo (TDD Loop)
1. Para cualquier nueva funcionalidad o corrección de bug, escribir o actualizar primero las pruebas.
2. Ejecutar la suite de pruebas del proyecto antes de declarar cualquier tarea terminada.
3. Si una prueba falla, inspeccionar el stack trace, corregir el código y repetir hasta que el código de salida sea 0.

## 3. Comandos Estándar del Proyecto
*(Personaliza esta sección con los comandos de tu proyecto)*
- **Instalación:** `npm install` / `pnpm install` / `pip install -r requirements.txt`
- **Build / Typecheck:** `npm run build` / `tsc --noEmit`
- **Tests:** `npm test` / `pytest`
- **Linter / Formato:** `npm run lint` / `ruff check .`

## 4. Skills Disponibles
Los agentes pueden invocar o consultar las siguientes directivas modulares:
- `autonomous-tdd`: Flujo de desarrollo guiado por pruebas y auto-corrección.
- `cross-package-refactor`: Refactorización a gran escala sin breaking changes.
- `root-cause-debugging`: Análisis de causa raíz para bugs complejos.
- `security-critic-audit`: Auditoría de seguridad y revisión de código estricta.
- `agents-orchestrator`: Gestión segura de comandos de terminal y entorno.
