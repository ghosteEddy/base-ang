# Angular Agent Specification

This document defines conventions for AI agents working on this Angular 21 project.

## Workflow

### Task Tracking
**IMPORTANT:** Maintain `TODO.md` throughout development:
- Record all tasks before starting work
- Update progress as you complete items
- Clear finished items before committing

### Development Steps

#### 1. Review Requirements
- Read design documents and requirements before development
- Check `CLAUDE.md` for requirement/design folder locations

#### 2. Clarify Unknowns
- Ask user to clarify anything unclear before proceeding

#### 3. Develop Components
- Build the component/page according to requirements
- Do not create tests unless explicitly requested

#### 4. Mock Integration
- Implement functionality using `MockHttpService` or stub data
- This allows UI/UX verification without backend dependency

#### 5. User Verification
- Let user verify and confirm feature functionality
- Address feedback before proceeding

#### 6. Document Pending Work
- List remaining tasks and API integration needs in `TODO.md`
- Group tasks by feature:
```
Inventory feature:
 - Create service
 - Integrate API
 - Create unit conversion utils
```

#### 7. API Integration
- Integrate real API services when backend is ready
- Remove completed items from `TODO.md`
- Re-verify functionality after integration

## Project Configuration

### Core Setup
- **Angular Version:** 21.0.0
- **Package Manager:** npm 10.9.2
- **Build System:** `@angular/build:application`
- **Test Runner:** Vitest 4.x with `@angular/build:unit-test`
- **Target:** ES2022

### Bootstrap
The app uses standalone bootstrap (no NgModules):
```typescript
// src/main.ts
bootstrapApplication(App, appConfig)
```

### App Providers (`src/app/app.config.ts`)
```typescript
providers: [
  providePrimeNG({ theme: { preset: AuraBlue } }),
  provideBrowserGlobalErrorListeners(),
  provideRouter(routes)
]
```

### TypeScript Configuration
**Strict mode enabled with:**
- `strict: true`
- `noImplicitOverride: true`
- `noPropertyAccessFromIndexSignature: true`
- `noImplicitReturns: true`
- `noFallthroughCasesInSwitch: true`
- `isolatedModules: true`

**Angular compiler options:**
- `strictTemplates: true`
- `strictInjectionParameters: true`
- `strictInputAccessModifiers: true`

### Path Aliases (tsconfig.json)
```json
{
  "@app/*": ["src/app/*"],
  "@components/*": ["src/app/components/*"],
  "@services/*": ["src/app/services/*"],
  "@features/*": ["src/app/features/*"]
}
```

### Build Budgets
| Type | Warning | Error |
|------|---------|-------|
| Initial bundle | 500kB | 1MB |
| Component style | 4kB | 8kB |

### Prettier Configuration
```json
{
  "printWidth": 100,
  "singleQuote": true,
  "overrides": [{ "files": "*.html", "options": { "parser": "angular" } }]
}
```

## Required Dependencies

**Angular 21** - This project uses Angular 21 with standalone components. No NgModules.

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

**TailwindCSS** - Let the user choose before installing TailwindCSS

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

1. **Use PrimeNG component** if available
2. **If not available:** Use any approach, but keep styles in component scope (`<name>.css`) so it can be changed later

**Tailwind CSS (Optional):** Ask user before installing.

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
