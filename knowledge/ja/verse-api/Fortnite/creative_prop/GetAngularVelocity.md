# creative_prop.GetAngularVelocity

> 要約: `creative_prop` の角速度をラジアン/秒で返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns a ‘creative_prop’s angular velocity in radians/second.
GetAngularVelocity<native><public>()<reads>:(/Verse.org/SpatialMath:)vector3
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `SetAngularVelocity(Up 軸 3.0) → 0.05 秒後の GetAngularVelocity と向きの変化` → `w=(L=0.000000,U=0.000000,F=0.000000) rot0={Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000} rot1={Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}`

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `creative_prop` の角速度をラジアン/秒で返す。
getangularvelocity_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Value := Prop.GetAngularVelocity()
        Print("GetAngularVelocity: {Value.Forward}, {Value.Left}, {Value.Up}")
```
