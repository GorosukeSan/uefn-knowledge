# Verse.Mod

> 要約: `int`の割り算の余りを返します。負の数を渡しても、余りは0以上になります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
メニューの項目や見回りの地点のように、最後まで行ったら最初に戻る番号を作るときに便利です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

menu_cursor := class:
    Items:[]string
    var Index:int = 0

    # Step は、次へなら 1、前へなら -1
    Move(Step:int):void =
        if (NewIndex := Mod[Index + Step, Items.Length]):
            set Index = NewIndex

    GetCurrent()<transacts><decides>:string =
        Items[Index]
```

1つ前に戻る側で`-1`になっても、`Mod[-1, 5]`は`4`なので、そのまま配列のインデックスに使えます。

## 動きと注意点
- 割る数が0なら失敗します。上の例で`Items`が空のときは、何も起きません。
- C++やC#の`%`は、負の数を割ると余りも負になります。移植するときは答えが変わるので気を付けてください。
- `float`用はありません（v44.10）。角度を1周の中に収めたいときは、`X - Y * Floor[X / Y]`のように自分で計算します。

## 宣言
```verse
@rtfm_always_open
# Returns the remainder of `X/Y` as defined by Euclidean division, i.e.:
# * `Mod[X,Y] = X - Quotient(X/Y)*Y`
# * `0 <= Mod[X,Y] < Abs(Y)`
# Fails if `Y=0`.
Mod<native><public>(X:int, Y:int)<computes><decides><predicts>:int
```

## 関連
- [Floor](Floor.md)
