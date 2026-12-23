# UI.operator'*'

> 要約: vector2 と float（どちらが先でもよい）の掛け算。vector2i と int も。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:int)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

- オーバーロード: 4 個

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(3,4)*2 / 0.5*(3,4) / (3,4)i*3` → `vf=(X=6.000000,Y=8.000000) fv=(X=1.500000,Y=2.000000) vi=(X=9,Y=12)`
- 確認済み（v44.00 実機、手計算との一致）: `vector2 の関数・演算子を手計算と比べる` → `distance=1 distance2=1 dot=1 add=11 sub=11 mul=11 div=11 neg=11 lerp=11 reflect=11 toString={x=3.000000,y=-4.000000}`

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Scale(V:vector2)<computes>:vector2 =
    V * 2.0
```
