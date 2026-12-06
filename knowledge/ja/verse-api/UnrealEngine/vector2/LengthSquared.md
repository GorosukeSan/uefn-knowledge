# vector2.LengthSquared

> 要約: （旧来の vector2）長さの 2 乗を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)LengthSquared<public>()<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)LengthSquared<public>()<reads>:float = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `vector2` の値に対して `X.LengthSquared(...)` と呼ぶ
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(3,4) / (-1,-1) の LengthSquared` → `25.000000 2.000000`

## 注意点
- 距離の比較（`A.LengthSquared() < R * R`）に使うと `Sqrt` を省ける。
- `/Verse.org/SpatialMath` 版: v43.12 時点では `/Verse.org` に vector2 は無い。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExLengthSquared_vector2(V:vector2)<reads>:float =
    V.LengthSquared()
```
