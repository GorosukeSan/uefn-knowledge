# vector3.Length

> 要約: （旧来の vector3）長さを返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)Length<public>()<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `vector3` の値に対して `X.Length(...)` と呼ぶ

## 仕様
- 効果: `<reads>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(2,3,6) / (0,0,0) の Length` → `7.000000 0.000000`

## 注意点
- 比べるだけなら `LengthSquared` で足りる（`Sqrt` を省ける）。
- `/Verse.org/SpatialMath` 版: [../../Verse/vector3/Length.md](../../Verse/vector3/Length.md)

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLength_vector3(V:vector3)<reads>:float =
    V.Length()
```
