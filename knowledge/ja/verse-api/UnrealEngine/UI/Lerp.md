# UI.Lerp

> 要約: From から To へ Parameter の割合で補間する（0〜1 の外も外挿する）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/UI:)Lerp<public>(From:(/UnrealEngine.com/Temporary/UI:)vector2, To:(/UnrealEngine.com/Temporary/UI:)vector2, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `原点→(3,4) を 0.5 / 2 / -1` → `half=(X=1.500000,Y=2.000000) two=(X=6.000000,Y=8.000000) neg=(X=-3.000000,Y=-4.000000)`
- 確認済み（v44.00 実機、手計算との一致）: `vector2 の関数・演算子を手計算と比べる` → `distance=1 distance2=1 dot=1 add=11 sub=11 mul=11 div=11 neg=11 lerp=11 reflect=11 toString={x=3.000000,y=-4.000000}`

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Midpoint(A:vector2, B:vector2)<reads>:vector2 =
    Lerp(A, B, 0.5)
```
