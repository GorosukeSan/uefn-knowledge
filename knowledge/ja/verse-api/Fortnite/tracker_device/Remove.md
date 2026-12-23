# tracker_device.Remove

> 要約: agent からこのトラッカーを外す。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes this device from `Agent` (and any `agent`s sharing progress).
Remove<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `Assign(P) → Remove(P) → IsActive[P]` → `activeAfterRemove=false activeAgents=0`
<!-- CHK:BEGIN -->
- v44.00: `AssignToAll → Increment → RemoveFromAll → Increment → Assign → Complete。GetValue(P)・IsActive・GetActiveAgents とイベントの累計` → `| start: val=0 active=1 n=1 comp=0 | assignAll: val=0 active=1 n=1 comp=0 | inc: val=1 active=1 n=1 comp=0 | removeAll: val=1 active=0 n=0 comp=0 | incRemoved: val=1 active=0 n=0 comp=0 | assign: val=1 active=1 n=1 comp=0 | remove: val=1 active=0 n=0 comp=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

remove_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Remove(Agent)
```
