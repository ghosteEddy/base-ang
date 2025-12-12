# Libs Directory

This directory contains reusable code copied from external sources (master repo, other projects).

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
