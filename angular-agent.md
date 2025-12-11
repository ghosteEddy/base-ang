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

### Angular 21 Standalone Architecture
This project uses **standalone components only** - no NgModules.

**Bootstrap:**
```typescript
// src/main.ts
bootstrapApplication(App, appConfig)
```

**App providers are configured in `app.config.ts`:**
```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    providePrimeNG({ theme: { preset: AuraBlue } }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};
```

### Component File Structure
Each component must have **separate files** (no inline templates or styles):

```
components/navbar/
├── navbar.ts        # Component class
├── navbar.html      # Template (separate file)
└── navbar.css       # Styles (separate file)
```

**Component decorator pattern:**
```typescript
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  standalone: true,
  imports: [RouterLink, CommonModule]  // Import dependencies directly
})
export class Navbar { }
```

### Key Angular Conventions
| Convention | Requirement |
|------------|-------------|
| Components | Always standalone (`standalone: true`) |
| Templates | Separate `.html` file (`templateUrl`) |
| Styles | Separate `.css` file (`styleUrl`) |
| Modules | None - use `imports` array in component |
| DI | Use `inject()` function |
| State | Use signals (`signal()`, `computed()`) |
| Routes | Lazy load features |

### TypeScript Strict Mode
All strict checks enabled:
- `strict: true`
- `strictTemplates: true`
- `noImplicitOverride: true`
- `noImplicitReturns: true`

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

**ngx-translate** - Runtime internationalization library (v17+).
```bash
npm install @ngx-translate/core @ngx-translate/http-loader
```
Configured in `app.config.ts` with:
```typescript
provideTranslateService({ defaultLanguage: 'en' }),
provideTranslateHttpLoader({ prefix: './i18n/', suffix: '.json' })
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

## Internationalization (i18n)

This project uses **ngx-translate** for runtime language switching.

### Translation Files
Located in `public/i18n/`:
```
public/i18n/
├── en.json    # English (default)
└── th.json    # Thai
```

### Using Translations in Components

**1. Import TranslatePipe:**
```typescript
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  // ...
  imports: [TranslatePipe]
})
```

**2. Use in templates:**
```html
<!-- Simple key -->
<span>{{ 'common.save' | translate }}</span>

<!-- With parameters -->
<span>{{ 'messages.welcome' | translate: { name: userName } }}</span>
```

### Translation Key Structure
Use nested JSON with feature/section grouping:
```json
{
  "common": {
    "save": "Save",
    "cancel": "Cancel"
  },
  "nav": {
    "home": "Home"
  },
  "feature_name": {
    "title": "Feature Title"
  }
}
```

### Language Service
Use `LanguageService` for programmatic language control:
```typescript
import { LanguageService } from '@services/language.service';

class MyComponent {
  private langService = inject(LanguageService);

  switchToThai() {
    this.langService.setLanguage('th');
  }
}
```

### Language Switcher Component
Use the shared `LanguageSwitcher` component:
```typescript
import { LanguageSwitcher } from '@components/language-switcher/language-switcher';
```

### Adding New Languages
1. Create `public/i18n/<code>.json`
2. Add language option in `LanguageService.languages` array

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
