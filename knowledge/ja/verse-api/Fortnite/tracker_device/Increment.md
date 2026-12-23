# tracker_device.Increment

> 要約: agent の値を 1 増やす。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Increases the tracked value by *Amount to Change on Received Signal* for `Agent`.
Increment<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Assign → SetValue(P, 0) → Increment(P) ×2 → GetValue(P)` → `after2Increments=2`
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、IsActive と GetActiveAgents と GetValue）: 外した（RemoveFromAll・Remove）人には効かず、値は 1 のまま。割り当て直すと、その値から続く。
- 確認済み（v44.00 実機、IsActive と GetActiveAgents と GetValue）: `AssignToAll → Increment → RemoveFromAll → Increment → Assign → Complete。GetValue(P)・IsActive・GetActiveAgents とイベントの累計` → `| start: val=0 active=1 n=1 comp=0 | assignAll: val=0 active=1 n=1 comp=0 | inc: val=1 active=1 n=1 comp=0 | removeAll: val=1 active=0 n=0 comp=0 | incRemoved: val=1 active=0 n=0 comp=0 | assign: val=1 active=1 n=1 comp=0 | remove: val=1 active=0 n=0 comp=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

increment_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押すたびに値を 1 増やす。
        Device.Increment(Agent)
```
