# Notification Service

**Version:** 0.1.1  
**Date:** December 17, 2025

## Changelog

- **0.1.1 (2025-12-17)** — Updated overlay styling: improved backdrop opacity, rounded spinner container, and shadow.

## Overview

The Notification Service provides a centralized way to manage loading spinners across your Angular application.

## Features

- Global loading spinner overlay
- Reference counting to handle multiple concurrent requests
- Singleton service (providedIn: 'root')

## Usage

```typescript
import { NotificationService } from './notification.service';

constructor(private notificationService: NotificationService) {}

// Show loading spinner
this.notificationService.showLoading();

// Hide loading spinner
this.notificationService.hideLoading();
```

## Components

- **NotificationService** - Main service for managing loading states
- **SpinnerOverlayComponent** - Standalone spinner overlay component using PrimeNG

## File structure

- `notification.service.ts` — Singleton service that manages the spinner overlay and reference counting; entry point for showing/hiding loading state.
- `spinner-overlay.component.ts` — Standalone component rendering the overlay and spinner.
- `spinner-overlay.component.css` — Styles for the overlay backdrop and spinner container.
- `README.md` — This documentation and usage notes.

## Notes

- Do not edit `notification.service.ts`
- Customize only the component as needed