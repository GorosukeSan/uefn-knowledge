# transform

> 要約: 拡大（`Scale`）・回転（`Rotation`）・移動（`Translation`）の組。点に当てると拡大 → 回転 → 移動の順。既定値は移動 0・回転なし・拡大 1。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@import_as("/*.FVTransform")
# A combination of scale, rotation, and translation, applied in that order.
transform<native><public> := struct<concrete><computes><predicts><uht_comparable>:
    @editable
    # The location of this `transform`.
    Translation<native><predicts><public>:vector3 = external {}

    @editable
    # The rotation of this `transform`.
    Rotation<native><predicts><public>:rotation = external {}

    @editable
    # The scale of this `transform`.
    Scale<native><predicts><public>:vector3 = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Translation` `@editable` | `Translation<native><predicts><public>:vector3 = external {}` | The location of this `transform`. |
| `Rotation` `@editable` | `Rotation<native><predicts><public>:rotation = external {}` | The rotation of this `transform`. |
| `Scale` `@editable` | `Scale<native><predicts><public>:vector3 = external {}` | The scale of this `transform`. |

## フィールドと既定値
| フィールド | 型 | 既定値 |
|---|---|---|
| `Translation` | vector3 | `vector3{Forward:=0.0, Left:=0.0, Up:=0.0}` |
| `Rotation` | rotation | `IdentityRotation()` |
| `Scale` | vector3 | `vector3{Forward:=1.0, Left:=1.0, Up:=1.0}`（`@units("x")`） |
- 型は `<concrete><computes><uht_comparable>` の struct。vector3 と違って `<persistable>` ではない（v43.12 digest）。

## 当てる順（合成の順）
- 拡大（成分ごと）→ 回転 → 移動の順（digest の説明「scale, rotation, and translation, applied in that order」）。
- 拡大は回す前のローカル軸に掛かる。例: `Scale = (F2, L3, U1)`、`Rotation = Up 軸 90 度`、`Translation = (F100)` に (L=1) を当てると、L が 3 倍 → 回って −Forward 3 → 足して `Forward = 97`（`t12_vec_rot_tf`）。

## 演算・関数（`/Verse.org/SpatialMath`、v43.12 digest）
| 書き方 | 結果 | 効果 |
|---|---|---|
| `V * T`（vector3 × transform） | 拡大 → 回転 → 移動した vector3 | `<reads>` |
| `ToString(T)` | `{Translation = …, Rotation = …, Scale = …}` | `<reads>` |
- `/UnrealEngine.com` 版には `TransformVector`・`TransformVectorNoScale` がある（→ [UnrealEngine/transform](../../UnrealEngine/transform/README.md)、[TransformVector](../../UnrealEngine/SpatialMath/TransformVector.md)）。2 つの transform の変換は [FromTransform](../../UnrealEngine/SpatialMath/FromTransform.md)。
- entity の位置は `/Verse.org/SceneGraph` の `transform_component` などがこの型で持つ。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `transform{} の既定値と ToString` → `default translation=(L=0.000000,U=0.000000,F=0.000000) scale=(L=1.000000,U=1.000000,F=1.000000) identityRot=true str={Translation = {Forward = 0.000000, Left = 0.000000, Up = 0.000000}, Rotation = {Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}, Scale = {Forward = 1.000000, Left = 1.000000, Up = 1.000000}}`
- 片側だけ確認（v44.00 実機）: `Translation F+100・Yaw 90・Scale 2 の transform を点 (F=1) に当てる（拡大→回転→移動の順か）` → `point(F=1)*T=(L=-2.000000,U=0.000000,F=100.000000)`

## 注意点
- `transform{}` は「何もしない」変換（`V * transform{} = V`）。
- `Scale` は成分ごとの倍率で、回す前の軸（ローカル軸）に掛かる。
- transform どうしの合成・逆変換は v43.12 時点では無い。

## 例
```verse
using { /Verse.org/SpatialMath }

MakeTf()<reads>:transform =
    transform:
        Translation := vector3{Forward := 100.0}
        Rotation := MakeRotationDegrees(vector3{Up := 1.0}, 90.0)
        Scale := vector3{Forward := 2.0, Left := 2.0, Up := 2.0}

# transform どうしの * は v43.12 時点では無いので、順に当てる
ApplyBoth(V:vector3, Inner:transform, Outer:transform)<reads>:vector3 = (V * Inner) * Outer
```
