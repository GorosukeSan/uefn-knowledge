# UI.ReflectVector

> 要約: Direction の SurfaceNormal 成分を反転した vector2。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/UI:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/UI:)vector2, SurfaceNormal:(/UnrealEngine.com/Temporary/UI:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(1,-1) を法線 (0,1) / (0,0) / (0,2) で反射` → `down_on_floor=(X=1.000000,Y=1.000000) zeroNormal=fail longNormal=(X=1.000000,Y=1.000000)`
