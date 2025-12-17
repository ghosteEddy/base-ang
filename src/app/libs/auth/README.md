# Auth Library

**Version:** 0.1.0  
**Date:** January 16, 2025

## Overview

A lightweight Angular authentication library providing JWT token management with automatic refresh capabilities.

## Features

- JWT access/refresh token management
- Automatic token refresh on 401 responses
- LocalStorage persistence
- HTTP interceptor for automatic authorization headers
- Abstract base service for easy customization

## Architecture

### Core Components

- **BaseAuthService**: Abstract service handling token lifecycle and refresh logic
- **AuthService**: Concrete implementation with API endpoints
- **authInterceptor**: HttpInterceptor adding Bearer tokens and handling refresh
- **AUTH_PROVIDERS**: Dependency injection configuration

## Usage

### Setup

```typescript
import { AUTH_PROVIDERS } from './auth.providers';

bootstrapApplication(AppComponent, {
    providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        AUTH_PROVIDERS
    ]
});
```

### Login

```typescript
authService.login(credentials).subscribe(tokens => {
    // Tokens stored automatically
});
```

### Logout

```typescript
authService.logout();
```

## Token Refresh

Automatic on 401 responses. Prevents concurrent refresh requests via `shareReplay`.

## Storage

Tokens persisted to `localStorage`. Update `persistTokens()`/`loadTokens()` for alternative storage.
