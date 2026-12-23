# UI の文言とローカライズ（message と `<localizes>`）

> 要約: stringをそのままUIに出せない、messageを作る所でエラーになる、翻訳がpoに入らない、といったUIの文言とローカライズの困りごとをまとめます。
> 対象: UEFN v43.10 ／ 確かさ: 片側だけ確認（項目ごとの内訳は「確認したこと」）

## 最初につまずく所

`text_block.SetText`やWBPのmessageフィールドは、`string`を受け取りません。引数付きの`<localizes>`関数でmessageを作るのですが、この関数は失敗する可能性がある文脈では呼べません。また、ローカライズ版がある画像アセットを削除すると、ローカライズ版も一緒に消えます。

### 1. string → messageは引数付き`<localizes>`関数1つで変換

```verse
# 断片
TextMessage<localizes>(Text:string):message = "{Text}"
Label.SetText(TextMessage("Score: {Score}"))
```

`string`を渡したい場合は、このように引数付きの`<localizes>`関数を1つ用意します。クラスのフィールドの既定値にするmessageは、引数なしの`<localizes>`定数にします。プレイヤー名はstringに変換せず、agentをlocalized messageに埋め込んでください。

ただし、動的に組み立てた文字列を`TextMessage`に渡しても、中身は翻訳されないはずですが、まだ確かめていません。翻訳したい文は、固定の文を持つ`<localizes>`定数にしましょう。

#### text_blockに出す場合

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

スコアが変わったときのイベントのハンドラなどからShowScoreを呼ぶと、text_blockの表示が更新されます。ハンドラは`OnBeginSimulation`で購読します。

### 2. 引数付き`<localizes>`は`<decides>` / `<transacts>` / `option{}`の中で作れない

引数を差し込むmessage関数はno_rollback扱いなので、`<decides><transacts>`関数の中や`option{}`の中では作れません。次のように書くとエラーになります。

```verse
# NG: option{} の中で引数付き message を作っている（失敗しうる文脈の中では作れない）
GetLabelBad(Price:int):?message =
    option{PriceMessage(Price)}
```

表示内容を返す関数は、`<decides>`をやめて`?T`を返す形にして、文言は失敗する可能性がある文脈の外で先に作ります。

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

GetPriceLabelは、ifの条件に入る前にMsgを作って、`?message`で返しています。売り物でなければ`false`になるので、表示側のラベルは空になります。

#### 失敗したら既定値のmessageにする場合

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

空にするのではなく既定の文を出したいときは、失敗した側の`else`で、固定の`<localizes>`定数を返します。

### 3. @editableのツールチップとカテゴリはlocalizes定数で揃える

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

システムごとにツールチップ定義ファイルを置いて、ツールチップの文とカテゴリ名を`<localizes>:message`で定義します。`Categories := array{大分類, 小分類}`の2段にするのがオススメです。

ツールチップには、単位（メートル・センチ・秒）、0にしたときの意味、既定値、関係する他の設定を書きます。「既定のままだと何も起きない」のような落とし穴も書いておくと、置いた人が迷いません。数値には、`@editable_number`で`MinValue` / `MaxValue`を必ず付けてください。

付け方の手本には、v43.00で更新されたシーングラフ機能サンプルが参考になります。

### 4. ローカライズ版がある画像は「削除 → 改名」で差し替えない

UEは元のアセットを削除すると、`L10N/<言語>/`の同じパスにあるローカライズ版も削除します。英語版を作り直そうとして元画像を削除・改名すると、日本語版を失うことになります。

差し替えるときは、同じアセットへの再インポート（同名の上書き）にして、後で`L10N/<言語>/`側が残っているか確認してください。削除するとウィジェットのブラシ参照もnullになってdirtyになります。リダイレクタの保存失敗にも注意してください。

