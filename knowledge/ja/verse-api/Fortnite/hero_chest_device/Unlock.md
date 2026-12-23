# hero_chest_device.Unlock

> 要約: チェストを`Agent`に対してアンロックする。チェストが開いている場合は効果がない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Unlock the chest for `Agent`. Has no effect if the chest is open.
Unlock<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# チェストを`Agent`に対してアンロックする。チェストが開いている場合は効果がない。
unlock_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Unlock(Agent)
```
