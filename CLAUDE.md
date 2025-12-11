# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # Start dev server at http://localhost:4200
npm run build      # Production build (output: dist/)
npm test           # Run all tests with Vitest
ng test --watch    # Run tests in watch mode
ng generate component <name>  # Generate new component
```

## Architecture

This is an Angular 21 standalone application (no NgModules).

**Key files:**
- `src/main.ts` - Bootstraps the app with `bootstrapApplication()`
- `src/app/app.config.ts` - Application providers (router, error listeners)
- `src/app/app.routes.ts` - Route definitions
- `src/app/app.ts` - Root component

**Patterns:**
- All components use standalone architecture with `imports` array in `@Component`
- Uses Angular signals for reactive state (e.g., `signal()`)
- Tests use Vitest with `@angular/core/testing` TestBed
- Tailwind CSS v4 imported via `@import "tailwindcss"` in `src/styles.css`
- PrimeNG for UI components
- `MockHttpService` for API mocking during development

**TypeScript:**
- Strict mode enabled with additional checks (`noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`)
- Angular strict templates enabled
- Path aliases: `@app/*`, `@components/*`, `@services/*`, `@features/*`

## Agent Specification

See [angular-agent.md](./angular-agent.md) for detailed AI agent conventions and code patterns.
