# Pre-Refactor Audit

1. `app.js` contained server setup, route definitions, request handling, and business logic in one file.
2. Variables such as `d`, `r`, `tmp`, `x`, `arr`, and `res2` had unclear names.
3. `handleAll()` handled five different actions in one large function.
4. Hardcoded values such as `3000` and `supersecret123` were embedded directly in the code.
5. No comments explained non-obvious implementation decisions.
6. The project did not follow MVC architecture.
7. Business logic was tightly coupled to Express request and response objects.