# Verse から参照する仕掛け・entity の命名規則

> 要約: Verse から参照されるデバイス（仕掛け）に「どう参照されているか」を名前で表す規則と、MCP の名前の癖を踏まえた entity 命名。レベル整理・不要デバイスの洗い出し・AI による配置で使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- アウトライナーを見ても、どのデバイスが Verse から使われているか、タグ参照か @editable 参照かが分からない。片方の参照だけ外して壊す。
- MCP の `CreateEntity` は名前末尾の数字を削る。

## 解決策

### 1. 参照方法を名前に含める: `<接頭辞>_<種別>_<種類>_<用途>`
| 種別 | 意味 |
|---|---|
| `T` | タグで 1 つ取得（同じタグが 2 台あるとどちらか不定） |
| `TG` | タグでグループ全部を取得 |
| `E` | `@editable` で参照（バインディングや配列内を含む） |
| `TE` | タグと @editable の両方（片方を外すともう片方が壊れる） |
| `V` | Verse 製デバイスそのもの |
| `N` | 直接参照は無いが Verse の仕組みと組で動く（整理候補でもある） |
- 例: `DEV_E_Teleporter_Exit`（接頭辞は Verse から参照されるデバイスであることを示す任意の固定文字列）。
- 置き場はアウトライナーの任意のフォルダ。
- 参照方法を変えたら名前も変える。デバイス以外のアクタには付けない。
- 名前を変える前に他者のロックを確認する（[RevisionControlLoreNotes](RevisionControlLoreNotes.md)）。
- ラベル変更は @editable 参照やタグを切らないが、ラベルで探すスクリプトの設定は更新が要る。

### 2. 参照方法の機械的な判定
- タグ参照: アクタの `VerseTagMarkup` を見る。
- @editable 参照: 参照元（Verse component を持つ entity / デバイス）のパッケージ内に、対象アクタの外部アクタパッケージパスが文字列として含まれるか grep する。

### 3. MCP で作る entity の名前
- 末尾の数字は削られる → 数字を前に置くか、末尾を文字にする（`A_Item`、`01_Item`）。改名ツールは無いので最初から決める。

## アンチパターン
- 用途だけの名前（`Teleporter3`）で、参照方法が分からない。
- タグと @editable の両方で参照しているデバイスの片方だけ外す。

## 関連
- [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
- [RevisionControlLoreNotes](RevisionControlLoreNotes.md)
