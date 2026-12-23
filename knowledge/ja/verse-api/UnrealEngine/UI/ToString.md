# UI.ToString

> 要約: vector2 / vector2i を文字列にする。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/UI:)ToString<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:string = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/UI:)ToString<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:string = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ToString((3,4)) / ToString((3,-4)i)` → `f={x=3.000000,y=4.000000} i={x=3,y=-4}`
- 確認済み（v44.00 実機、手計算との一致）: `vector2 の関数・演算子を手計算と比べる` → `distance=1 distance2=1 dot=1 add=11 sub=11 mul=11 div=11 neg=11 lerp=11 reflect=11 toString={x=3.000000,y=-4.000000}`

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Show(V:vector2):void =
    Print(ToString(V))
```
