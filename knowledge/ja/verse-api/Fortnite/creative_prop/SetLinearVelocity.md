# creative_prop.SetLinearVelocity

> 要約: `creative_prop` の線形速度をメートル/秒で設定する。物理が無効なら何も起こらない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set a ‘creative_prop’s linear velocity in meters/second. Will not do anything if physics is disabled.
SetLinearVelocity<native><public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetLinearVelocity(上 800) → 0.05 秒後の GetLinearVelocity と 0.2 秒で上がった高さ` → `v=(L=0.000000,U=0.000000,F=0.000000) rose=0.000000` — 物理が無効の状態（島の設定で物理を有効にしていない／この prop に FortPhysicsComponent が無い）。digest の「physics が無効なら何もしない」どおり、SetDynamic(true) の後も GetDynamic は false で、速度・位置・向きは変わらなかった
<!-- CHK:BEGIN -->

## 注意点
- 物理が無効なら効果なし

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# `creative_prop` の線形速度をメートル/秒で設定する。物理が無効なら何も起こらない。
setlinearvelocity_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.SetLinearVelocity(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
```
