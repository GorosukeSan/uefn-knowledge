# of（`関数 of 引数`）

> 要約: 人のコードやコンパイラの出力で`F of X`という見慣れない書き方を見た、というときのために、読み方を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
F of 1
F of (1, 2)
```

`F of X`は、丸かっこの呼び出し`F(X)`の別の書き方です。引数が複数ある場合は、`F of (1, 2)`と書きます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

Square(X:int)<computes>:int =
    X * X

Run()<transacts>:int =
    Square of 7
```

`Square of 7`はSquare(7)と同じ意味で、引数が1つなら`F of 1`の形になります。読む人が少ない書き方なので、自分のコードでは丸かっこを使って、見かけたら読み替えるのがオススメです。

失敗する可能性がある関数の呼び出しは、[at](at.md)の形になります。

## どこまでが引数になるのか

`of`の後ろの計算は、まとめて引数になります。

| 書いたもの | 意味 |
|---|---|
| `Square of 1 + 2` | `Square(1 + 2)`で9 |
| `1 + Square of 2 * 3` | `1 + Square(2 * 3)`で37 |
| `Square of 1 + Square of 2` | `Square(1 + Square(2))`で25 |
| `(Square of 1) + 2` | `Square(1) + 2`で3 |

## 書けない形
| 書いたもの | 結果 |
|---|---|
| `of`の後で改行して引数を並べる | V3100 |
| `array of 1, 2`（組み込みのマクロ） | V3502 |
| `c of X := 1`（classの生成） | V3509 |
| `<decides>`の関数に`F of 1` | V3511（`F[1]`か`F at 1`と書きます） |

`of := 1`のように定義の名前にした場合、型チェックは通ります。

## 関連
- [at](at.md) / [tuple](tuple.md) / [array](array.md)
