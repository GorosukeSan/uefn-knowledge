# rational（整数の割り算の結果）

> 要約: `int`どうしを割ったら、足せない、大小も比べられない、表示もできない、というときの`rational`型を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 端数を切り上げたページ数（PerPage が 0 なら 0）
PageCount(Total:int, PerPage:int)<computes>:int =
    if (N := Ceil(Total / PerPage)) then N else 0
```

`int / int`の結果は、intではなくrational（有理数）型になります。上の例は、総数を1ページの数で割り、`Ceil`で切り上げてページ数を出しています。

0で割ると、`/`の割り算そのものが失敗します。そのためPerPageが0の場合は、`else`に進んで0になります。

## できること

できるのは、`=` / `<>`の比較と、`Floor` / `Ceil`でintに戻すことだけです。四則演算と大小比較はありません。

`Floor`は-∞方向、`Ceil`は+∞方向に丸めます（0方向ではありません）。分子と分母を桁数の制限なく持っているので丸め誤差がなく、floatを通して丸めるより`Floor(A / B)`のほうが正確です。`A / B`を近い方の整数に丸めたいときは、`Floor((2 * A + B) / (2 * B))`と書きます。ちょうど中間の値は大きい方になるので、5/2は3、-5/2は-2です。

余りがほしい場合は`%`ではなく`Mod[A, B]`を使います（[arithmetic](arithmetic.md)）。

## 大小を比べたいとき

`<`はなく、`operator'<'`を自分で定義することもできません。次の形に置き換えます。

| 比べたいこと | 書き方 |
|---|---|
| `X`（rational）が`N`（int）より小さい | `Floor(X) < N` |
| `X`が`N`より大きい | `Ceil(X) > N` |
| `X`が`N`以下 / 以上 | `Ceil(X) <= N` / `Floor(X) >= N` |
| `A/B`が`C/D`より小さい | `A * D < C * B`（`B * D`が負なら向きを逆に） |

## 書き方と結果
| 書き方 | 結果 |
|---|---|
| `if (X := 7 / 2)` | OK |
| 失敗コンテキストの外の`X := 7 / 2` | V3512 |
| `Floor(7 / 2)`、`Ceil(7 / 2)` | OK（丸かっこ。rationalを渡すと失敗しません） |
| `Floor[7 / 2]` | V3511 |
| `Int(7 / 2)`、`Round(7 / 2)` | rationalを受け取る形はありません |
| `F(R:rational)`に`F(4)` | OK（intはrationalとしても扱えます） |
| `X + 1`、`-X`、`X / 2`、`X < Y`、`7 / 2 / 2` | V3509 |
| `"{X}"` | V3509 |
| `F():int = X` | V3510（変数に入れる`I:int = X`はV3509） |
| `F(X:int)`と`F(X:rational)`のオーバーロード | V3532 |

`Floor(10 - 4 / 2)`は`/`が先に計算されるので、V3509になります。

## 値としての扱い

約分した値が同じなら等しく、intとも比べられます。符号は分子と分母のどちらに付けても同じで、`1 / -3 = -1 / 3`は成功します。配列、option、tuple、structに入れても値で比べられ、mapのキーにもできます。

ただし、floatとの比較`1 / 2 = 0.5`は、コンパイルは通りますが必ず失敗します。`4 / 2 = 2.0`も失敗します。

モジュール直下やフィールドの初期値に`1 / 2`は書けません（V3512）。`R:rational = 2`は通り、`var R:rational = 2`なら、後から分数も入れられます。ただし、`set R = 1 / 3`と直接書くとV3502になるので、先に変数で受けます。

```verse
if (Third := 1 / 3):
    set R = Third
```

`<persistable>`のフィールドにもできないので（V3662）、分子と分母をintで保存しましょう。

## 関連
- [int](int.md) / [float](float.md) / [arithmetic](arithmetic.md) / [comparison](comparison.md)
- [FloorのAPI](../verse-api/Verse/Verse/Floor.md)
