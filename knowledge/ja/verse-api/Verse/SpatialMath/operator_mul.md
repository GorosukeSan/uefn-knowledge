# SpatialMath.operator'*'

> 要約: Apply a `PreRotation` to `PostRotation` as `v * PreRotation * PostRotation`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Apply a `PreRotation` to `PostRotation` as `v * PreRotation * PostRotation`.
(/Verse.org/SpatialMath:)operator'*'<native><public>(PreRotation:rotation, PostRotation:rotation)<reads><converges><predicts>:rotation

@vm_no_effect_token
# Makes a `vector3` by applying `Rotation` to `Vector`.
(/Verse.org/SpatialMath:)operator'*'<native><public>(Vector:vector3, Rotation:rotation)<reads><converges><predicts>:vector3

# Makes a `vector3` by applying `InTransform` to `InVector`.
(/Verse.org/SpatialMath:)operator'*'<public>(InVector:vector3, InTransform:transform)<reads><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise multiplication of `Left` and `Right`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by multiplying the components of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:vector3, Right:float)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by multiplying the components of `Right` by `Left`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:float, Right:vector3)<computes><predicts>:vector3 = external {}
```

- オーバーロード: 6 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）
- `<computes>`: 純粋な計算

## 仕様
- vector3 の演算子の一覧:
| 演算 | 左 | 右 | 結果 | 効果 |
|---|---|---|---|---|
| `+` | vector3 | vector3 | 成分ごとの和 | `<computes>` |
| `-` | vector3 | vector3 | 成分ごとの差 | `<computes>` |
| `-`（前置） | — | vector3 | 各成分の符号反転 | `<computes>` |
| `*` | vector3 | vector3 | 成分ごとの積 | `<computes>` |
| `*` | vector3 | float | 各成分 × 数 | `<computes>` |
| `*` | float | vector3 | 数 × 各成分 | `<computes>` |
| `*` | vector3 | rotation | ベクトルを回す | `<reads><converges>` |
| `*` | vector3 | transform | 拡大 → 回転 → 移動 | `<reads>` |
| `*` | rotation | rotation | 回転の合成 | `<reads><converges>` |
| `/` | vector3 | float | 各成分 ÷ 数 | `<computes>` |
| `/` | vector3 | vector3 | 成分ごとの商 | `<computes>` |
- `vector3 * rotation` と `rotation * rotation` の回転の向き・合成の順は [rotation](../rotation/README.md) を参照。`MakeRotationDegrees(Up 軸, 90.0)` で Forward が +Left に回る。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up90 と Left90 の合成順、(0,0,1) * transform（移動 Up10・回転 Up90・拡大 2）` → `AB={Forward = 0.000000, Left = 1.000000, Up = -0.000000} BA={Forward = 0.000000, Left = 0.000000, Up = -1.000000} vT={Forward = 0.000000, Left = 2.000000, Up = 10.000000}`

## 注意点
- 2 つの transform をまとめる `*` は無い。`(V * T1) * T2` と順に当てる。
- 回転で 0 になるはずの成分が `-0.000000` と表示されることがある（浮動小数の誤差）。

## 例
```verse
using { /Verse.org/SpatialMath }

# Up 軸まわりに 90 度回す（Forward → Left）
TurnLeft(V:vector3)<reads>:vector3 = V * MakeRotationDegrees(vector3{Up := 1.0}, 90.0)

# ローカル座標の点をワールドへ（拡大 → 回転 → 移動）
ToWorld(Local:vector3, T:transform)<reads>:vector3 = Local * T

Twice(V:vector3)<computes>:vector3 = V * 2.0          # 2 ではなく 2.0
```
