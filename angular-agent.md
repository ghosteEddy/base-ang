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
├── libs/             # @libs/* - Reusable code from master repo/external
│   ├── components/   # Reusable components from master repo
│   ├── services/     # Reusable services from master repo
│   └── utils/        # Reusable utilities from master repo
├── shared/           # @shared/* - Project-specific shared resources
│   ├── components/   # Generic reusable UI components (card, avatar)
│   ├── services/     # Application-wide services
│   └── utils/        # Utility functions and helpers
├── features/         # @features/* - Feature modules (routed pages)
├── app.ts            # Root component (navbar + router-outlet)
├── app.routes.ts     # Route definitions
└── app.config.ts     # App providers
```

**Path Aliases:** Always use aliases for imports:
- `@app/*` → `src/app/*`
- `@libs/*` → `src/app/libs/*`
- `@shared/*` → `src/app/shared/*`
- `@features/*` → `src/app/features/*`

## Organization Guidelines

Organize code by **business/feature domain**, not by technical type.

**Where to put code:**

| Type | Location | Alias | Description |
|------|----------|-------|-------------|
| Feature domains | `features/<domain>/` | `@features/*` | All code for a business domain |
| Libs (external) | `libs/` | `@libs/*` | Code copied from master repo or external sources |
| Shared (project) | `shared/` | `@shared/*` | Project-specific shared resources |

**Features (`@features/*`):**
- Organized by business domain (inventory, orders, users, etc.)
- Each feature contains its own pages and components
- Feature-specific components stay inside the feature
- Lazy loaded via routes

**Feature internal structure:**
```
features/<domain>/
├── pages/              # Routed page components
│   ├── <name>-list/
│   └── <name>-detail/
├── components/         # Feature-specific components (optional)
│   └── <name>-card/
├── services/           # Feature-specific services (optional)
└── <domain>.routes.ts  # Feature routes
```

**Libs (`@libs/*`):**
```
libs/
├── components/         # Components from master repo
├── services/           # Services from master repo (e.g., MockHttpService)
├── utils/              # Utilities from master repo
└── README.md           # REQUIRED: Document sources and versions
```

- Code copied from master repository or external projects
- Should not be modified directly in this project
- Updates come from the source repository

**IMPORTANT:** Always maintain `libs/README.md` with:
```markdown
# Libs Directory

This directory contains reusable code copied from external sources (master repo, other projects).

## Guidelines

1. **Do not modify directly** - Changes should be made in the source repository first
2. **Document the source** - Note where each file/folder originated
3. **Track versions** - Record when code was last synced

## Contents

| Path | Source | Last Synced |
|------|--------|-------------|
| `services/mock-http.service.ts` | Master repo | 2024-12 |

## Syncing Updates

When updating from source:
1. Copy the updated files
2. Update the table above with sync date
3. Test the application
4. Commit with message: `chore(libs): sync <name> from master repo`
```

When adding new files to `libs/`:
1. Copy the file from source
2. Update `libs/README.md` tracking table
3. Use `@libs/*` import alias

**Shared (`@shared/*`):**
```
shared/
├── components/         # Generic reusable UI (card, avatar, empty-state)
├── services/           # Application-wide services
└── utils/              # Utility functions and helpers
```

- Components: Only generic, reusable components not tied to any feature
- Services: Application-wide services created for this project
- Utils: Helper functions, constants, types shared across features
- If something is only used in one feature, it belongs in that feature

## Component Selection

**Utility/structural components** - Use PrimeNG if available:
- Navigation: `Menubar`, `Menu`, `Breadcrumb`, `TabMenu`
- Layout: `Card`, `Panel`, `Divider`, `Splitter`
- Overlays: `Dialog`, `Sidebar`, `Tooltip`
- Data: `Table`, `DataView`, `Paginator`
- Forms: `InputText`, `Dropdown`, `Calendar`, `Checkbox`
- Buttons: `Button`, `SplitButton`, `SpeedDial`

**Custom shared components** - Create in `@shared/components/*` for reusable, non-feature-specific:
- Generic UI: `card`, `avatar`, `badge`, `status-indicator`
- Layout helpers: `page-header`, `empty-state`
- Common patterns used across multiple features

**Feature-specific components** - Keep inside the feature domain:
- Components related to a specific business domain stay in that feature
- Organize by business domain, not by technical type

**Example:**
```
shared/
├── components/                # Shared, non-feature-specific only
│   ├── card/
│   ├── avatar/
│   └── empty-state/
├── services/
│   └── language.service.ts
└── utils/

features/
├── inventory/                 # Feature domain
│   ├── pages/
│   │   ├── inventory-list/
│   │   └── inventory-detail/
│   ├── components/            # Feature-specific components
│   │   ├── stock-badge/
│   │   └── inventory-card/
│   └── inventory.routes.ts
└── orders/                    # Another feature domain
    ├── pages/
    │   └── order-list/
    └── components/
        └── order-status/
```

## Styling

1. **For utility components:** Use PrimeNG component styling
2. **For custom display components:** Keep styles in component scope (`<name>.css`)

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
import { LanguageService } from '@shared/services/language.service';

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
import { LanguageSwitcher } from '@shared/components/language-switcher/language-switcher';
```

### Adding New Languages
1. Create `public/i18n/<code>.json`
2. Add language option in `LanguageService.languages` array

## Forms

Use **Reactive Forms** with `FormControl` and PrimeNG input components.

**Setup:**
```typescript
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { InputText } from 'primeng/inputtext';

@Component({
  // ...
  imports: [ReactiveFormsModule, InputText]
})
```

**Template pattern:**
```html
<input pInputText [formControl]="nameControl" placeholder="Enter name" />

<!-- Or within a FormGroup -->
<form [formGroup]="form">
  <input pInputText formControlName="name" />
  <input pInputText formControlName="email" />
</form>
```

**Component class:**
```typescript
export class MyForm {
  nameControl = new FormControl('');

  // Or grouped controls
  form = new FormGroup({
    name: new FormControl(''),
    email: new FormControl('')
  });
}
```

**Validation display:**
```html
<input pInputText [formControl]="emailControl" [class.ng-invalid]="emailControl.invalid && emailControl.touched" />
@if (emailControl.invalid && emailControl.touched) {
  <small class="p-error">Email is required</small>
}
```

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
