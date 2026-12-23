# tracker_device.Assign

> 要約: agent にこのトラッカーを割り当てる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Assigns the device to `Agent` (and any `agent`s sharing progress).
Assign<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Assign(P) の前後で IsActive[P]・GetActiveAgents の数` → `activeBefore=true afterAssign=true activeAgents=1`
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、IsActive と GetActiveAgents と GetValue）: `AssignToAll → Increment → RemoveFromAll → Increment → Assign → Complete。GetValue(P)・IsActive・GetActiveAgents とイベントの累計` → `| start: val=0 active=1 n=1 comp=0 | assignAll: val=0 active=1 n=1 comp=0 | inc: val=1 active=1 n=1 comp=0 | removeAll: val=1 active=0 n=0 comp=0 | incRemoved: val=1 active=0 n=0 comp=0 | assign: val=1 active=1 n=1 comp=0 | remove: val=1 active=0 n=0 comp=0 `

## 注意点
- Assign の前から IsActive[P] は true だった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

assign_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人にトラッカーを割り当てる。
        Device.Assign(Agent)
```
