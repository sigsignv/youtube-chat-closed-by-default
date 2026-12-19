# YouTube Chat Closed by Default

A browser extension that makes YouTube live chat start closed.

## Options

Choose whether live chat always starts closed or open.

**Start with live chat closed** is enabled by default. Uncheck it in the extension's options to have live chat always start open.

To restore YouTube's default behavior, disable the extension.

## Development

### Setup

```sh
$ pnpm install
```

### Build

For Chrome:

```sh
$ pnpm run zip
```

For Firefox:

```sh
$ pnpm run zip:firefox
```

## Author

- Sigsign <<sig@signote.cc>>

## Acknowledgements

Thanks to lbmaian for the original userscript, [youtube-hide-livechat.user.js](https://gist.github.com/lbmaian/94824cef728917a53d3c6e6ea885469c). This extension is an independent implementation inspired by that work.

## License

Apache-2.0
