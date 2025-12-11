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
├── components/       # @components/*
├── services/         # @services/*
├── <page-name>/      # Page components (routed)
├── app.ts            # Root component
├── app.routes.ts     # Route definitions
└── app.config.ts     # App providers
```

**Path Aliases:** Always use aliases for imports:
- `@app/*` → `src/app/*`
- `@components/*` → `src/app/components/*`
- `@services/*` → `src/app/services/*`

## Conventions

**Components:**
- Standalone components only (no NgModules)
- Reusable components in `src/app/components/<name>/`
- Page components in `src/app/<page-name>/`
- Each component: `<name>.ts`, `<name>.html`, `<name>.css`
- Use `inject()` for dependency injection
- Use signals (`signal()`, `computed()`) for reactive state

**Services:**
- Location: `src/app/services/`
- Use `MockHttpService` for API mocking during development

**Routing:**
- Always lazy load page components
- App layout: navbar + router-outlet

**Styling:**
- Tailwind CSS for utility classes
- Component styles in `<component>.css`

**Testing:**
- Vitest with `@angular/core/testing`
- Test files alongside components: `<name>.spec.ts`

**Naming:**
- Components: PascalCase (e.g., `TestPage`)
- Folders: kebab-case (e.g., `test-page/`)
- Services: `<name>.service.ts`
