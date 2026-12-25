# 比較（= <> < <= > >=）

> 要約: 比較したのにいつもelseへ進む、`==`と書いたらエラーになる、といった、比較でつまずきやすい所をまとめたページです。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

compare_demo_device := class(creative_device):
    # 比較の値（左辺）をそのまま使う
    Larger(A:int, B:int)<computes>:int =
        (A > B) or B

    OnBegin<override>()<suspends>:void =
        Value := Larger(3, 8)
        if (0 < Value <= 10):
            Print("in range {Value}")
```

Largerは、2つの数の大きいほうを返す関数です。Verseの比較は失敗する可能性がある式で、成り立てば左辺の値を返します。そのため、`(A > B) or B`と書くだけで、Aが大きければA、そうでなければBになります。

下の`0 < Value <= 10`のように、比較をつなげることもできます。

## 書き方
```verse
if (A = B, A <> C, 0 < X <= 100):
```

失敗コンテキストの外で書くとV3512です。ほかの言語でおなじみの`==`と`!=`は、V3100になります。

`<`、`<=`、`>`、`>=`で比べられるのは、intどうしとfloatどうしだけです。`1 < 1.5`はV3509で、文字列・char・rational・配列・struct（`vector3`など）・enum・logicの大小比較もV3509になります。`operator'<'`を自分で定義することもできません（V3514）。

成功したときの値は左辺で、たとえば`(3 < 5)`の値は3になります。`A < B < C`は両方が成り立つときだけ成功して、値はAになります。

それぞれの式は左から1回ずつ評価されます。左辺の値は右辺を評価する前に決まるので、右辺の中で左辺の変数を`set`しても、比べる値は変わりません。失敗すると両辺の中の`set`は戻ります。

## = で何を比べているのか
配列は要素と順番、structはフィールド、`class<unique>`は同じ実体かどうかで比べます。mapは、入れた順番も含めて比べます。

floatの`=`は、`NaN = NaN`も`-0.0 = 0.0`も成功します（[NaN](NaN.md)、[float](float.md)）。

## 型が違う・似ているときの =
`=`と`<>`は型が違っても書けます。下の表はすべてコンパイルが通ります。

| 左 | 右 | 結果 |
|---|---|---|
| `array{1}` | `array{1.0}` | 失敗 |
| `(1, 2)`（タプル） | `array{1, 2}` | 成功 |
| 空の`[]int` | 空の`[]float` | 成功 |
| `"a"` | `array{'a'}` | 成功 |
| `'a'` | `"a"` / `"a"[0]` | 失敗 / 成功 |
| `option{1}` | `1` | 失敗 |
| 空の`?int` | `false`、空の`?float` | 成功 |
| `false` | `()`、`""`、空の配列、空のmap | 成功 |
| `true` | `1` | 失敗 |
| 別のenumの同じ名前、別のstructの同じ中身 | | 失敗 |
| `map{1 => 2, 3 => 4}` | `map{3 => 4, 1 => 2}` | 失敗 |
| `0.1 + 0.2` | `0.3` | 失敗 |
| `4 / 2`（rational） | `2` | 成功 |

特に`if (Count = 0.0)`のようにintとfloatを比べると、エラーも出ないままelseへ進みます。`comparable`の変数に入れてから比べても同じです。型はそろえておきましょう。

## 標準の型
| 比べられるか | 型 |
|---|---|
| 比べられる | `entity`、`component`、`agent`と`player`、`fort_character`、`team`、`vector3`、`/Verse.org/SpatialMath`の`rotation`と`transform`、`color`、`<unique>`のinterface |
| 比べられない（V3509） | 普通のclassとinterface、普通のclassを持つstruct、`weak_map`、`any`、関数、型、`message`、`tag`、`task`、`event`、`trigger_device`などのデバイス、`/UnrealEngine.com/Temporary/SpatialMath`の`rotation`と`transform` |

## 関連
[comparable](comparable.md) ／ [logic](logic.md) ／ [failure](failure.md) ／ [if](if.md) ／ [比較・数値・文字列の落とし穴](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
