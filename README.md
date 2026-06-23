# node-empty-deps

A valid `package.json` with **no dependencies and no scripts** — no framework
marker to key off of.

- `package.json` has only `name`/`version`/`private`, no `dependencies` and no
  `start` script.
- A plain `index.js` (`http` server) is the real entry point.
- A `Procfile` (`web: node index.js`) supplies the start command.

## Expected on deploy
**No framework dependency → classified as generic Node. With no `start` script,
the launch command falls through to file heuristics — the `Procfile` provides
`web: node index.js`.** Should deploy and serve.

## Run
```bash
npm install   # no-op: no dependencies
node index.js
```
