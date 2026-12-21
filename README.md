# QuizCore Backend

## Run

```bash
pnpm install
pnpm start:dev
```

The service listens on `PORT` (default `3000`). Swagger UI is available at
`/api/docs` and the OpenAPI JSON document at `/api/docs-json`.

All requests use the global validation pipe. It transforms DTO values, removes
unknown fields only by rejecting the request (`forbidNonWhitelisted`), and
returns validation errors through the shared HTTP error format. HTTP errors
include `statusCode`, `error`, `message`, `timestamp`, and `path`.

`GET /health` reports service availability. `POST /validation/echo` is a small
validation example and accepts `{ "value": "text" }`.
