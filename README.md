# DevConnect (server)

Express + MongoDB API behind the [DevConnect client](https://github.com/tutumtetwa/devconnect-client), a small public message board.

## Endpoints

| Method | Path | Body | Returns |
|---|---|---|---|
| GET | `/posts` | none | All posts, oldest first |
| POST | `/posts` | `{ "name": "...", "message": "..." }` | The saved post (201), or 400 on bad input |
| GET | `/health` | none | `{ "ok": true }` |

`name` is limited to 80 characters and `message` to 1000.

## Run locally

```bash
cp .env.example .env     # set MONGO_URI
npm install
npm start                # http://localhost:5050
```

CORS allows `https://devconnect-client.vercel.app`; change `corsOptions` in `index.js` when developing against a local client.

## Stack

Node.js · Express · Mongoose · MongoDB

## License

MIT
