# Verse.Clamp

> 要約: Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings. Returns the median of `Val`, `A`, and `B`, such that comparisons with `NaN` operate as if `NaN > +Inf`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings.
# Returns the median of `Val`, `A`, and `B`, such that comparisons with `NaN` operate as if `NaN > +Inf`.
Clamp<public>(Val:float, A:float, B:float)<computes><predicts>:float = external {}

@rtfm_always_open
# Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings.
# Returns the median of `Val`, `A`, and `B`.
Clamp<native><public>(Val:int, A:int, B:int)<computes><predicts>:int
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Clamp(5,0,3), Clamp(-1.0,0.0,1.0), Clamp(5,3,0)` → `int=3 float=0.000000 reversed=3`

## 仕様
```verse
Clamp<public>(Val:float, A:float, B:float)<computes><predicts>:float :=
	Lo := Min(A, B)
	Hi := Max(A, B)
	return Min(Max(Val, Lo), Hi)
```
- どちらも `<computes>`。

## 注意点
- A > B でも「B 側に寄る」のではなく、範囲を並べ替えてから収める（`Clamp(-1, 3, 0) = 0`）。
- NaN を「範囲の端に寄せる」用途には使えない。NaN が来うるときは先に `X.IsFinite[]` で弾く（→ [IsFinite](../float/IsFinite.md)）。

## 例
```verse
SafeAsin(X:float)<reads>:float = ArcSin(Clamp(X, -1.0, 1.0))
Smooth(From:float, To:float, T:float)<reads>:float = Lerp(From, To, Clamp(T, 0.0, 1.0))
```
