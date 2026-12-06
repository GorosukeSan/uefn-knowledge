# スプレッドシート（CSV）→ JSON → レベル反映パイプライン

> 要約: 人が編集する CSV を検査して JSON 化し、MCP で component に書き込み、Verse が解釈する設定パイプラインの作り方。数値バランスや大量の設定値を AI/スクリプトで流し込むときに使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- 大量の設定値を @editable に 1 つずつ入れるのは MCP でも手間で、Verse クラスの配列は MCP で書けない（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)）。
- 検査が甘いと範囲外値や重複 ID がレベルに入り、途中失敗で中途半端な状態が残る。
- CSV とレベルの値は、エディタで直接変えられてずれていく。

## 解決策

### 1. Verse 側: 数値設定の受け口を 3 つ用意し、読み口を 1 つにする
- (a) 各 component 自身の @editable、(b) 設定用 entity の settings component の @editable、(c) CSV から作った JSON 文字列の @editable。
- 設定 entity への参照が空なら自分の値、あればその値を使う。読む側は常に `GetXxx()` 経由に統一する。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 設定用 entity に付ける。CSV から流し込んだ値を持つ
settings_component<public> := class<final_super>(component):
    @editable
    Speed<public>:float = 1.0

# 設定を使う側。SettingsEntity が空なら自分の Speed を使う
settings_user_component<public> := class<final_super>(component):
    @editable
    SettingsEntity<public>:?entity = false

    @editable
    Speed<public>:float = 1.0

    # 読む側は常にこの入口を呼ぶ（OnSimulate などから）
    GetSpeed<public>()<transacts>:float =
        if (E := SettingsEntity?, S := E.GetComponent[settings_component]):
            S.Speed
        else:
            Speed
```
（型チェック済み・v44.00）
- JSON は標準の `/UnrealEngine.com/JSON` で読む。真偽値は取り出し関数が v43.00 時点では無いので 0/1 の数値にする。int/float は相互に許容する読み関数を作る。範囲外は Minimum に丸める。
- アセット参照は JSON に書けない → キー名から子 entity の対応 component を引く。
- 読み込み中は `<transacts>` で直接ログを出しにくいので、メッセージをレポートに溜めて最後にまとめて Print する。参照があるのに取れないときは黙って既定値に落とさずログを出す。

### 2. 二段構成: prepare（検査のみ）→ execute
1. **prepare**: 読む・確かめるだけで何も書かない。変更内容と UEFN の現在値との差分を画面に出す。`--dry-run` も用意。
2. **execute**: 確認後に書く。

### 3. 厳格検査（1 件でも問題があれば何も書かない）
- 列・型・範囲（範囲は Verse 側の `MinValue`/`MaxValue`、digest の `@editable_number` と同じ値）、整数、ID 重複、未知キー、参照アセットの存在とクラス。
- Verse 名の衝突（`BigBoss` と `Big_Boss` のように正規化で同じになるもの）、対象 entity が 0 個 / 2 個以上、UTF-8 でない CSV は止める。
- エラーは全件集めて「原因と直し方」を出す。
- 確認用の列（例 `Info:` で始まる列）は JSON に入れない。
- 許容値はできるだけ Verse ソース（enum 定義など）から読み取り、Python に定数で二重管理しない。Verse を変えれば検査も追従する。

### 4. 書き込み
- 変わる項目だけ書く。書くたびに読み戻し＋遅延再読み戻し（[McpWriteVerification](McpWriteVerification.md)）。
- 途中失敗は、それまでの書き込みを逆順に元値へ戻し、作りかけの entity / アクタを消す。削除は戻せないので最後に実行し、Ctrl+Z で戻せる範囲を案内する。
- 2 回目の実行で「変更なし」になる冪等性を確認する。
- MCP で書けない値は「エディタ作業リスト」として出し、次回実行で充足を確認する。

### 5. ずれの扱い
- 反映前に「レベルの JSON から CSV を作り直して一致確認」する。現在値の書き出しスクリプトを別に用意する。
- シートに無いレベル側の項目は「削除 / 維持して CSV に反映 / 戻る」をユーザーに選ばせる。エディタで変えた値を上書きしないよう、必要項目だけ書き換えるモードも持つ。

### 6. Excel 互換の文字コード
- 読みは `utf-8-sig` → `cp932` の順に試す。新規書き出しは UTF-8 BOM 付き。追記はその CSV の列順と文字コードを維持する。

```python
def read_csv_text(path):
    for enc in ("utf-8-sig", "cp932"):
        try:
            with open(path, encoding=enc) as f:
                return f.read()
        except UnicodeDecodeError:
            pass
    raise ValueError("UTF-8 / Shift_JIS 以外")
```

### 7. 初期設計から入れる形（prefab を列の正本にする）
後付けではなく最初から CSV で回す場合の形。片側だけ確認（v43.00 エディタ。ランタイムは未検証（v43.00））。
- **1 行 = prefab のインスタンス 1 つ**。インスタンスは entity 名（例 `CSV_<Id>`）で行と対応付ける。
- **列名は prefab の構造から自動生成する**: `<子 entity 名>/<component クラス>.<フィールド>`（ルートは `.`）。型も `ListComponentProperties` で prefab から読むので、Python 側にスキーマを二重に持たない。prefab を変えたら雛形を作り直す。
- **シートに出すのは自作 component だけ**（モジュールの接頭辞で判定）。エンジン・Fortnite の component を含めると、メッシュの描画設定だけで 20 列以上になる。
- **空セル = prefab の既定値のまま**（書かない）。`Info:` 列は反映しない。
- 値は MCP で書ける型（数値・bool・文字列・enum）に限る（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)）。アセット参照・message・配列はキー列から引く方式にする。
- データの単位は子 entity で表す（例: 1 能力 = 1 子 entity）。子 entity の名前は列名になるので、改名は「列名の移行」として扱う。
- 一巡の確認: 雛形 → 検査（重複 Id・型違い・prefab に無い列をまとめて出し、何も書かない）→ 反映と読み戻し → 2 回目は変更 0 → レベルから CSV へ書き戻して一致。
- 最初に決めること: 自作 component の接頭辞、子 entity の命名、CSV に載せる型、行の削除（CSV から消えたインスタンス）の扱い。

## アンチパターン
- 問題のある行だけ飛ばして残りを書く。
- 範囲チェックを Verse と別の値で持つ。
- 書いた後に読み戻さない、ロールバックを用意しない。
- レベルの現在値を見ずに CSV で全上書きする。

## 関連
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [McpWriteVerification](McpWriteVerification.md)
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)
