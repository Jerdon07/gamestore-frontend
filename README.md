# GameStore Frontend

React 19 + Vite 8 client for the [GameStore API](https://github.com/Jerdon07/GameStore). Needs Node 20.19+ or 22.12+.

## Run

1. In the API repo: `dotnet run --launch-profile http` (listens on :5193)
2. Here: `npm install && npm run dev`

To point at another API address, copy `.env.example` to `.env` and edit `API_TARGET`.

The `/api` proxy exists only in `vite dev` and `vite preview`. In production, configure the same rewrite on your web server.
