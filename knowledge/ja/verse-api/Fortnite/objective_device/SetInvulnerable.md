# objective_device.SetInvulnerable

> 要約: デバイスを無敵にするか、ダメージを受けるようにするかを`logic`で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the device either invulnerable or damageable
SetInvulnerable<public>(Invulnerable:logic):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetInvulnerable(true) → Damage(10) → false → Damage(10)` → `start=100.000000 damageWhileInvulnerable=100.000000 damageAfterOff=90.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

setinvulnerable_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetInvulnerable(true)
```
