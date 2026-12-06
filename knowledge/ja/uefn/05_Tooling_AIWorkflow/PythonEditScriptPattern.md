# レベルを変更する Python スクリプトの型（preview/apply・preflight・単一トランザクション・冪等）

> 要約: UEFN 内 Python（または MCP 経由のスクリプト）でレベルを一括変更するときの安全な構成。対象の特定、全件事前解決、Undo 一回で戻せる適用、二重実行しても壊れない設計。AI に変更系スクリプトを書かせるときの雛形。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（8 は v44.00 の MCP 実行で確認。1〜7 の型は v43.00 までの実作業の記録で、v44.00 で変わる項目は見つかっていない）

## 問題 / 背景
- 対象をラベルで探すと、同名や改名で違うアクタを変える。
- 途中まで適用して失敗すると、中途半端な状態が残る。
- デバイスの Python プロパティ名は UEFN のリリースで変わる（例: 同じ設定が `knob_teleporter_group` と `Knob_TeleporterGroup`）。
- `ScopedEditorTransaction` で包まない変更は Ctrl+Z で戻せない。

## 解決策

### 1. スクリプトを役割で 3 つに分ける
| 役割の種類 | 役割 | 変更 |
|---|---|---|
| 確認用ツール | 人がいつでも実行できる確認用 | しない（変更が要るなら結果をもとに一括スクリプトを作る） |
| 変更を行う一括スクリプト | AI がレベル・Verse 参照・外部アクタを調べて対象を決めた一括変更 | する（JSON・事前照合・Undo 必須） |
| 単体ツール | 通常の Windows Python でも UEFN 内でも動き、ローカル MCP で読み書きする制作者向けツール | する（読み戻し・ロールバック必須） |
- 使わなくなったスクリプトは別のフォルダへ移し、「なぜ動かなくなったか・代替」を一覧に残す。

### 2. 対象は JSON で宣言、エントリーは薄く
- 対象と期待値は JSON に書く。エントリースクリプトは設定読み込みと共通処理呼び出しだけ。
- `mode: "preview"`（既定）は変更予定をログに出すだけ、`"apply"` のときだけ変更する。

### 3. アクタの特定: パスが主キー
1. `actor.get_path_name()` で探す。複数一致なら中止。
2. 0 件のときだけ `get_actor_label()` で探す。一意なら「パスが変わった（再作成された）」と警告して使う。複数・0 件ならエラー。
- ラベル変更は Verse の @editable 参照やタグを切らないが、ラベルで探す設定は合わせて更新が要る。

### 4. preflight: 全件解決してから変える
- 全対象を先に解決する。1 件でも未解決・曖昧・重複割り当てがあれば**何も変更しない**。

### 5. 単一トランザクション
```python
# 断片（`resolved` は preflight で解決した (actor, prop, value) の一覧）
with unreal.ScopedEditorTransaction("Apply layout changes"):
    for actor, prop, value in resolved:
        actor.set_editor_property(prop, value)
unreal.log("適用完了。Outliner を確認 → 保存 → Validation を実行してください")
```
- Undo 一回で全部戻せる。保存はスクリプトでしない（人が確認して保存）。
- トランザクションを使えなかった作業は、記録に「戻すのはバックアップから」と明記する。

### 6. 冪等にする
- 「まだ古い値（古い位置）のときだけ変更する」条件を入れ、二重実行しても二重にずれないようにする。
- 2 回目の実行で「変更なし」になることを確認項目にする。

### 7. プロパティ名は候補リストで解決
```json
{ "group_property": ["knob_teleporter_group", "Knob_TeleporterGroup"],
  "none_values": ["None", "NONE", ""] }
```
- `get_editor_property` が成功した最初の候補を使う。どれも読めなければ、実アクタ名・クラス名・試した候補をログに出して**変更せず**報告する。enum の「None」表現も候補で吸収する。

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

### 8. 結果をファイルに出し、MCP ではスクリプトの最後の式で返す
- 結果を txt / JSON に書き出し、AI が読める形にする。
- MCP の `execute_python` で流すときは、v44.00 では**最後の式の値が結果として返る**（文字列はそのまま、それ以外は JSON）。`print` は Output Log（LogPython）に行き、結果には入らない（片側だけ確認・v44.00）。preview の変更予定や apply の件数は dict にまとめ、スクリプトの最後の行に置く。v43.x までは最後の式の値は返らず、結果は `print` / ログ / ファイルで受け取っていた。
```python
# 断片（`MODE`・`resolved`・`unresolved`・`changed` は呼び出し側で作ったもの）
import unreal, json          # import は最上位だけ（関数の中は不可）
report = {"mode": MODE, "resolved": len(resolved), "unresolved": unresolved, "changed": changed}
report                       # 最後の式 = MCP の結果
```
- 同期の待ち（`time.sleep` など）は実行前にはじかれる。待ちが要る処理は `await` で書く（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)）。

## アンチパターン
- ラベルだけで対象を決める。
- 見つかった分だけ適用して、見つからなかった分をログに流すだけ。
- プロパティ名をハードコードして、UEFN 更新後に黙って何もしなくなる。
- 変更スクリプトの中で保存まで行う。

## 関連
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)、[UefnPythonBasics](UefnPythonBasics.md)、[McpWriteVerification](McpWriteVerification.md)
