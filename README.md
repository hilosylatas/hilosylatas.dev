# hilosylatas.dev

The public page of [Hilos y Latas](https://github.com/hilosylatas), at [hilosylatas.dev](https://hilosylatas.dev/). It says what the project is and links to its parts: [lata](https://github.com/hilosylatas/lata), [hilo](https://github.com/hilosylatas/hilo) and [etiqueta](https://github.com/hilosylatas/etiqueta).

The page has no scripts or cookies, and loads nothing from other sites. Its host, GitHub Pages, can see your IP address.

Its icon is also the one that Claude shows in a browser for an agent connection to hilo on this domain. Claude gets it from Google's favicon service.

## Development

`site/` is the whole site, exactly as it is published. When `main` changes, the "Site" workflow publishes it if the tests pass.

You need Node 26.

```sh
npm ci
npm test
```

If you're using a coding agent, it should read [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE)
