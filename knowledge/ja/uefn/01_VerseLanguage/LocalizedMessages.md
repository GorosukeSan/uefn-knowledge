# `<localizes>` メッセージの作り方と制約

> 要約: 引数付き `<localizes>` 関数は no_rollback なので、`<transacts>`/`<decides>` 関数や `option{}` の中で呼べない（3512）。表示する文は文ごとに `<localizes>` の message として定義し（string をそのまま message に変える汎用関数は作らない）、呼ぶ場所を失敗コンテキストの外に置く。
> 対象: UEFN v43.00（§6 の観察は v43.12）／ 確かさ: 公式ドキュメント

## 問題 / 背景
- UI に表示する文言を組み立てる関数を `<decides><transacts>` にしたり、`option{ view{Text := Msg(X)} }` の中で生成したりすると 3512。
- クラスのフィールド既定値に message を置きたい場面もある。

## 解決策
### 1. 表示する文ごとに `<localizes>` の message を定義する
文全体を 1 つの message にし、変わる部分だけを引数（string・int・float）にする。呼ぶ側は文を選んで、message のまま表示に渡す。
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

string をそのまま message に変える汎用の関数は作らない。
```verse
# NG: 文が翻訳の対象にならず、文字列で UI を組むことになる
TextMessage<public><localizes>(Text:string):message = "{Text}"
Show(TextMessage("残り {Seconds} 秒"))
```

### 2. 表示データを返す関数は `<decides>` にせず `?T` を返す
文言は option の外で先に作ってから詰める。
呼び出しも `if` 条件の外に出す（`View := MakeView(Item)` → `if (V := View?)`）。`for` の条件節も失敗コンテキストなので、引数付き `<localizes>` を含む関数はそこで呼ばない。本体で呼んで配列を作り、2 つめの `for` の条件節で取り出す。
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
- `for` は式で、本体の値を集めた配列を返す。`MakeViews` はその配列をそのまま戻り値にしている。

### 3. フィールド既定値は引数なし `<localizes>` 定数
クラスのフィールド既定値として使う message は引数なしの `<localizes>` 定数で定義する。

### 4. 文字列中の `{` `}` は補間になる
JSON などリテラルの波括弧を含む文字列は `\{` `\}` とエスケープする。

### 5. 公式ドキュメントによる制約
- （公式ドキュメント）`: message` の型注釈が必須（`X<localizes> := "..."` はエラー）。右辺は文字列リテラルだけ（`"A" + "B"` は不可）。関数の中では定義できない。クラスのメンバーにして override / abstract にもできる。
- （公式ドキュメント）パラメータに使える型は string・int・float だけ（`?string` やクラス型は不可）。`{}` の中に式は書けない。
- （公式ドキュメント）**パラメータでない名前を `{Name}` に書くと置換されず、そのまま文字として出る**（エラーにならない）。パラメータ名の綴りを確認する。
- （公式ドキュメント）int のパラメータは桁区切りのカンマ付きで整形される（1000 → "1,000"）。1 の `RemainingTimeText` も同じ。ID や年のように区切りが要らない数値は string にしてから渡す。
- （公式ドキュメント）文章の断片をつなぎ合わせず、1つの完全な文として定義する。
- `<localizes>` の message は文字列リテラルで初期化し、型 `message` を明記する。未知のエスケープ文字は使えない。
- message のまま連結するなら標準の `Join(Messages:[]message, Separator:message)<transacts>:message`。`message` の中身（キー・既定文・置換）は `<epic_internal>` で読めず、v43.00 時点では `<localizes>` 以外で組み立てる方法は無い（digest の宣言）。

### 6. 島内取引（V-Bucks のオファー）がある島は、message の訳が全言語で空でないとアップロードが止まる（片側だけ確認: アップロードされる翻訳ファイルの写しのハッシュ照合で確認）
- 「島内取引は全ての使用可能な言語に翻訳する必要があります」で止まる。アップロードに載る PO は、プロジェクトの `Content/Localization` ではなく、PC ごとの作業用ローカライズフォルダ（ユーザーのローカルアプリデータ下の一時フォルダ）の PO。Content 側の PO は、作業用より新しいときだけ取り込まれる。Content の空の `msgstr` は作業用の訳を消さない。
- 古い作業用 PO が機械翻訳で埋めていたので通っていた例がある。英語の原文を変えると、書き出しでその項目の訳が全言語で空になる。
- 翻訳データ（PO）はアセットと同じチェックインに入れる（片方だけだと使われない）。装備品の `description_component` の message は v43.12 でも Python から読めず書けず、エディタでの手作業になる。
- 未検証: 島の翻訳モードが「訳が空の文だけ機械翻訳」なら、Content の PO に訳があれば機械翻訳で上書きされないと考えられる。

## アンチパターン
- 表示文言を組み立てる関数に `<transacts>` を付ける。
- string をそのまま message に変える汎用関数（`XxxMessage(Text:string)`）を作り、文字列を組み立てて表示する（文が翻訳の対象にならない。文ごとに `<localizes>` を定義する）。

## 関連
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [CompileErrorCodes](CompileErrorCodes.md)
