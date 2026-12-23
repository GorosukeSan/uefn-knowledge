# player_counter_device.Unregister

> 要約: agent を数から外す（RemovedEvent が出る）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the player from the registered player list.
# *Track Registered Players* determines how registered players are counted.
Unregister<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Register(P) → RemovedEvent を購読して Unregister(P)` → `removedEvents=1 count=0 isCounted=false`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

unregister_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を数から外す。
        Device.Unregister(Agent)
```
