# option（`?t`）

> 要約: 「値が見つからないかもしれない」を表したい、`?int`に5を入れたらエラーになった、というときの`option`の使い方を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

FindIndex(A:[]int, X:int)<computes>:?int =
    for (I -> V : A, V = X):
        return option{I}
    false

Run()<transacts>:int =
    FindIndex(array{5, 6}, 6)? or -1
```

`?t`は、「tの値が1つある」か「無い（`false`）」かのどちらかを持つ型です。FindIndexは、値が見つかればその位置を`option{I}`で返し、見つからなければ`false`を返します。

呼ぶ側は`X?`の形で取り出します。無ければ失敗するので、上のRunでは`or -1`で代わりの値を付けています。「見つからない」場合の扱いを、呼ぶ側で決められるというわけです。

## 書き方
| したいこと | 書き方 |
|---|---|
| 型（入れ子も可） | `?int`、`??int` |
| 値あり / 値なし | `option{5}` / `false` |
| 取り出す（失敗する可能性があります） | `if (V := X?)` |
| 既定値つきで取り出す | `X? or 7` |

## optionの中は失敗コンテキストです

`option{式}`の中で式が失敗すると、結果は`false`になります。範囲外の`option{A[5]}`は`false`で、中で行った`set`も戻ります。

`<decides>`の関数は、`option{F[1]}`で値に変えられます。ただし、包む側の関数に指定子が無いとV3512になるので、`<computes><decides>`などを付けましょう。

## falseを変数に入れるときの注意

`Z := option{false}`は、型を書かないと`?logic`になります。`F := false`のように一度名前に束縛するとlogic型になって、`?string`には入りません。`false`は直接書くか、型を注釈してください。

`if … then option{1} else false`を型の注釈なしで受けると`comparable`になり、`?`が使えません。`X:?int = ...`と型を書いてあげましょう。

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| `X:?int = 5` | V3509（`option{5}`と書きます） |
| `option{}`（中身なし） | V3622（値が無いときは`false`） |
| optionでない値に`?` | V3509（`?`はlogicとoption） |
| 失敗コンテキストの外の`Y := X?` | V3512 |
| `set X? = 2`（中身だけの代入） | V3512 + V3509（`set X = option{2}`と丸ごと入れます） |
| `"{X}"` | V3509 |

## 比較と入れ子

中身がcomparableであれば、`=`で比べたり、mapのキーにしたりできます。

`??int`の場合、`option{false}`は外側の`?`が成功して内側が失敗します。`false`は外側から失敗します。

## 確認したこと
- 確認済み（v44.10）: `?`の束縛、`set`で空にすること、入れ子のoptionが、UEFNのセッションでも同じだったこと。
- 確認済み（v44.00）: `var Op:?int = false`への`set`を含む条件が失敗すると、`Op`は空のままであること。

## 関連
- [logic](logic.md) / [failure](failure.md) / [array](array.md) / [map](map.md)
