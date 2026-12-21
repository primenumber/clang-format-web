# clang-format-web

clang-format をブラウザ内だけで動かすページです。[@wasm-fmt/clang-format](https://github.com/wasm-fmt/clang-format)(clang-format の WebAssembly ビルド)を使っており、整形対象のコードはどこにも送信されません。

公開ページ: https://primenumber.github.io/clang-format-web/

## ローカルで動かす

```bash
npm install
npm start
```

`http://localhost:8080` を開きます。`npm install` の際に、ブラウザが読み込むファイルが `vendor/` にコピーされます。

## デプロイ

GitHub Pages の「Deploy from a branch」で `main` ブランチのルートをそのまま配信します。ビルド工程はありません。

`vendor/` には `@wasm-fmt/clang-format` から必要なファイルをコピーしたものをコミットしています。clang-format を更新するときは `package.json` のバージョンを上げて `npm install` を実行し、`vendor/` の差分をコミットします。
