# `<localizes>` メッセージの作り方と制約

> 要約: UIに出す文を作る関数で3512が出たときのページです。引数付きの`<localizes>`関数はno_rollbackなので、`<transacts>`や`<decides>`の関数、`option{}`の中では呼べません。文ごとにmessageを定義して、失敗コンテキストの外で呼びましょう。
> 対象: UEFN v43.00（§6 の観察は v43.12）／ 確かさ: 公式ドキュメント

## よくある場面
UIに表示する文言を組み立てる関数を`<decides><transacts>`にしたり、`option{ view{Text := Msg(X)} }`の中で作ったりすると3512になります。クラスのフィールドの既定値にmessageを置きたい、という場面もありますよね。順番に見ていきましょう。

### 1. 表示する文ごとに`<localizes>`のmessageを定義する
文全体を1つのmessageにして、変わる部分だけを引数（string、int、float）にします。呼ぶ側は文を選んで、messageのまま表示に渡してあげます。

```verse
using { /Verse.org/Simulation }

round_messages<public> := module:
    # 表示する文ごとに 1 つ定義する。文全体が翻訳の対象になる
    RoundStartedText<public><localizes>:message = "ラウンド開始"
    RemainingTimeText<public><localizes>(Seconds:int):message = "残り {Seconds} 秒"
    WinnerText<public><localizes>(Name:string):message = "{Name} の勝ち"

# 呼ぶ側: 文を選んで message のまま表示に渡す
round_announcer<public> := class:
    var CurrentText<private>:?message = false

    # ラウンドを進める処理が呼ぶ
    AnnounceStart<public>():void =
        Show(round_messages.RoundStartedText)

    AnnounceRemaining<public>(Seconds:int):void =
        Show(round_messages.RemainingTimeText(Seconds))

    AnnounceWinner<public>(Name:string):void =
        Show(round_messages.WinnerText(Name))

    # 実際の UI（テキストのウィジェットなど）へ渡す所。ここでは保持するだけ
    Show(Text:message):void =
        set CurrentText = option{Text}
```
（型チェック済み・v44.00）

stringをそのままmessageに変える汎用の関数は作らないでください。文が翻訳の対象にならず、文字列でUIを組むことになってしまいます。

```verse
# NG: 文が翻訳の対象にならず、文字列で UI を組むことになる
TextMessage<public><localizes>(Text:string):message = "{Text}"
Show(TextMessage("残り {Seconds} 秒"))
```

### 2. 表示データを返す関数は`<decides>`にせず`?T`を返す
文言はoptionの外で先に作ってから詰めます。呼び出しも`if`の条件の外に出して、`View := MakeView(Item)`の後で`if (V := View?)`のように判定してあげます。

`for`の条件節も失敗コンテキストです。引数付きの`<localizes>`を含む関数はそこで呼ばずに、本体で呼んで配列を作り、2つめの`for`の条件節で取り出します。

```verse
using { /Verse.org/Simulation }

item_info<public> := struct:
    Name<public>:string = ""
    Price<public>:?int = false

item_view<public> := struct:
    Label<public>:message
    Price<public>:int

shop_view_builder<public> := class:
    ItemLabel<localizes>(Name:string):message = "商品: {Name}"

    # 値段が無い商品は false を返す。<decides> にしない
    MakeView<public>(Item:item_info):?item_view =
        Label := ItemLabel(Item.Name)          # 失敗コンテキストの外で生成
        if (Price := Item.Price?):
            option{item_view{Label := Label, Price := Price}}
        else:
            false

    # 呼ぶ側（画面を作る処理など）が呼ぶ。値段のある商品の表示データだけを返す
    MakeViews<public>(Items:[]item_info):[]item_view =
        MaybeViews := for (Item : Items):
            MakeView(Item)                     # for の本体で呼ぶ（条件節は失敗コンテキスト）
        for (MaybeView : MaybeViews, View := MaybeView?):
            View                               # 条件節がフィルター: 値段の無い商品は飛ばす
```
（型チェック済み・v44.00）

`for`は式で、本体の値を集めた配列を返します。`MakeViews`はその配列をそのまま戻り値にしています。

### 3. フィールドの既定値は引数なしの`<localizes>`定数
クラスのフィールドの既定値として使うmessageは、引数なしの`<localizes>`定数で定義します。

### 4. 文字列の中の`{` `}`は補間になる
JSONのような波かっこを含む文字列は、`\{` `\}`とエスケープしてください。

### 5. 公式ドキュメントによる制約
`: message`の型注釈は必須で、`X<localizes> := "..."`はエラーです。右辺は文字列リテラルだけなので、`"A" + "B"`は書けません。関数の中でも定義できません。クラスのメンバーにして、overrideやabstractにすることはできます。

引数に使える型はstring、int、floatだけです。`?string`やクラス型は使えません。`{}`の中に式も書けません。

気を付けたいのは、引数でない名前を`{Name}`に書いた場合です。置き換わらずにそのまま文字として出て、エラーにもなりません。引数名の綴りは確認しておきましょう。

intの引数は桁区切りのカンマ付きで表示されます（1000は"1,000"）。1の`RemainingTimeText`も同じです。IDや年のように区切りが要らない数値は、stringにしてから渡してください。

文章の断片をつなぎ合わせるのではなく、1つの完全な文として定義してください。messageは文字列リテラルで初期化して、型の`message`をはっきり書きます。未知のエスケープ文字は使えません。

messageのまま連結したい場合は、標準の`Join(Messages:[]message, Separator:message)<transacts>:message`を使います。messageの中身（キー、既定文、置換）は`<epic_internal>`で読めません。v43.00の時点では、`<localizes>`以外でmessageを組み立てる方法もありません。

### 6. 島内取引がある島は、訳が全言語そろっていないとアップロードが止まる
V-Bucksのオファーがある島では、messageの訳が全言語で空でないことが必要です。空があると「島内取引は全ての使用可能な言語に翻訳する必要があります」と出て止まります。

アップロードに載るPOは、プロジェクトの`Content/Localization`ではなく、PCごとの作業用ローカライズフォルダ（ユーザーのローカルアプリデータ下の一時フォルダ）のPOです。Content側のPOは、作業用より新しいときだけ取り込まれます。Contentの空の`msgstr`は、作業用の訳を消しません。

古い作業用POが機械翻訳で埋まっていたおかげで、アップロードが通っていた例があります。英語の原文を変えると、書き出しでその項目の訳が全言語で空になるので注意してください。

翻訳データ（PO）はアセットと同じチェックインに入れましょう。片方だけだと使われません。また、装備品の`description_component`のmessageは、v43.12でもPythonから読み書きできないので、エディタで手作業になります。

島の翻訳モードが「訳が空の文だけ機械翻訳」なら、ContentのPOに訳があれば上書きされないと考えられます（UEFNではまだ確認していません）。

## やりがちな失敗
表示の文言を組み立てる関数に`<transacts>`を付けてしまうと、3512になります。`XxxMessage(Text:string)`のような汎用の関数で文字列を組み立てて表示するのも、文が翻訳の対象にならないのでオススメしません。

## 確認したこと
- 公式ドキュメント: 1〜5の書き方と制約。
- digestの宣言（v43.00）: `Join`があること、`message`の中身は読めないこと。
- 片側だけ確認: 6の翻訳でアップロードが止まる件（アップロードされる翻訳ファイルの写しのハッシュ照合で確認）。
- 未検証: 翻訳モードによって機械翻訳の上書きを避けられるか（6）。

## 関連
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [CompileErrorCodes](CompileErrorCodes.md)
