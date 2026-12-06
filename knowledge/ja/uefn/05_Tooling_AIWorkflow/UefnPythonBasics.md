# UEFN Python の基本と制約

> 要約: UEFN 内 Python で何ができ、どう実行し、どこでつまずくか（モジュールキャッシュ、PySide 不在、MCP からは `execute_python` で実行する。v44.00 では最後の式の値が返り、`print` は Output Log に行く）。エディタ自動化スクリプトを書く前に読む。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（v44.00 の実行規則は MCP 実行で確認。v43.x の実測の項目は節ごとにその版を付ける）

## 問題 / 背景
- v44.00 時点では、UEFN 専用の Python SDK やゲームプレイ用 Python は無い。UE5 の `unreal` モジュール（エディタ自動化）に UEFN の許可リスト / Validation の制約が掛かったもの。
- MCP の `ValkyriePythonToolset.IsPythonEnabledInUEFN` が false でも、UEFN 内の Python は動いた。これを根拠に「Python は使えない」と結論づけたのは誤りだった。
- import したモジュールはエディタを閉じるまでキャッシュされ、共通モジュールを直しても古い定義で動く（「知らない列」エラーになった）。

## 解決策

### 実行方法
- Python Editor Scripting を**エディタ設定**で有効にする（v43.00 でプロジェクト設定から移った）。MCP には `ValkyriePythonToolset.EnablePythonForMainProject` もあるが、説明文どおり確認なしでプロジェクトの Python（起動スクリプトを含む）が走るようになるので、ユーザーがはっきり求めたときだけ使う。
- 人が実行するなら `Tools > Execute Python Script`、または Output Log で `py "<path>"`。
- **MCP からエディタ内 Python を実行できる**: `editor_toolset.toolsets.python_scripting.PythonScriptingTools` の `execute_python`。`unreal` モジュールが使える。
  - 引数は `{"script": {"language": "Python", "content": "<ソース>"}}`。`code` などのキーでは失敗する（v43.x の実測）。
  - `unreal` は最初から import 済み。同梱の Python は 3.11.8（v43.00 の実測）。
  - **会話ごとに最初に `read_me` を読む**決まり（ツールの説明文。名前空間・async/await・他のツールの組み合わせ方が書いてある）。`unreal` の API は使う前に `search_symbols` / `get_symbol` で確かめる。
  - v44.00 の実行の決まり（片側だけ確認（v44.00 MCP））:

    | 項目 | v44.00 の挙動 |
    |---|---|
    | 結果 | **最後の式の値**が返る。文字列はそのまま、それ以外は JSON |
    | `print` | Output Log（`LogPython`）に出る。結果には入らない → 返したい値はスクリプトの最後の式にする |
    | `import` | 最上位にしか書けない（関数の中は不可） |
    | 同期の待ち | `time.sleep`、`subprocess.run`、`requests.get` などは**実行前にはじかれる** |
    | `await` | 最上位で使える（長い処理は await で制御を返す） |

  - 他のツールは `call_tool` でスクリプトの中から呼べる（ツールセットの説明文。依存する呼び出しをつなぎ、大きな結果を絞ってから返す）。書き方は `read_me` で確かめる（説明文のみ）。
  - 実例（v43.x）: 撮影中だけ `r.EyeAdaptationQuality` を 0 にして戻す（[TransparentIconCapture](TransparentIconCapture.md)）、prefab の親を `unreal.BlueprintEditorLibrary.reparent_blueprint` で差し替える（[McpCapabilityMatrix](McpCapabilityMatrix.md)）。
  - 手元のファイルを送って実行する小さなラッパー（ファイルを読んで `content` に入れて呼ぶだけ）を作っておくと、長いスクリプトも回しやすい。
- v44.00 時点では、UEFN 同梱 Python に PySide は無い。Tkinter は使える（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md) の方式で）。

### よく使う API
- 仕組み・型の対応・編集 API の詳細は [UnrealPythonPluginInternals](UnrealPythonPluginInternals.md)（起動・sys.path・`execute_python` の検査）、[UnrealPythonReflectionModel](UnrealPythonReflectionModel.md)（`get_editor_property` の戻り値の構造体は持ち主への参照。書き換えると実物が変わる）、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)（サブシステム・アセットレジストリ・保存）。
- `unreal.EditorActorSubsystem.get_all_level_actors()`（Preview/PIE のアクタは除外して扱う）
- `get/set_actor_label`、`get/set_folder_path`、`get/set_editor_property`
- `unreal.ScopedEditorTransaction`（Undo 可能にする）、`unreal.ScopedSlowTask`（進捗。未検証（v44.00）: UEFN にあると確かめていない）、`unreal.log*`
- 実 API は `dir(unreal)` 等で現物確認する。
- MCP で届かないところを Python で埋めた例（片側だけ確認（v43.00 エディタ））:
  - Fortnite の小道具 BP の配置: `unreal.get_editor_subsystem(unreal.EditorActorSubsystem).spawn_actor_from_class(unreal.load_class(None, "<BP のパス>_C"), unreal.Vector(...), unreal.Rotator(...))`（MCP の `AddToSceneFromClass` は拒否される。[McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)）。
  - 組み込みデバイスのアセット参照のオプション: `actor.set_editor_property("sequence", level_sequence)`（シネマティックシーケンスの Sequence。`SetClassicDeviceOption` では選べない）。
  - レベルシーケンスの作成: `unreal.AssetToolsHelpers.get_asset_tools().create_asset(name, folder, unreal.LevelSequence, unreal.LevelSequenceFactoryNew())` → `seq.set_playback_end_seconds(秒)`（[SequencerAndAnimationPython](SequencerAndAnimationPython.md)）。