新しい名前で取り込むと、WBPと、entityのVerse参照（texture欄はMCPから書けません）を付け替えることになります。置き場と名前は変えず、`L10N/<言語>/...`の同じ位置に同じ名前で置きましょう。LODグループはUIにしておきます（[MobileRenderingChecklist](MobileRenderingChecklist.md)の1）。

### 5. poに入るもの・Export Localizationの運用

Verseの`string`で組み立てて出す文字はpoに入らず、どの言語でも英語のままです。アイテム名・モード名・ボットの名前なども、翻訳させるなら`message`（`<localizes>`）にします。英語の原文を変えなければ、直した訳は引き継がれます。

新しい文字をpoに入れるのは、**Build > Export Localization**です。セッションやPushは要りません。v44.00まではMCPにもPython APIにも無いので、人がメニューで押します（v44.10からは下のMCPの手順が使えます）。公開やアップロードのときにもExportと自動翻訳が走るとされていますが、根拠の記録はありません。

Exportをやり直しても、手で直した訳はすべて残り、新しいmsgidだけが足されました。自動翻訳の対象は「未翻訳」だけです。英語の原文を変えると、その訳は未翻訳に戻ります。手で入れた訳は「人の訳」として審査に回るので、公開前に結果を確かめてください。

自動翻訳は、「Open（空き枠）」を動詞で訳したり、`{Money}`のような差し込みを壊したりすることがあります。差し込みの数と名前が原文と同じかを、機械的に照合しましょう。

WBPのテキストの既定値は、英語にしておきます。日本語のままだと、Exportのたびに翻訳元が日本語になります。

表示名を変えたいときは、enumの値などの中の名前は変えず、`<localizes>`の英語の文と各言語のpo・用語集だけを差し替えます。これならセーブデータやレベルの参照に影響しません。長くなる言語は、意訳で短くします。

#### MCPから書き出す（確認済み（v44.10エディタ / MCP））

`ValkyrieLocalizationToolset.ExportLocalization {project:{refPath:<ValkyrieProject>}}`を呼ぶと、`Content/Localization/<Project>/<culture>/<Project>.po`が出ます。Verseの`message`は、msgctxt / msgidとして入ります。条件は3つあります。

1. ローカライズ設定が未初期化だと「not initialized. Set them with SetLocalizationSettings first」で失敗するので、先に`SetLocalizationSettings {nativeCulture, culturesToGenerate, poFormat}`を呼びます
2. Verseにコンパイルエラーが1つでもあると「Localization export failed … Check the log」で失敗するので、先にビルドを通します（ログには`LogGatherTextFromVerseCommandlet: Failed to build Verse scripts`が出ます）
3. 未保存のアセットの変更は入らないので、先に保存します

`project`のrefPathは、`ValkyrieProject.GetInfo`の戻りで`bIsOpen`になっているものを探します。失敗の理由は、`Engine.LogSubsystem.GetLogEntries`（`pattern`で絞ります）で読めます。

書き出した後の自動翻訳の照合と、表示名の変え方は、上で書いたとおりです。

## やってしまいがちなこと

- `if (X := option{LocalizedMsg(Arg)})`のように、optionの中で引数付きmessageは作れません
- 空文字のmessageで表示を消すのは避けてください（[UMGVerseFieldBinding](UMGVerseFieldBinding.md)の3）
- 英語版を作り直すために元画像を削除して改名すると、日本語版を失います

## 確認したこと
- 片側だけ確認（v43.10、エディタのみ）: 節5のpoに入るものと、Export Localizationの運用。
- 確認済み（v44.10エディタ / MCP）: MCPからの書き出し。
- 未検証: `TextMessage`に渡した動的な文字列が翻訳されないことは、「`string`で組み立てた文字はpoに入らない」からの読み取りで、挙動は確かめていません。
- 未検証: 公開やアップロードのときにExportと自動翻訳が走ることは、根拠の記録がありません。

## 関連
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [MobileRenderingChecklist](MobileRenderingChecklist.md)
- [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
