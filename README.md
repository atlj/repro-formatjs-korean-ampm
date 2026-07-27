# formatjs Korean AM/PM repro

Reproduces `@formatjs/intl-datetimeformat` rendering Korean AM/PM as `AM`/`PM` instead of `오전`/`오후`.

## Run

```sh
npm test
```

This runs both entry files.

## Run manually

```sh
node native.js   # uses built-in Intl.DateTimeFormat
node polyfill.js # uses @formatjs/intl-datetimeformat polyfill
```
