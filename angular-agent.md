# Angular Agent Specification

This document defines conventions for AI agents working on this Angular 21 project.

## Required Dependencies

**PrimeNG** - Primary UI component library. Always use PrimeNG components for UI elements. If you cannot find an appropriate PrimeNG component, ask the user before proceeding.

```bash
npm install primeng @primeuix/themes
```
Then add providePrimeNG to the list of providers in your app.config.ts and use the theme property to configure a theme such as Aura.
```
import { ApplicationConfig } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

export const appConfig: ApplicationConfig = {
    providers: [
        providePrimeNG({
            theme: {
                preset: Aura
            }
        })
    ]
};
```

## Project Structure

```
src/app/
├── components/       # @components/* - Shared/reusable UI components
├── services/         # @services/* - Application services
├── features/         # @features/* - Feature modules (routed pages)
├── app.ts            # Root component (navbar + router-outlet)
├── app.routes.ts     # Route definitions
└── app.config.ts     # App providers
```

**Path Aliases:** Always use aliases for imports:
- `@app/*` → `src/app/*`
- `@components/*` → `src/app/components/*`
- `@services/*` → `src/app/services/*`
- `@features/*` → `src/app/features/*`

## Organization Guidelines

**Where to put code:**

| Type | Location | Alias | Description |
|------|----------|-------|-------------|
| Feature pages | `features/<name>/` | `@features/*` | Routed pages, non-shared, feature-specific |
| Shared components | `components/<name>/` | `@components/*` | Reusable across features (navbar, buttons, etc.) |
| Services | `services/` | `@services/*` | Application-wide services |

**Features (`@features/*`):**
- Each feature is a routed page with its own directory
- Contains feature-specific components, not shared elsewhere
- Lazy loaded via routes
- Example: `features/demo/`, `features/showcase/`

**Components (`@components/*`):**
- Shared UI components used across multiple features
- Example: `components/navbar/`

**Services (`@services/*`):**
- Application-wide services
- Example: `MockHttpService` for API mocking

## Styling

**PrimeNG Design System:** Use PrimeNG's built-in styling and theming for shared styles. This ensures consistency across the application.

**Tailwind CSS (Optional):** Ask user before installing. Tailwind is allowed for customization and layout utilities, but prefer PrimeNG components and design tokens for shared UI patterns.

## Conventions

- Standalone components only (no NgModules)
- Each component: `<name>.ts`, `<name>.html`, `<name>.css`
- Use `inject()` for dependency injection
- Use signals (`signal()`, `computed()`) for reactive state
- Always lazy load feature routes
- Vitest for testing, files alongside components: `<name>.spec.ts`

**Naming:**
- Components: PascalCase (e.g., `Demo`, `Showcase`)
- Folders: kebab-case (e.g., `demo/`, `showcase/`)
- Services: `<name>.service.ts`
