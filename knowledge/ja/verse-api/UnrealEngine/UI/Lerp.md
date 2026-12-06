# UI.Lerp

> 要約: From から To へ Parameter の割合で補間する（0〜1 の外も外挿する）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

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
