# スプレッドシート（CSV）→ JSON → レベル反映パイプライン

> 要約: 数値バランスや大量の設定値を@editableに1つずつ入れるのがつらいときに、CSVから検査してレベルに流し込む仕組みの作り方です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## はじめに

大量の設定値を@editableに1つずつ入れるのは、MCPを使っても手間です。しかも、Verseクラスの配列はMCPで書けません（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)）。

とはいえ、流し込みの検査が甘いと、範囲外の値や重複IDがレベルに入ります。途中で失敗すると中途半端な状態が残りますし、CSVとレベルの値はエディタで直接変えられてずれていきます。順番に作り方を見ていきましょう。

### 1. Verse側: 数値設定の受け口を3つ用意し、読み口を1つにする

受け口は、(a) 各component自身の@editable、(b) 設定用entityのsettings componentの@editable、(c) CSVから作ったJSON文字列の@editableです。設定entityへの参照が空なら自分の値を、参照があればその値を使います。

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

`SettingsEntity`が空なら、自分の`Speed`が返ります。読む側はいつもGetSpeedのような`GetXxx()`を呼ぶので、値の出どころを気にしなくて済みます。

JSONは、標準の`/UnrealEngine.com/JSON`で読みます。v43.00の時点では真偽値を取り出す関数が無いので、0/1の数値にしておきます。intとfloatは相互に許容する読み関数を作ってあげて、範囲外はMinimumに丸めます。

アセットの参照はJSONに書けないので、キー名から子entityの対応するcomponentを引きます。読み込み中は`<transacts>`で直接ログを出しにくいため、メッセージをレポートに溜めて最後にまとめてPrintします。参照があるのに取れないときは、黙って既定値に落とさずにログを出しましょう。

### 2. 二段構成: prepare（検査のみ）→ execute

1. **prepare**: 読んで確かめるだけで、何も書きません。変更内容と、UEFNの現在値との差分を画面に出します。`--dry-run`も用意します。
2. **execute**: 確認した後に書きます。

### 3. 厳格検査（1件でも問題があれば何も書かない）

見るのは、列・型・範囲、整数、ID重複、未知キー、参照アセットの存在とクラスです。範囲は、Verse側の`MinValue`/`MaxValue`やdigestの`@editable_number`と同じ値を使います。

`BigBoss`と`Big_Boss`のように正規化で同じになるVerse名の衝突、対象のentityが0個や2個以上の場合も止めます。UTF-8でないCSVも同じです。エラーは全件集めて、「原因と直し方」を出します。

`Info:`で始まるような確認用の列は、JSONに入れません。許容値は、できるだけenum定義などのVerseソースから読み取ります。Pythonの定数と二重管理にしなければ、Verseを変えても検査が追従してくれます。

### 4. 書き込み

書くのは変わる項目だけで、書くたびに読み戻しと、時間をおいた再読み戻しをします（[McpWriteVerification](McpWriteVerification.md)）。

途中で失敗した場合は、それまでの書き込みを逆順に元の値へ戻して、作りかけのentityやアクタを消します。削除は戻せないので最後に実行して、Ctrl+Zで戻せる範囲を案内します。

2回目の実行で「変更なし」になるかも確認しましょう。MCPで書けない値は「エディタ作業リスト」として出して、次の実行で埋まったか確認します。

### 5. ずれの扱い

反映する前に、レベルのJSONからCSVを作り直して、一致するか確認します。現在値を書き出すスクリプトは別に用意します。

シートに無いレベル側の項目があったら、「削除 / 維持してCSVに反映 / 戻る」をユーザーに選んでもらいます。エディタで変えた値を上書きしないように、必要な項目だけ書き換えるモードも持たせます。

### 6. Excel互換の文字コード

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

読むときは`utf-8-sig` → `cp932`の順に試しています。新しく書き出すファイルはUTF-8のBOM付きにして、追記はそのCSVの列順と文字コードを維持します。

### 7. 初期設計から入れる形（prefabを列の正本にする）

こちらは後付けではなく、最初からCSVで回す場合の形です。エディタで確かめた範囲で、ランタイムはまだ確認していません。

- **1行 = prefabのインスタンス1つ**です。インスタンスは`CSV_<Id>`のようなentity名で行と対応付けます。
- **列名はprefabの構造から自動生成します**。形は`<子 entity 名>/<component クラス>.<フィールド>`で、ルートは`.`です。型も`ListComponentProperties`でprefabから読むので、Python側にスキーマを持たなくて済みます。prefabを変えたら雛形を作り直してください。
- **シートに出すのは自作componentだけです**（モジュールの接頭辞で判定）。エンジンやFortniteのcomponentを含めると、メッシュの描画設定だけで20列以上になります。
- **空セルは書かず、prefabの既定値のままです**。`Info:`列は反映しません。
- 値はMCPで書ける型（数値・bool・文字列・enum）だけです（[McpEditableTypeMatrix](McpEditableTypeMatrix.md)）。アセット参照、message、配列は、キー列から引く方式にします。
- データの単位は子entityで表します（例: 1能力 = 1子entity）。子entityの名前は列名になるので、改名は「列名の移行」として扱います。

一巡の確認は、次の順で行います。

1. 雛形を作ります。
2. 検査します。重複Id・型違い・prefabに無い列をまとめて出し、何も書きません。
3. 反映して読み戻します。
4. 2回目は変更0になることを見ます。
5. レベルからCSVへ書き戻して、一致することを見ます。

最初に決めるのは、自作componentの接頭辞、子entityの命名、CSVに載せる型、そしてCSVから消えた行のインスタンスの扱いです。

## やってしまいがちなこと

問題のある行だけ飛ばして残りを書いたり、範囲チェックをVerseと別の値で持ったりしないでください。書いた後に読み戻さず、ロールバックも用意しないのは危険です。レベルの現在値を見ないまま、CSVで全部上書きするのも避けましょう。

## 確認したこと
- 片側だけ確認（v43.00エディタ）: 7節のprefabを正本にする形。ランタイムはv43.00で未検証です。
- 片側だけ確認: ページ全体。

## 関連
- [McpEditableTypeMatrix](McpEditableTypeMatrix.md)
- [McpWriteVerification](McpWriteVerification.md)
- [McpFriendlyEditableDesign](McpFriendlyEditableDesign.md)
