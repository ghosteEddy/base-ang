# Notification Service

**Version:** 0.1.0  
**Date:** January 15, 2025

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

## Notes

- Do not edit `notification.service.ts`
- Customize only the component as needed