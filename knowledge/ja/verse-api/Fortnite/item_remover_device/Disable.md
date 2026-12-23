# item_remover_device.Disable

> 要約: このデバイスを無効にする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `Remove(P)（既定の設定。インベントリの中身は消える可能性があるので最後）→ Disable → Enable` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを無効にする。
disable_example := class(creative_device):
    @editable
    Target:item_remover_device = item_remover_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
