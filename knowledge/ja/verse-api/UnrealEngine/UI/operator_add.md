# UI.operator'+'

> 要約: vector2（または vector2i）同士を成分ごとに足す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(3,4)+(1,-2)（float / int）` → `f=(X=4.000000,Y=2.000000) i=(X=4,Y=2)`
