# logic（logic 型、`and` / `or` / `not`、`X?`）

> 要約: `if (L)`と書いたらエラーになる、`not`の中で呼んだ関数の変更が消える、といった`logic`まわりの戸惑いを解消します。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

## 値と条件の書き方

`logic`は`true` / `false`の2値の型で、`L:logic = true`や`var Done:logic = false`のように書きます。条件にするときは`if (L?)`、`if (not L?)`と`?`を付けます。

逆に、成功か失敗かを値にしたいときは、`logic{X > 0}`や`logic{F[X]}`のように包みます。

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 2 つの条件の排他的論理和
Xor(A:logic, B:logic)<computes>:logic =
    logic{(A? and not B?) or (B? and not A?)}

Describe(L:logic)<computes>:string =
    if (L?) then "true" else "false"

Run()<transacts>:void =
    Print(Describe(Xor(true, false)))
```

2つの条件のどちらか片方だけが成り立つかを調べるXorです。`A?`と`B?`を`and`と`or`でつないで、結果を`logic{...}`で値にしています。

logicの値どうしを計算するときは、このように`logic{A? and B?}`の形で包みます。

## and・or・notは失敗する式をつなぎます

`and` / `or` / `not`は、logicの値ではなく「失敗する可能性がある式」をつなぐ演算子です。結果は成功か失敗で、それ自体がまた失敗する可能性がある式になります。`X or 値`のように右が失敗しない場合は、全体も失敗しません。

`X and Y`の値は右の値、`X or Y`の値は成功したほうの値です。型が違う場合は、共通の型になります。

結びつきの強さは、比較 > `not` > `and` > `or`の順です。`not 1 > 2`は`not (1 > 2)`になります（[The Book of Verseの優先順位表](https://verselang.github.io/book/04_operators/#precedence)）。

## 書き換えはどうなるのか

評価は短絡評価です。`,`と`and`は左が失敗すると右を評価せず、`or`は左が成功すると右を評価しません。`or`の左が失敗した場合は、左の書き込みを戻してから右を評価します。

`not X`の中の書き込みは、Xが成功しても失敗しても残りません。`logic{X}`は、成功すれば書き込みが残り、失敗すれば戻ります。

そのため、成否だけ知りたい呼び出しを`not`の中に入れると、成功したときの効果まで消えてしまいます。`Ok := logic{F[]}`で先に受けてあげましょう。

## 書き換えてlogicを返す関数

値を書き換えてlogicを返すような関数を`if (F()?)`で呼ぶと、falseのときは書き換えも戻ります。書き換えを残したい場合は、条件の外で`R := F()`と受けてから`if (R?)`にしましょう。

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| `if (L)` | V3513（`L?`と書きます） |
| 失敗コンテキストの外の`L?` | V3512 |
| intに`N?` | V3509（`?`が使えるのはlogicとoption） |
| `L:logic = 1 > 0` | V3512 + V3509（`logic{1 > 0}`と書きます） |
| `logic{1}`（失敗する可能性がある式が無い） | V3513 |
| `L and L`、`not L`（`?`なし） | V3513 |
| `L < false`（大小比較） | V3509 |
| `"{L}"`、`ToString(L)` | V3509（文字列にする関数はv44.00のdigestにありません） |
| `I:int = L` | V3509 |
| `case (L)`に`true`と`false`だけを書く | V3512（`_ =>`が必要です） |

同じ`?`でも、`O?`（option）は値を取り出しますが、`L?`（logic）は成否だけです。

## そのほか

classのlogicフィールドに既定値が無いと、生成で値を渡さない場合にV3600になります。名前付き引数の既定値にもできます（`F(?Flag:logic = false)`）。

logicはcomparableなので、`=` / `<>`で比べられ、mapのキーにもできます。

## 確認したこと
UEFNのセッション（v44.00、VerseVM）でも、単体の実行環境と同じ結果でした。
- 確認済み: `or`の左で`set`してから失敗すると、右を見る時点で値は戻っていること。
- 確認済み: `not`の中の`set`は、中が成功しても失敗しても残らないこと。
- 確認済み: `F[] or F[]`は左が成功すると1回だけ、`F[] and F[]`は2回呼ばれること。

## 関連
- [false / true](false_true.md) / [and](and.md) / [or](or.md) / [not](not.md) / [option](option.md) / [failure](failure.md)
