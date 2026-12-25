# case

> 要約: `case`を書いたら「失敗コンテキストでしか書けない」と怒られた。全部の値を扱っていないときに起きる話と、使える型をまとめました。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

light_color := enum:
    Red
    Yellow
    Green

case_demo_device := class(creative_device):
    # closed enum は全部書けば _ が不要
    NameOf(Color:light_color):string =
        case (Color):
            light_color.Red => "stop"
            light_color.Yellow => "wait"
            light_color.Green => "go"

    OnBegin<override>()<suspends>:void =
        Print(NameOf(light_color.Green))
```

NameOfは、信号の色から文字列を返す関数です。`case`は値を上から比べて、最初に一致した行の式を実行します。

light_colorはclosedなenumで、3つの値を全部書いているので`_`が要りません。全部書いた後に`_`を足すと、警告（V2302）が出ます。

## 書き方
```verse
case (X):
    1 => "one"
    2 => "two"
    _ => "other"
```

## 使える型とパターン
使える型は、`int`（負の数や最大値も）、`string`、`char`、`logic`、enumです。enumは`color.Red`のように型名を付けて書きます。classの値には、`_`だけの`case`が書けます。

| 書いたもの | 結果 |
|---|---|
| `float`・タプル・option・定数名のパターン | V3617 |
| enumの値を`Red`と短く書く | V3506 |
| 型の違うパターン | V3618 |
| 1行に複数の値（`1, 2 =>`） | V3620 |

ガード条件は、v44.10時点ではありません。`_`は最後に1つだけ書けます（V3616）。

floatで分けたい場合は、`Round[]`などでintにしてから使いましょう。

## 全部の値を扱っていないとき
全部の値を扱わない`case`は、失敗する可能性がある式になります。そのため、失敗コンテキストの外で書くとV3512です。

気を付けたいのが`enum<open>`と`logic`で、全部の値を書いても`_`が要ります。`logic`で`true`と`false`だけを書くと、V3512になります。

同じ値の行を2つ書いてもエラーにはならず、上に書いた方が選ばれます。

## 失敗コンテキストの中
`<decides>`の関数や`if`の条件の中なら、`_`の無い`case`が書けます。どれにも一致しなければ失敗になります。

`=>`の右側で失敗したときも`case`全体の失敗になって、その中の`set`はロールバックされます。

調べる値は、1回だけ評価されます。結果の型は、`=>`の右側すべてに共通する型になるので、`1`と`"a"`なら`comparable`です。

## 関連
[enum](enum.md) ／ [if](if.md) ／ [failure](failure.md) ／ [decides](decides.md) ／ [float](float.md)
