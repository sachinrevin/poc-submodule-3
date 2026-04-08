# poc-submodule-3

NestJS microservice with three sample routes and a project-specific global prefix.

## Routes

- `GET /project3/api/v1/health`
- `GET /project3/api/v1/users`
- `GET /project3/api/v1/data`

## Run Locally

```bash
npm install
npm run start
```

Default port:

- `3003`

## Notes

- Uses `@nestjs/axios` through `src/common/helpers/axios.helper.ts`
- Can run standalone or behind the reverse proxy in `poc-submodule-main`
