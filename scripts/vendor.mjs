// ブラウザが読み込むファイルだけを node_modules から vendor/ へコピーする
import { copyFileSync, mkdirSync } from "node:fs";

const src = new URL("../node_modules/@wasm-fmt/clang-format/", import.meta.url);
const dst = new URL("../vendor/", import.meta.url);
mkdirSync(dst, { recursive: true });
for (const f of [
	"clang-format-web.js",
	"clang-format-binding.js",
	"clang-format-runtime.js",
	"clang-format.wasm",
	"LICENSE",
	"LICENSE-LLVM.txt",
	"LICENSE-Bridge.txt",
	"LICENSE-WASI.txt",
]) {
	copyFileSync(new URL(f, src), new URL(f, dst));
}
