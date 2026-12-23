# レベルを変更する Python スクリプトの型（preview/apply・preflight・単一トランザクション・冪等）

> 要約: PythonでレベルをまとめていじるスクリプトをAIに書かせるとき、違うアクタを変えたり、途中で失敗して戻せなくなったりしないための型を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（8 は v44.00 の MCP 実行で確認。1〜7 の型は v43.00 までの実作業の記録で、v44.00 で変わる項目は見つかっていない）

## こんな事故が起きます
対象をラベルで探すと、同じ名前や改名のせいで、違うアクタを変えてしまうことがあります。途中まで適用して失敗すると、中途半端な状態が残ります。

また、デバイスのPythonプロパティ名はUEFNのリリースで変わります（同じ設定が`knob_teleporter_group`だったり`Knob_TeleporterGroup`だったりします）。それから、`ScopedEditorTransaction`で包まない変更は、Ctrl+Zで戻せません。

これを防ぐための型が、ここからの8つです。AIに変更系のスクリプトを書かせるときの雛形にしてください。

## スクリプトの型

### 1. スクリプトを役割で3つに分ける
| 種類 | 役割 | 変更 |
|---|---|---|
| 確認用ツール | 人がいつでも実行できる確認用です | しません（変更が要るなら、結果をもとに一括スクリプトを作ります） |
| 変更を行う一括スクリプト | AIがレベル・Verse参照・外部アクタを調べて対象を決めた一括変更です | します（JSON・事前照合・Undo必須） |
| 単体ツール | 通常のWindows PythonでもUEFN内でも動き、ローカルMCPで読み書きする制作者向けツールです | します（読み戻し・ロールバック必須） |

使わなくなったスクリプトは別のフォルダへ移して、「なぜ動かなくなったか・代わりは何か」を一覧に残しておきましょう。

### 2. 対象はJSONで宣言、エントリーは薄く
対象と期待値はJSONに書きます。エントリースクリプトがするのは、設定の読み込みと共通処理の呼び出しだけです。

`mode: "preview"`（既定）は変更予定をログに出すだけで、`"apply"`のときだけ実際に変更します。

### 3. アクタの特定: パスが主キー
アクタは次の順で探します。

1. `actor.get_path_name()`で探します。複数一致したら中止します。
2. 0件のときだけ`get_actor_label()`で探します。一意なら「パスが変わった（再作成された）」と警告して使います。複数か0件ならエラーです。

ラベルを変えても、Verseの@editable参照やタグは切れません。ただし、ラベルで探している設定は、合わせて更新してください。

### 4. preflight: 全件解決してから変える
変更の前に、全対象を解決します。1件でも未解決・曖昧・重複割り当てがあれば、何も変更しないでください。

### 5. 単一トランザクション
```python
# 断片（`resolved` は preflight で解決した (actor, prop, value) の一覧）
with unreal.ScopedEditorTransaction("Apply layout changes"):
    for actor, prop, value in resolved:
        actor.set_editor_property(prop, value)
unreal.log("適用完了。Outliner を確認 → 保存 → Validation を実行してください")
```

まとめて1つのトランザクションに包んでおけば、Undo1回で全部戻せます。保存はスクリプトではせず、人が確認してから行います。

トランザクションを使えなかった作業は、「戻すのはバックアップから」と記録に書いておきましょう。

### 6. 冪等にする
冪等というのは、何回実行しても結果が変わらないことです。「まだ古い値（古い位置）のときだけ変更する」という条件を入れておけば、2回実行しても二重にずれません。2回目の実行で「変更なし」になることを、確認項目にします。

### 7. プロパティ名は候補リストで解決
名前がリリースで変わるので、候補をリストにして持っておきます。

```json
{ "group_property": ["knob_teleporter_group", "Knob_TeleporterGroup"],
  "none_values": ["None", "NONE", ""] }
```

使うのは、`get_editor_property`が成功した最初の候補です。どれも読めない場合は変更せず、実アクタ名・クラス名・試した候補をログに出して報告します。enumの「None」の表し方の違いも、候補で吸収します。

```python
import unreal

def read_first_property(actor, candidates):
    """候補名を順に試し、最初に読めた (名前, 値) を返す。どれも読めなければ None。"""
    for name in candidates:
        try:
            return name, actor.get_editor_property(name)
        except Exception:
            continue
    return None
```

### 8. 結果をファイルに出し、MCPではスクリプトの最後の式で返す
結果はtxtやJSONに書き出して、AIが読める形にします。

MCPの`execute_python`で流すとき、v44.00では最後の式の値が結果として返ります（文字列はそのまま、それ以外はJSONです）。`print`の出力はOutput Log（LogPython）に行くだけで、結果には入りません。

なので、previewの変更予定やapplyの件数はdictにまとめて、スクリプトの最後の行に置きましょう。v43.xまでは最後の式の値が返らなかったので、`print`やログ、ファイルで結果を受け取っていました。

```python
# 断片（`MODE`・`resolved`・`unresolved`・`changed` は呼び出し側で作ったもの）
import unreal, json          # import は最上位だけ（関数の中は不可）
report = {"mode": MODE, "resolved": len(resolved), "unresolved": unresolved, "changed": changed}
report                       # 最後の式 = MCP の結果
```

ちなみに、`time.sleep`のような同期の待ちは、実行前にはじかれます。待ちが要る処理は`await`で書いてください（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)）。

## やりがちな失敗
- ラベルだけで対象を決める。
- 見つかった分だけ適用して、見つからなかった分はログに流すだけにする。
- プロパティ名をハードコードして、UEFNの更新後に黙って何もしなくなる。
- 変更スクリプトの中で、保存まで行う。

## 確認したこと
- 片側だけ確認（v44.00）: 8の、最後の式の値が結果として返ること。
- 1〜7の型は、v43.00までの実作業の記録です。v44.00で変わる項目は見つかっていません。

## 関連
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)、[UefnPythonBasics](UefnPythonBasics.md)、[McpWriteVerification](McpWriteVerification.md)
