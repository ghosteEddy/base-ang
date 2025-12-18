# Libs Directory

**Version:** 0.1.0  
**Date:** December 18, 2025

## Summary

This folder contains curated, reusable libraries and utilities shared across projects. It is intended to provide building blocks (auth, API abstractions, interceptors, UI components, notification utilities, and helpers) that can be reused or adapted by downstream applications.

- `auth/` — authentication utilities, providers, and base auth class
- `base-api/` — base HTTP abstractions and example HTTP services
- `interceptors/` — HTTP interceptors (functional or class-based)
- `notification/` — spinner overlay and notification helpers
- `services/` — shared services
- `components/` — shared UI components
- `utils/` — utility helpers and small helpers

## Changelog

- **0.1.0 (2025-12-18)** — Initial summary and versioning for libs

## Purpose

- Code that is shared across multiple projects
- Code copied from a master/shared repository
- External utilities that aren't published as npm packages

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
