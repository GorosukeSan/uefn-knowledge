# vector2i

> 要約: `X`と`Y`が整数の、2次元の組です。マス目の座標のように、半端な値があっては困るものに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使い方
次の例は、盤の上の駒を1マス動かします。盤の外へ出る移動は失敗します。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }

BoardSize:int = 8

Step(Cell:vector2i, Direction:vector2i)<transacts><decides>:vector2i =
    Next := Cell + Direction
    0 <= Next.X
    Next.X < BoardSize
    0 <= Next.Y
    Next.Y < BoardSize
    Next
```

足し算と引き算、整数を掛ける計算ができます。

## 動きと注意点
割り算や小数の掛け算はできません。`ToVector2`で[vector2](../vector2/README.md)にしてから計算します。画面の座標に使う小数の組も、`vector2`のほうです。

`vector2`から直す`ToVector2i[]`は、0の方へ切り捨てます。-0.9も0になる（v44.00）ので、負の位置からマスを求めるときは、先に成分ごとに`Floor`で丸めます。

2つのマスが同じかは`Equals[A, B]`で調べられます。セーブデータにも、そのまま入れられます。

## 宣言
```verse
# 2-dimensional vector with `int` components.
(/UnrealEngine.com/Temporary/UI:)vector2i<native><public> := struct<concrete><computes><persistable><predicts>:
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `X` | `int` | 横の値 |
| `Y` | `int` | 縦の値 |

## 関数
| 関数 | 説明 |
| --- | --- |
| [ToVector2](../UI/README.md) | `vector2`に変える |
| [ToVector2i](../UI/README.md) | `vector2`から作る。失敗することがある |
| [Equals](../UI/README.md) | 2つが等しければ成功する |
| [DotProduct](../UI/README.md) | 内積を`int`で返す |

## 関連
- [vector2](../vector2/README.md)
