# UI.prefix'-'

> 要約: 各成分の符号を反転する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/UI:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/UI:)vector2)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/UI:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `-(3,4) / -(3,-4)i` → `f=(X=-3.000000,Y=-4.000000) i=(X=-3,Y=4)`
