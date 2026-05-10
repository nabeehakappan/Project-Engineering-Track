# Refactoring Changes

## Variable Renames by Nabeeha Kappan, Kalvium

| Old Name | New Name | Why |
|--------|--------|--------|
| d | confessionData | Describes the request body contents |
| r | routeParams | Describes route parameters |
| tmp | newConfession | Represents the created confession object |
| x | nextConfessionId | Tracks the next auto-incrementing ID |
| arr | sortedConfessions | Stores sorted confession results |
| info | matchingConfession | Represents the confession found by ID |
| cat | category | Clear and descriptive |
| stuff | filteredConfessions | Represents category-filtered results |
| handler | confessionIndex | Stores the array index of the confession |
| res2 | deletedConfessions | Stores the deleted confession array |
| startStr | startupMessage | Describes the console message |

## Function Splits

### handleAll() split into:

- validateConfessionInput() — Validates request body before creating a confession.
- createConfession() — Creates and stores a new confession.
- getAllConfessions() — Returns all confessions in reverse chronological order.
- getConfessionById() — Retrieves a single confession by ID.
- getConfessionsByCategory() — Filters confessions by category.
- deleteConfession() — Validates token and removes a confession.

### Why

The original `handleAll()` function combined validation, creation, retrieval, filtering, deletion, and response handling. Splitting it into focused functions improved readability, testability, and maintainability.

## Architecture Changes

- Introduced MVC structure with `routes/`, `controllers/`, and `services/`.
- Moved environment-specific values into `.env`.
- Added inline comments for non-obvious logic.
- Preserved all original API endpoints and response formats.