# comparable

> 要約: mapのキーにしたい型や、`=`で比べたい型がエラーになる。どんな型なら比べられるのかをまとめました。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

comparable_demo_device := class(creative_device):
    # 両方の引数が同じ comparable な型
    CountOf(Values:[]t, Target:t where t:subtype(comparable))<transacts>:int =
        Found := for (X : Values, X = Target):
            X
        Found.Length

    OnBegin<override>()<suspends>:void =
        Print("ones={CountOf(array{1, 2, 1}, 1)}")
```

CountOfは、配列の中にTargetと同じ値がいくつあるかを数える関数です。`=`と`<>`で比べられる型の総称が`comparable`で、ここでは`t:subtype(comparable)`として受けています。

こう書くと、intの配列にはint、stringの配列にはstringのように、型がそろいます。mapのキーや、こういった検索の引数に必要になります。

## 書き方
```verse
# 断片
F(A:comparable, B:comparable)<computes><decides>:void = A = B
G(A:t, B:t where t:subtype(comparable))<computes><decides>:void = A = B
```

引数を`comparable`型にすると、左右の型が違っても通ります（`F[1, "a"]`）。ただ、実行時には失敗するので、型をそろえたい場合は型引数にしましょう。

## 比べられる型
| 型 | 比べられるか |
|---|---|
| int・float・logic・char・string・enum | 比べられます |
| タプル・配列・map・option | 中身がcomparableなら比べられます |
| struct | 全フィールドがcomparableなら比べられます。classのフィールドがあるとV3509です |
| class | [unique](unique.md)を付けたときだけ比べられます |
| `<unique>`のinterfaceの値 | 比べられます |
| 関数・`message`・`event` | 比べられません（V3509） |

`class(comparable)`のように継承することはできません（V3590）。また、comparableとuniqueなclassをそれぞれ引数にしたオーバーロードは、曖昧になります（[オーバーロードの規則](../uefn/01_VerseLanguage/OverloadRules.md)）。

## コンパイルは通るのに失敗する
`1/2 = 0.5`、`option{1} = 1`、`true = 1`は、コンパイルは通りますが必ず失敗します。

intとfloatを比べると、いつも失敗側に進みます。optionの中身と比べたい場合は、直接比べずに`Opt? = 42`と書いてあげましょう。

## 確認したこと
- 確認済み（v44.10）: `1/2 = 0.5`、`option{1} = 1`、`true = 1`がコンパイルを通って、必ず失敗すること。

## 関連
[comparison](comparison.md) ／ [map](map.md) ／ [where](where.md) ／ [any](any.md) ／ [unique](unique.md) ／ [OverloadRules](../uefn/01_VerseLanguage/OverloadRules.md)
