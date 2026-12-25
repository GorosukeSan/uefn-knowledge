# comparable

> 要約: mapのキーにしたい型や、`=`で比べたい型がエラーになる。どんな型なら比べられるのかをまとめました。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

comparable_demo_device := class(creative_device):
    # t は = で比べられる型なら何でもよい
    CountOf(Values:[]t, Target:t where t:subtype(comparable))<transacts>:int =
        Found := for (X : Values, X = Target):
            X
        Found.Length

    OnBegin<override>()<suspends>:void =
        Print("ones={CountOf(array{1, 2, 1}, 1)}")
```

CountOfは、配列の中にTargetと同じ値がいくつあるかを数える関数です。`=`と`<>`で比べられる型の総称が`comparable`で、ここでは`t:subtype(comparable)`として受けています。

こう書くと、intの配列にもstringの配列にも、同じ関数を使えます。`comparable`は、mapのキーや、こういった検索の引数に必要になります。

## 書き方
```verse
F(A:comparable, B:comparable)<computes><decides>:void = A = B
G(A:t, B:t where t:subtype(comparable))<computes><decides>:void = A = B
```

引数を`comparable`型にすると、左右の型が違っても通ります（`F[1, "a"]`）。`G`のように型引数`t`で受けても同じで、`G[1, "a"]`は`t`が`comparable`になって通ります。どちらも実行時には失敗するので、型の違いをコンパイルエラーにしたい場合は、引数を`int`のような決まった型にしましょう。

## 比べられる型
mapのキーには、比べられる型の中でも使えないものがあります。

| 型 | `=`で比べる | mapのキー |
|---|---|---|
| int・float・rational・logic・char・char32・string・enum | できます | できます |
| `comparable` | できます | できます |
| [unique](unique.md)を付けたclassと、その派生 | できます | できます |
| `<unique>`のinterfaceと、それを実装したclass | できます | できます |
| `agent`・`player`・`entity`・`component`・`team` | できます | できます |
| option・タプル・struct | 中身が全部比べられるなら | 中身が全部キーにできるなら |
| 配列（string以外）・map | 中身が全部比べられるなら | V3502 |
| 普通のclassとinterface、`any`、`weak_map` | V3509 | V3509 |
| 関数・型・`message`・`event`・デバイス | V3509 | V3509 |

structは、普通のclassのフィールドが1つでもあるとV3509になります。`<unique>`のclassのフィールドなら大丈夫です。

`class(comparable)`のように継承することはできません（V3590）。また、`comparable`を引数にした関数は、int・string・`<unique>`のclassなど、比べられる型を引数にした関数とはオーバーロードできません（V3532）。普通のclassとなら両方書けます（[オーバーロードの規則](../uefn/01_VerseLanguage/OverloadRules.md)）。

## 元の型に戻せない
`comparable`の変数に入れた値は、`=`で比べることと、キーにすることしかできません。`int[C]`や、uniqueなclassへの`my_class[C]`、文字列への`"{C}"`はどれもV3509です。`array{1, "a"}`のように型を混ぜた配列も、要素が`comparable`になります。

元の型のまま使いたい場合は、`t:subtype(comparable)`の型引数で受けましょう。

## コンパイルは通るのに失敗する
`1/2 = 0.5`、`option{1} = 1`、`true = 1`は、コンパイルは通りますが必ず失敗します。intとfloatの比較も同じです。

optionの中身と比べたい場合は、直接比べずに`Opt? = 42`と書いてあげましょう。

## 関連
[comparison](comparison.md) ／ [map](map.md) ／ [where](where.md) ／ [any](any.md) ／ [unique](unique.md) ／ [オーバーロードの規則](../uefn/01_VerseLanguage/OverloadRules.md)
