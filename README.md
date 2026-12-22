# Calculator

```sh
docker build -t calculator-web .
docker run --rm --env-file .env.example -p 8080:8080 calculator-web
```

Open http://localhost:8080. Health route: `/health`.
