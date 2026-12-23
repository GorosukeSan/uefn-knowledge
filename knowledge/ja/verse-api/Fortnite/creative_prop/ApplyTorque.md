# creative_prop.ApplyTorque

> 要約: `creative_prop` にトルク（単位は N・m）を加える。物理が無効なら何も起こらない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Apply a torque to a ‘creative_prop’ with units in Newton*meters. Will not do anything if physics is disabled.
ApplyTorque<native><public>(Torque:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `ApplyAngularImpulse(Up 軸 500 × 質量) → GetAngularVelocity → 止まってから毎フレーム ApplyTorque(Up 軸 5000 × 質量) を 0.3 秒` → `w0=(L=0.000000,U=0.000000,F=0.000000) afterImpulse=(L=0.000000,U=0.000000,F=0.000000) afterTorque=(L=0.000000,U=0.000000,F=0.000000)`

## 注意点
- 物理が無効なら効果なし

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# `creative_prop` にトルク（単位は N・m）を加える。物理が無効なら何も起こらない。
applytorque_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.ApplyTorque(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
