// clang-format を WebAssembly としてブラウザ内で実行する。
// 整形対象のコードはどこにも送信されない。
import init, { format, version } from "./vendor/clang-format-web.js";

const $ = (id) => document.getElementById(id);
const input = $("input"), output = $("output"), config = $("config");
const lang = $("lang"), style = $("style"), auto = $("auto");
const status = $("status");

input.value = `#include <iostream>
#include <vector>
using namespace std;
template<typename T> T sum(const vector<T>&v){T s{};for(const auto&x:v){s+=x;}return s;}
int main(int argc,char**argv){
vector<int> v={1,2,3,4,5};
  if(argc>1){cout<<"args: "<<argc<<endl;}
      cout<<"sum = "<<sum(v)<<endl;
return 0;}
`;
config.value = `BasedOnStyle: LLVM
IndentWidth: 4
ColumnLimit: 100
BreakBeforeBraces: Allman
`;

function run() {
	const s = style.value === "custom" ? config.value : style.value;
	const t0 = performance.now();
	try {
		output.value = format(input.value, lang.value, s);
		status.className = "";
		status.textContent = `整形完了 (${(performance.now() - t0).toFixed(1)} ms)`;
	} catch (e) {
		status.className = "error";
		status.textContent = String(e?.message ?? e);
	}
}

let timer;
function schedule() {
	if (!auto.checked) return;
	clearTimeout(timer);
	timer = setTimeout(run, 200);
}

try {
	await init(); // vendor/clang-format.wasm を取得して初期化
} catch (e) {
	status.className = "error";
	status.textContent = `clang-format の読み込みに失敗しました: ${e?.message ?? e}`;
	throw e;
}

$("version").textContent = version();
$("run").disabled = $("copy").disabled = false;

$("run").addEventListener("click", run);
$("copy").addEventListener("click", async () => {
	await navigator.clipboard.writeText(output.value);
	status.className = "";
	status.textContent = "コピーしました";
});
input.addEventListener("input", schedule);
config.addEventListener("input", schedule);
lang.addEventListener("change", run);
style.addEventListener("change", () => {
	$("config-pane").hidden = style.value !== "custom";
	run();
});
run();
