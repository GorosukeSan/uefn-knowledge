# creative_prop.ApplyAngularImpulse

> 要約: `creative_prop` に角力積（単位は N・m・s）を加える。物理が無効なら何も起こらない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Apply an angular impulse to a ‘creative_prop’ with units in Newton*meter*seconds. Will not do anything if physics is disabled.
ApplyAngularImpulse<native><public>(AngularImpulse:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ApplyAngularImpulse(Up 軸 500 × 質量) → GetAngularVelocity → 止まってから毎フレーム ApplyTorque(Up 軸 5000 × 質量) を 0.3 秒` → `w0=(L=0.000000,U=0.000000,F=0.000000) afterImpulse=(L=0.000000,U=0.000000,F=0.000000) afterTorque=(L=0.000000,U=0.000000,F=0.000000)` — 物理が無効の状態（島の設定で物理を有効にしていない／この prop に FortPhysicsComponent が無い）。digest の「physics が無効なら何もしない」どおり、SetDynamic(true) の後も GetDynamic は false で、速度・位置・向きは変わらなかった
<!-- CHK:BEGIN -->

## 注意点
- 物理が無効なら効果なし

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# `creative_prop` に角力積（単位は N・m・s）を加える。物理が無効なら何も起こらない。
applyangularimpulse_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.ApplyAngularImpulse(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
