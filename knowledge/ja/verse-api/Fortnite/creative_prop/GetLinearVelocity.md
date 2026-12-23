# creative_prop.GetLinearVelocity

> 要約: `creative_prop` の線形速度をメートル/秒で返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns a ‘creative_prop’s linear velocity in meters/second.
GetLinearVelocity<native><public>()<reads>:(/Verse.org/SpatialMath:)vector3
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `SetLinearVelocity(上 800) → 0.05 秒後の GetLinearVelocity と 0.2 秒で上がった高さ` → `v=(L=0.000000,U=0.000000,F=0.000000) rose=0.000000`

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `creative_prop` の線形速度をメートル/秒で返す。
getlinearvelocity_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Value := Prop.GetLinearVelocity()
        Print("GetLinearVelocity: {Value.Forward}, {Value.Left}, {Value.Up}")
```
