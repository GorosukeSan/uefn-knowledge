# UEFN の Python 実行環境（sys.path・起動スクリプト・コードを渡す経路・スタブ・unreal モジュールの有無）

> 要約: UEFN のエディタ内 Python が、どこを `sys.path` に入れ、プロジェクトの `Content/Python` や `init_unreal.py` を読むのか、どの経路（`py` コマンド・MCP の `execute_python`）でコードを受け取るか、API の名前をどう探すか（巨大なスタブを MCP の検索ツールで引く）を、UEFN エディタでの読み取り確認でまとめた。プロジェクトの `Content/Python` は `sys.path` に入っておらず、`init_unreal.py` を置いても起動時に走る前提では組めない。使い方の基本は [UefnPythonBasics](UefnPythonBasics.md)、型の対応は [UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)、編集 API は [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（エディタでの読み取り専用の確認。実際に起動スクリプトを置いて再起動する確認はしていない）

## 問題 / 背景
- Unreal の一般の資料にある「プロジェクトの `Content/Python/init_unreal.py` に書けば起動時に動く」「`py` で何でも動く」は、UEFN ではそのまま通らない。
- `unreal` モジュールは C++ のリフレクションから**実行時に**作られる。IDE 用のスタブは別に生成されるファイルで、UEFN のスタブは約 2,790,000 行・約 150 MB あり、手で開いて読むものではない。
- MCP の `execute_python` は「エディタ内の Python に文字列を渡す」だけでなく、トップレベル `await`・座標変換ヘルパー `luf`・ブロッキング呼び出しの検査などを足した実行器。素の `py` と同じではない。

## 解決策

### 1. UEFN の Python 実行環境（片側だけ確認・v43.12）
- 同梱の Python は 3.11.8。
- `unreal.PythonScriptPluginSettings` / `PythonScriptPluginUserSettings` は Python からは見えない（`hasattr` が False）。設定を Python から読んで判断することはできない。
- コンソール変数は `Engine.Python.IsPythonInRestrictiveMode` = 1、`Engine.Python.IsPythonLifeCycleDynamic` = 0、`Engine.Python.IsEnabledByDefault` = 1 だった。

### 2. sys.path に入るもの（片側だけ確認・v43.12）
- `sys.path` は同梱 Python の標準ライブラリ類と、エンジンのプラグインの `Content/Python`（PythonScriptPlugin・ToolsetRegistry・EditorToolset・AnimationAssistantToolset・MetaSoundToolset・GeometryToolset）だけだった。**プロジェクトの `Content/Python` もユーザーフォルダの `Python` も入っていない。**
- 自作モジュールを import するときは、自分で `sys.path` に足す（[UefnPythonBasics](UefnPythonBasics.md) のモジュールキャッシュ対策）。

### 3. 起動スクリプト
- 上の 2 でプロジェクトのフォルダが `sys.path` に無いことから、**プロジェクトに `init_unreal.py` を置いても起動時には走らない**前提で組む。未検証: 実際に置いて再起動した確認はしていない（他の作業中のエディタを再起動できなかったため）。
- 起動時に自動で何かをさせたいときは、UEFN では人の操作か MCP からの呼び出しで毎回流す。

### 4. コードを渡す経路
| 経路 | UEFN |
|---|---|
| Output Log / コンソールの `py <コード または ファイル.py 引数>` | 使える（[UefnPythonBasics](UefnPythonBasics.md)） |
| `unreal.PythonScriptLibrary`（`execute_python_command`・`execute_python_command_ex`・`add_additional_path` など） | 存在する（片側だけ確認・v43.12。`dir` で確認） |
| MCP の `PythonScriptingTools.execute_python` | 主な経路（片側だけ確認・v43.00〜v43.12） |
- コマンドラインの `-ExecutePythonScript` やリモート実行は、UEFN の起動を作業者が制御しない・設定が Python から見えないため使わない（試していない）。MCP の `execute_python` を使う。

### 5. MCP の `execute_python` が足しているもの
`read_me` の本文（UEFN v43.12 で取得）と UEFN エディタでの確認による。
- 呼ぶたびに**新しい名前空間**で動く。`unreal` は import 済み、`asyncio` も使える。サンドボックスは無い（`read_me`「full interpreter access and no sandbox」）。前の呼び出しで定義した変数は残らない（モジュールとして import したものは `sys.modules` に残る）。
- **トップレベルに `await` を書ける。**長い処理ではループの中で `await asyncio.sleep(0)` を入れてエディタに制御を返す（返さないとその間エディタが止まる）。1 回の呼び出しは短くし、大きな作業は呼び出しを分ける（`read_me` の指示）。
- 他の Toolset は `import toolset_registry` → `await toolset_registry.execute_tool("<Toolset の完全名>", "<Tool 名>", {引数の dict})`。戻り値は dict で、値は `returnValue` にある（`read_me`）。
- エディタが LUF 表示のときは名前空間に `luf` がある。`unreal.Vector` / `Rotator` / `Transform` は**常にエンジンの FRU（前・右・上）のまま**で、自動変換は無い。人に見せる座標や Verse と合わせる座標は `luf.vector_from_luf(left, up, forward)`、`luf.vector_as_luf(v)`（戻り値の x=Left, y=Up, z=Forward）、`luf.rotator_from_luf(...)`、`luf.rotator_as_luf(r)` で変換する。スケールは `is_scale=True`（符号を反転しない）。片側だけ確認・v43.12。`luf` が名前空間にあることを確認。
- 実行前にコードを検査し、次のものがあると**1 行も実行せずに拒否**する（片側だけ確認・v43.12）:
  - トップレベル以外の import（関数の中だけでなく `try:` の中の import も「imports must be at the top level of the script」で拒否された）、`from x import *`。
  - `time.sleep`（`if False:` の中で呼ばない行でも「Rejected: line 3, 'time.sleep(...)' blocks …」で拒否された）。v44.00 では `subprocess.run`・`requests.get` なども実行前に拒否された（[UefnPythonBasics](UefnPythonBasics.md)）。代わりは `await asyncio.sleep(...)`、`await toolset_registry.execute_tool(...)`。
- スクリプトの**最後の式の値**が戻り値になる（`x = 40` / `x + 2` で `"42"`。片側だけ確認・v43.12）。`print` の出力と合わせて返る。
- `ProgrammaticToolset.execute_tool_script` はこれと別物で、`unreal` を import できないサンドボックス（[UefnPythonBasics](UefnPythonBasics.md)）。

### 6. スタブ（unreal.py）と API の探し方
- UEFN にスタブは存在した（約 2,790,000 行、約 150 MB。片側だけ確認・v43.12）。`unreal.is_stub_file_current()` は False（このセッションでは書き直していない）。`generate_stub_file` は存在するが、重い書き込みのため呼んでいない。
- 探し方は MCP の `PythonScriptingTools` の読み取りツールを使う（片側だけ確認・v43.12）:
  - `search_symbols {pattern: "<正規表現>", names_only?: bool, max_results?: int}` … クラス・関数・プロパティの定義行を探す（引数名は `pattern`。`query` ではエラー）。
  - `get_symbol {name: "<クラス名など>"}` … 継承元ごとのメソッド一覧つきで定義を返す。
  - `grep_stubs {pattern: "..."}` … スタブ全体の行 grep（`deprecated:` の確認に便利）。
  - `read_me` … `execute_python` の使い方（上の 5）。
- スタブの `deprecated:` 行は Python 側の警告と同じ情報源。古い API（`EditorLevelLibrary` など）の置き換え先が書いてある（[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md) の 2）。
- **UEFN では、公開されている汎用の Unreal の Python ドキュメントよりスタブを正とする。**

### 7. unreal モジュールにあるもの・無いもの（片側だけ確認・v43.12。`hasattr` で確認）
- v43.12 の `unreal` に無かったもの: `Object.edit_property` / `modify_property`、`unreal.LegacyPropertyAccess`、`unreal.PropertyBag`、`unreal.VersePath`、`unreal.get_world_subsystem`。
- あったもの: `uclass` / `ustruct` / `uenum` / `ufunction` / `uproperty` / `uvalue`、`register_slate_pre/post_tick_callback`、`register_ticker_callback`、`register_python_shutdown_callback`、`ObjectIterator` / `ClassIterator` / `TypeIterator`、`InstancedStruct`、`AsyncFunctionResult`、`get_blueprint_generated_types`、`get_type_from_property`、`collect_garbage`、`purge_object_references`、`ToolsetRegistry`。
- 外部の資料にある API は**必ずスタブで有無を確かめてから**使う。

## アンチパターン
- 一般の Unreal の資料どおりにプロジェクトの `Content/Python/init_unreal.py` を置いて、起動時に動く前提で組む。
- `execute_python` で `await asyncio.sleep(0)` を挟まずに数千件のループを回す。
- `unreal.Vector` に LUF の値をそのまま入れる（FRU に変換しない）。
- 公開ドキュメントだけを見て、スタブで有無を確かめずに API を使う。

## 関連
- [UefnPythonBasics](UefnPythonBasics.md)、[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)
