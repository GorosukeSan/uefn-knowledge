# UI の文言とローカライズ（message と `<localizes>`）

> 要約: UI に出す文言（message）を作るとき、エディタのツールチップを書くとき、ローカライズ版の画像を差し替えるとき、po と Export Localization を運用するときの規則。`text_block.SetText` は string を受け取らない、引数付き `<localizes>` は `<decides>` / `<transacts>` / `option{}` の中で作れない、など。
> 対象: UEFN v43.10 ／ 確かさ: 片側だけ確認（項目ごとに印を付けた）

## 問題 / 背景
- `text_block.SetText` や WBP の message フィールドは `string` を受け取らない。
- 引数付きの `<localizes>` 関数は失敗しうる文脈で呼べない。
- ローカライズ版がある画像アセットを削除すると、ローカライズ版も消える。

## 解決策

### 1. string → message は引数付き `<localizes>` 関数 1 つで変換
```verse
# 断片
TextMessage<localizes>(Text:string):message = "{Text}"
Label.SetText(TextMessage("Score: {Score}"))
```
- クラスのフィールド既定値として使う message は、引数なしの `<localizes>` 定数にする。
- プレイヤー名は agent を localized message に埋め込み、string に変換しない。
- 動的に組み立てた文字列を `TextMessage` に渡しても、その中身は翻訳されない（未検証: 節 5 の「`string` で組み立てた文字は po に入らない」からの読み取りで、`TextMessage` 経由の挙動は確かめていない）。翻訳したい文は、固定の文を持つ `<localizes>` 定数にする。

#### text_block に出す場合

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

TextMessage<localizes>(Text:string):message = "{Text}"

# スコアを text_block に出す component
score_label_component<public> := class<final_super>(component):
    var Label<public>:text_block = text_block{}

    # 呼ぶ側: スコアが変わったときのイベントのハンドラ（OnBeginSimulation で購読する）など
    ShowScore<public>(Score:int):void =
        Label.SetText(TextMessage("Score: {Score}"))
```

### 2. 引数付き `<localizes>` は `<decides>` / `<transacts>` / `option{}` の中で作れない
- 引数を差し込む message 関数は no_rollback 扱い。`<decides><transacts>` 関数内や `option{}` の中では生成できない。
- 表示内容を返す関数は `<decides>` をやめて `?T` を返す形にし、文言は失敗しうる文脈の**外で先に作る**。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

shop_item<public> := class:
    Price<public>:int = 0
    IsForSale<public>:logic = false

PriceMessage<localizes>(Price:int):message = "{Price} coins"

# 文言は失敗しうる文脈（if の条件）の外で先に作る
GetPriceLabel<public>(Item:shop_item):?message =
    Msg := PriceMessage(Item.Price)
    if (Item.IsForSale?):
        option{Msg}
    else:
        false

# 呼び出し側: 値段ラベルを更新する。売り物でなければ空にする
price_view<public> := class:
    var Label<public>:?message = false

    Refresh<public>(Item:shop_item):void =
        set Label = GetPriceLabel(Item)
```

#### 失敗したら既定値の message にする場合
- 失敗してよいなら `?message` を返し、表示側で空にする（上の例）。既定の文を出したいなら、失敗した側（`else`）で固定の `<localizes>` 定数を返す。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

UnknownItemName<localizes>:message = "Unknown item"
ItemName<localizes>(Name:string):message = "{Name}"

# 失敗したら既定値の message にする
item_name_view<public> := class:
    Names<public>:[int]string = map{}

    GetItemLabel<public>(Id:int):message =
        if (Name := Names[Id]):
            ItemName(Name)
        else:
            UnknownItemName
```

```verse
# NG: option{} の中で引数付き message を作っている（失敗しうる文脈の中では作れない）
GetLabelBad(Price:int):?message =
    option{PriceMessage(Price)}
```

### 3. @editable のツールチップとカテゴリは localizes 定数で揃える
- システムごとにツールチップ定義ファイルを置き、`<localizes>:message` でツールチップ文とカテゴリ名を定義する。
- `Categories := array{大分類, 小分類}` の 2 段にする。
- ツールチップには単位（メートル・センチ・秒）、0 にしたときの意味、既定値、関係する他の設定、「既定のままだと何も起きない」等の落とし穴を書く。
- 数値は `@editable_number` で `MinValue` / `MaxValue` を必ず付ける。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

CountdownCategory<localizes>:message = "Countdown"
SecondsToolTip<localizes>:message = "Seconds to count after entering. 0 = start immediately."

my_countdown_component<public> := class<final_super>(component):
    @editable_number(int):
        ToolTip := SecondsToolTip
        Categories := array{CountdownCategory}
        MinValue := option{0}
        MaxValue := option{600}
    Seconds<public>:int = 5
```
- v43.00 のシーングラフ機能サンプルが、ツールチップとカテゴリの付け方の手本として更新された（参考にする）。

### 4. ローカライズ版がある画像は「削除 → 改名」で差し替えない
- UE は元アセットを削除すると `L10N/<言語>/` の同じパスのローカライズ版も削除する。
- 差し替えは同じアセットへの再インポート（同名上書き）で行い、後で `L10N/<言語>/` 側が残っているか確認する。
- 削除するとウィジェットのブラシ参照も null になり dirty になる。リダイレクタの保存失敗にも注意。
- 新しい名前で取り込むと、WBP と entity の Verse 参照（texture 欄は MCP から書けない）を付け替える必要が出る。置き場・名前を変えず、`L10N/<言語>/...` の同じ位置に同名で置く。LOD グループは UI にしておく（[MobileRenderingChecklist](MobileRenderingChecklist.md) の 1）。

### 5. po に入るもの・Export Localization の運用（片側だけ確認（v43.10、エディタのみ））
- **Verse の `string` で組み立てて出す文字は po に入らず、どの言語でも英語のまま**。アイテム名・モード名・ボットの名前なども、翻訳させるなら `message`（`<localizes>`）にする。英語の原文を変えなければ、直した訳は引き継がれる。
- 新しい文字を po に入れるのは **Build > Export Localization**（セッション・Push は要らない）。v43.10 時点では MCP にも Python API にも無いので、人がメニューで押す。公開・アップロードのときにも Export と自動翻訳が走る（未検証: 根拠の記録が無い）。
- Export の後も、手で直した訳はすべて残り、新しい msgid だけが足された。自動翻訳は「未翻訳」だけが対象。英語の原文を変えるとその訳は未翻訳に戻る。手で入れた訳は「人の訳」として審査に回るので、公開前に結果を確かめる。
- 自動翻訳の誤りの例: 「Open（空き枠）」を動詞で訳す、`{Money}` のような差し込みを壊す。訳を確かめるときは差し込みの数と名前が原文と同じかを機械的に照合する。
- WBP のテキストの既定値は英語にしておく。日本語のままだと、Export のたびに翻訳元が日本語になる。
- 表示名を変えるときは、中の名前（enum の値など）は変えず、`<localizes>` の英語の文と各言語の po・用語集だけを差し替える。セーブデータやレベルの参照に影響しない。長くなる言語は意訳で短くする。

## アンチパターン
- `if (X := option{LocalizedMsg(Arg)})` のように option の中で引数付き message を作る。
- 空文字の message で表示を消す（[UMGVerseFieldBinding](UMGVerseFieldBinding.md) の 3）。
- 英語版を作り直すために元画像を削除して改名し、日本語版を失う。

## 関連
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [MobileRenderingChecklist](MobileRenderingChecklist.md)
- [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
