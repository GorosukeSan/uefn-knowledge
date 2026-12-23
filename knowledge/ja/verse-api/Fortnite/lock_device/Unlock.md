# lock_device.Unlock

> 要約: ドアのロックを解除する。`Agent`は操作の実行者。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Unlocks the door. `Agent` is the instigator of the action.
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

# ドアのロックを解除する。`Agent`は操作の実行者。
unlock_example := class(creative_device):
    @editable
    Target:lock_device = lock_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Unlock(Agent)
```
