# healing_cactus_device.Grow

> 要約: デバイスが有効なら植物を成長させる。`Infinite Regrowths`が`false`なら`Maximum Regrowths`で回数が制限される。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Grows the plant if the device is enabled. If `Infinite Regrowths` is `false`, this is limited by `Maximum Regrowths`.
# If someone is too close, the plant won't grow until they move away.
Grow<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスが有効なら植物を成長させる。
grow_example := class(creative_device):
    @editable
    Target:healing_cactus_device = healing_cactus_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Grow()
```