- Verse フィールドは `get_editor_property` では読めない → ツール経由で読む。v44.00 では component やデバイスの `Script` サブオブジェクトを `ObjectToolset.ListProperties / GetProperties` に渡す（説明文のみ。[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)）。
- コンテナ演算（片側だけ確認（v43.00 エディタ））:

  | 書き方 | v43.00 の結果 |
  |---|---|
  | `unreal.Array` の `a += [...]` | Array のまま（None にならない） |
  | `unreal.Set` の `s \|= {...}` | 使える |
  | `unreal.Set` の `s += ...` | TypeError（unsupported operand）。`\|=` か `add()` を使う |
  | `unreal.Array` の `>=` などの大小比較 | 例外「Only == and != comparison is supported」。比べるときは `list(a)` にしてから |
  - v42 までは `+=` が None を返したため `a = a + [...]` に書き換える回避コードが必要だった。v43.00 では要らない。Set に `+=` を使っていたコードは TypeError になるので `|=` に直す。

### MCP から渡す Python の書き方の癖
- MCP のツールを引数なしで呼ぶとスキーマが返ることがあり、必須の引数を確かめられる（v43.10 で確認）。
- `exec(compile(...))` で別ファイルを読み込むと `'await' outside function` になった（v43.x）。ファイルの中身を `script.content` に直接埋め込む。
- MCP に渡すスクリプトの改行は LF（CRLF だと失敗した。v43.x）。
- エラーの後は何が適用されたかを読んで確かめてから再試行する。
- Verse だけの反映（`push`）が BuildAll の後で使えないときは、セッションを `StopSession` → `StartSession` で立て直す。ビルドは v44.00 では `SolarisEditor.VerseSourceEditorSubsystem.BuildAll`（[VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)）。
- v43.x までは `ProgrammaticToolset.execute_tool_script`（サンドボックス）で複数のツール呼び出しをまとめていた。`unreal` は import できず、許可モジュールは `time` / `json` / `math` / `re` / `copy` / `datetime` だけで、`async def run()` は dict を返す必要があった。v44.00 の一覧にこのツールは無い。

### エディタが開いているアセットを差し替える（片側だけ確認（v43.10 エディタ））
- エディタが読み込んでいる `.uasset` はファイルコピーで上書きできない（「Device or resource busy」）。パッケージを外してからコピーし、読み直す。
```python
# 断片（`src_uasset` / `dst_uasset` は差し替え元・先のファイルパス）
import unreal, shutil
asset = unreal.load_asset("/<Proj>/<Folder>/SM_X")
pkg = asset.get_package()
del asset
unreal.EditorLoadingAndSavingUtils.unload_packages([pkg])
shutil.copyfile(src_uasset, dst_uasset)   # 旧版の取り出しは RevisionControlLoreNotes の 14
```

### プロジェクト内の全オブジェクトのクラスを数える（片側だけ確認（v43.10 エディタ））
- `unreal.ObjectIterator()` で、パスがプロジェクト配下のオブジェクトのクラス名を数えると、entity に付いた component だけでなく `@editable` の中に入れ子で置かれた Verse のインスタンスまで拾える。削除の前後で数を比べると欠落が分かる（[AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md) の 5）。
```python
import unreal, collections
# 断片（`VERSE_PREFIX` は下のコメントの接頭辞の文字列。集計した `cnt` は呼び出し側で出力する）
cnt = collections.Counter()
for o in unreal.ObjectIterator():
    try:
        p = unreal.SystemLibrary.get_path_name(o)
    except Exception:
        continue
    if p.startswith("/<Proj>/"):
        cn = o.get_class().get_name()
        if cn.startswith(VERSE_PREFIX):   # Verse のクラス名の接頭辞「<Verse のフォルダ名>-」。実物の 1 つを print して確かめる
            cnt[cn] += 1
```

### 触らないもの
- Details に表示されないプロパティ、許可リスト外の変更、プロジェクト外コンテンツへの変更（Validation 失敗の原因）。
- `.uasset` や外部アクタをファイルとして直接編集しない。

### モジュールキャッシュ対策
エントリースクリプトで、同フォルダの自作モジュールを `sys.modules` から外してから import する。スクリプトのディレクトリを `sys.path` にも足す。
```python
# 断片（`my_common` などはこのページに無い自作モジュールの例）
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
if HERE not in sys.path:
    sys.path.insert(0, HERE)
if __name__ == "__main__":
    for m in ("my_client", "my_gui", "my_common"):
        sys.modules.pop(m, None)
    import my_common
    my_common.main()
```

### 結果を AI が読める形で残す
- 実行結果は固定プレフィックス付きで Output Log に出し、さらに txt / JSON に書き出す。AI はそのファイルを読んで次の判断をする。

## アンチパターン
- MCP のフラグだけを見て Python の可否を判断する。
- 共通モジュールを直した後、エディタを再起動せず・キャッシュも消さずに「直らない」と悩む。
- PySide 前提の GUI を書く。

## 関連
- [PythonEditScriptPattern](PythonEditScriptPattern.md)、[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)、[UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md)、[McpCapabilityMatrix](McpCapabilityMatrix.md)
