# Toolset Registry のスキーマを保存して Tool 名・引数を推測しない

> 要約: AIがMCPのツール名や引数を推測して動かない、という人向けに、スキーマをファイルに保存して、それを読んでから書くやり方を紹介します。
> 対象: UEFN v44.00

## 名前や引数はバージョンで変わります
ツールセットの種類や引数は、バージョンで変わります。v43.10からv44.00では、ツールを持つツールセットが62から97になりました。ツールは854から1429（追加940、削除365、引数変更22）で、主なツールセットの名前も変わっています（[MCPでできること / できないこと](McpCapabilityMatrix.md)の「役割ごとのツールセット」）。v44.10では、さらに109ツールセット、1676ツールに増えました。

そのため、AIがツール名や引数を推測して書くと動きません。それと、VerseフィールドはPythonの`get_editor_property`では読めないので、こちらも注意してください。

## スキーマを保存して使う

### スキーマを取得して保存
MCPには、入口になるツールがあります。

| ツール | 用途 |
|---|---|
| `list_toolsets` | ツールセットの名前と説明の一覧です |
| `describe_toolsets` | ツールセット名の配列を渡します。`include_schemas`で引数・戻り値のスキーマも返ります |
| `describe_tools` | ツールを名前で指定して、説明・スキーマを返します |
| `call_tool` | `{toolset_name, tool_name, arguments}`で実行します |

v43.xの`describe_toolset`（単数）は、v44.00にはありません。古いクライアントやスクリプトは書き換えてください。MCPの`PythonScriptingTools`にある`get_symbol`（ツールセット名か、`ツールセット名.ツール名`を渡すと説明とシグネチャが出ます）や`search_symbols`でも引けます。

UEFN内のPythonからは、`unreal.ToolsetRegistry`を使って次のように取得できます。

```python
# 保存先のパスは各自で決める
import json, unreal
if unreal.ToolsetRegistry.is_available():
    schemas = json.loads(unreal.ToolsetRegistry.get_all_toolset_json_schemas())
    # ここで schemas を固定パスへ、一時ファイル経由で保存する
```

これはv43.00で動かした方法です。v44.10のPython APIにも、同じ名前の関数があります。MCPにつないでいるなら、上の入口のツールでも取れます。保存先の制限と一時ファイルの使い方は、[自動化ツール・GUIを安全に作るためのルール](AutomationToolSecurity.md)にあります。

取得した一覧は、決まったパスのJSONに保存します。自分用の一覧ファイルの例だと、項目はtoolset / tool / access / args / descです。describeの生の応答も、別に残しておきます。

変更系のスクリプトは、必ずこのJSONを読み込んでから実装します。なければ、先に一覧の取得を求めて止まるようにします。

そしてUEFNを更新するたびに取り直して、前のバージョンとの差分（追加・削除・引数の変化）を自分用のメモに出します。差分に出たツール名で手元の資料をgrepして、書き換えてあげてください。

数えるときは、少し注意です。`list_toolsets`の応答は説明文に箇条書きを含むことがあり、「`- `で始まる行」を数えるとツールセットの数が多めに出ます。ツールを持つツールセットの数で数えましょう。

v44.00で間違えやすいのは、次の点です。

- `access`はread / write / executeの3種です。executeは、ビルド、セッション、PCGの実行、プロジェクトの開閉などの非同期の処理に多いです。
- 説明文は、日本語に訳されたものと英語のままのものが混ざります（エディタの表示言語によります）。名前で探して、説明文の言語に頼らないようにします。
- 説明文で別のツールセット（例は`SlateInspectorToolset`）を案内していても、一覧にそのツールセットがないことがあります。

### UEFN内Pythonからツールセットを実行
v44.00では、`execute_python`の中から`call_tool`で他のツールを呼びます。前の結果を使う呼び出しをつないだり、大きな結果を絞ってから返したりするときに使います。

```python
# MCP の execute_python に渡すスクリプト（v44.00）
level = await call_tool("EditorToolset.LevelToolset.GetCurrentLevel")
{"level": level}   # 最後の式の値が返る
```

入口のツールの`call_tool`と名前は同じですが、渡し方が違います。こちらは`ツールセット名.ツール名`を1つの文字列で渡して、引数は`引数名=値`の形で続けます。呼び出しが失敗すると例外になります。`unreal.ToolsetRegistry.execute_tool`を直接呼ぶ書き方は、実行前にはじかれます。ほかの決まりは、会話の最初に`read_me`を読んで確かめてください。

v43.xでは、エンジン同梱の`toolset_registry`パッケージの`execute_tool(toolset, tool, arguments)`で呼べます。下は、v43.xで動かした形です。

```python
# `path` は読みたいオブジェクトのパス。各自で渡す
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

importに失敗したら、MCP ToolsetsとPython Editor Scriptingが有効かを確認してください。アンダースコア付きの内部モジュールなので、UEFNを更新したら場所を見直してください。

v43.xでは、`execute_python`の中で`r = await toolset_registry.execute_tool(<toolset>, <tool>, <dict>)`をトップレベルに書けました。`DeviceToolset.SetDeviceProperty`などの変更系も通り、デッドロックしませんでした。

v43.00で見えた新しいツールセットは、次のようなものでした。`PCGToolset` / `PCGSpatialToolset`、SpatialProfiler / Insights、`animation_toolset.*`（Sequencer）、`MetaSoundAuthoringToolset`、`SceneCaptureToolset`、カーブアトラス、`FortPlayerToolset`、`PrefabToolset`です。このうち`animation_toolset.*`と`PrefabToolset`は、v44.00の一覧にはもうありません。IKリターゲッターのツールセットは、v43.00とv44.10のどちらの一覧にもありません。

Verseフィールドを読みたいときは、ツールを経由します。v44.00では、componentやデバイスの`Script`サブオブジェクトを`ObjectToolset.GetProperties`に渡します（[MCPでできること / できないこと](McpCapabilityMatrix.md)）。

また、ツールの実行は、中身を変更することがあります。一覧を表示するだけのGUIでは、使わないでください。

## やりがちな失敗
- 外部の資料や古いメモのツール名で実装する。
- スキーマのJSONを更新しないまま、UEFNを更新して使い続ける。
- 入口のツール名（`describe_toolset`など）を古いバージョンのまま固定したクライアントを使い続ける。

## 関連
- [UEFN内PythonとMCPのデッドロック回避](PythonMcpDeadlockAvoidance.md)、[MCPでできること / できないこと](McpCapabilityMatrix.md)、[自動化ツール・GUIを安全に作るためのルール](AutomationToolSecurity.md)
