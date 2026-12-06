# Toolset Registry のスキーマを保存して Tool 名・引数を推測しない

> 要約: MCP の入口のツール（`list_toolsets` / `describe_toolsets` / `describe_tools`）か `unreal.ToolsetRegistry` で Toolset の JSON Schema を取得してファイルに保存し、自動化スクリプトはそれを読んでから書く。UEFN 更新直後は必ず取り直して前の版と比べる。UEFN 内 Python から Toolset を実行する方法も含む。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（v44.00 の MCP の入口のツールと execute_python で確認。Python からの Toolset 実行は v43.00 の実測で、v44.00 では未検証）

## 問題 / 背景
- Toolset の顔ぶれ・引数はバージョンで変わる。v43.10 → v44.00 では、ツールを持つツールセットが 62 → 97、ツールが 854 → 1429（追加 940・削除 365・引数変更 22）になり、主なツールセットの名前も変わった（[McpCapabilityMatrix](McpCapabilityMatrix.md) の「ツールセットの地図」）。AI が Tool 名や引数を推測して書くと動かない。
- Verse フィールドは Python の `get_editor_property` では読めない。

## 解決策

### スキーマを取得して保存
- **MCP の入口のツール**（v44.00、片側だけ確認（v44.00 MCP））:

  | ツール | 用途 |
  |---|---|
  | `list_toolsets` | ツールセットの名前と説明の一覧 |
  | `describe_toolsets` | ツールセット名の配列を渡す。`include_schemas` で引数・戻り値のスキーマも返す |
  | `describe_tools` | ツールを名前で指定して説明・スキーマを返す |
  | `call_tool` | `{toolset_name, tool_name, arguments}` で実行 |

  - v43.x の `describe_toolset`（単数）は v44.00 には無い。古いクライアント・スクリプトは書き換える。
  - エディタ内では `PythonScriptingTools.get_symbol`（ツールセット名・ツール名を渡すと説明とシグネチャ）/ `search_symbols` でも引ける。
- **UEFN 内 Python から**:
```python
# 断片（保存先のパスは各自で決める）
import json, unreal
if unreal.ToolsetRegistry.is_available():
    schemas = json.loads(unreal.ToolsetRegistry.get_all_toolset_json_schemas())
    # 固定パスへ一時ファイル経由で保存（保存先の制限は [AutomationToolSecurity](AutomationToolSecurity.md)）
```
  - v43.00 で確かめた経路。v44.00 で同じ関数が残っているかは未検証（v44.00 の記録は MCP の入口のツールで取った）。
- 取得した一覧は決まったパスの JSON（自分用の一覧ファイルの例。項目は toolset / tool / access / args / desc）に保存する。describe の生の応答も別に残す。
- 変更系スクリプトは必ずこの JSON を読み込んでから実装する。無ければ先にカタログ取得を要求する。
- **UEFN 更新のたびに取り直し、前の版との差分（追加・削除・引数の変化）を自分用のメモに出す。** 差分に出たツール名で手元の資料を grep して書き換える。
- 数えるときの注意: `list_toolsets` の応答は説明文に箇条書きを含むことがあり、「`- ` で始まる行」を数えるとツールセットの数が多めに出る。ツールを持つツールセットの数で数える。
- v44.00 で読み方の分かれ目になる点:
  - `access` は read / write / execute の 3 種。execute は非同期の処理（ビルド、セッション、PCG の実行、プロジェクトの開閉など）に多い。
  - 説明文が日本語に訳されているツールと英語のままのツールが混ざる（エディタの表示言語による）。名前で探し、説明文の言語に頼らない。
  - 説明文の中で別のツールセット（例 `SlateInspectorToolset`）を案内していても、そのツールセットが一覧に無いことがある。

### UEFN 内 Python から Toolset を実行
- **v44.00**: `execute_python` の中から `call_tool` で他のツールを呼ぶ（`PythonScriptingTools` の説明文。「依存する呼び出しをつなぎ、大きな結果を返す前に絞る」用途）。書き方の細部は会話の最初に `read_me` を読んで確かめる（説明文のみ。v44.00 で実際に call_tool を Python から呼んだ確認はまだ無い）。
- v43.x では、エンジン同梱の `toolset_registry` パッケージの `execute_tool(toolset, tool, arguments)` で呼べた（片側だけ確認（v43.00 エディタ））。v44.00 で使えるかは未検証（v44.00）。
```python
# 断片（`path` は読みたいオブジェクトのパス。各自で渡す）
# v43.x で確かめた形（人が py で動かすスクリプト用）
import asyncio, unreal
from toolset_registry._registry_interface import execute_tool
from toolset_registry._asyncio.editor_event_loop_manager import EditorEventLoopManager

async def read_props(obj_path):
    result = await execute_tool(
        "EditorToolset.ObjectToolset", "ListProperties",
        {"instance": {"refPath": obj_path}})               # 引数は dict
    value = result.get("returnValue") if isinstance(result, dict) else result
    unreal.log(f"[Tool] {value}")                        # 結果はログ / ファイルへ出す

asyncio.run_coroutine_threadsafe(read_props(path), EditorEventLoopManager.get_or_create_loop())
```
- import に失敗したら、MCP Toolsets と Python Editor Scripting が有効か確認する。アンダースコア付きの内部モジュールなので、UEFN 更新で場所が変わり得る。
- v43.x では、`execute_python` の中で `r = await toolset_registry.execute_tool(<toolset>, <tool>, <dict>)` をトップレベルに書け、`DeviceToolset.SetDeviceProperty` などの変更系も通り、デッドロックしなかった。
- v43.00 で見えた新しい Toolset は `PCGToolset` / `PCGSpatialToolset`、SpatialProfiler / Insights、`animation_toolset.*`（Sequencer）、`MetaSoundAuthoringToolset`、`SceneCaptureToolset`、カーブアトラス、`FortPlayerToolset`、`PrefabToolset` だった。IK リターゲッターは名前に出る Toolset が見当たらなかった。
- Verse フィールドの読み取りはツール経由で行う（v44.00 では component・デバイスの `Script` サブオブジェクトを `ObjectToolset.GetProperties` に渡す。[McpCapabilityMatrix](McpCapabilityMatrix.md)）。
- ツールの実行は変更を伴い得る。一覧表示だけの GUI では使わない。

## アンチパターン
- 外部資料や古いメモのツール名で実装する。
- スキーマ JSON を更新しないまま UEFN を更新して使い続ける。
- 入口のツールの名前（`describe_toolset` など）を古い版のまま固定したクライアントを使い続ける。

## 関連
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)、[McpCapabilityMatrix](McpCapabilityMatrix.md)、[AutomationToolSecurity](AutomationToolSecurity.md)
