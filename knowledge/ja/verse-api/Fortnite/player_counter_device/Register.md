# player_counter_device.Register

> 要約: agent を数に入れる。別々の人を 1 回ずつ Register しても CountedEvent は出ない。同じ人を 2 回続けて Register すると、数は 1 のまま CountedEvent が 1 回出た。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds the player to the registered player list.
# *Track Registered Players* determines how registered players are counted.
Register<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UnregisterAll → CountedEvent を購読して Register(P)` → `countedEvents=0 count=1 isCounted=true`
- 片側だけ確認（v44.00 実機）: `同じ人を 2 回 Register し、Unregister 側の RemovedEvent との出方を見る` → `afterDoubleRegister count=1 countedEvents=0 | afterUnregister count=0 removedEvents=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

register_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を数に入れる。
        Device.Register(Agent)
```
