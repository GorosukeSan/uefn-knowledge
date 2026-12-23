# tracker_device.GetActiveAgents

> 要約: 割り当て中の agent の一覧を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that currently have this tracker active.
GetActiveAgents<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Assign(P) の前後の GetActiveAgents` → `before=0 after=1 firstIsPlayer=true`
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、IsActive と GetActiveAgents と GetValue）: `AssignToAll → Increment → RemoveFromAll → Increment → Assign → Complete。GetValue(P)・IsActive・GetActiveAgents とイベントの累計` → `| start: val=0 active=1 n=1 comp=0 | assignAll: val=0 active=1 n=1 comp=0 | inc: val=1 active=1 n=1 comp=0 | removeAll: val=1 active=0 n=0 comp=0 | incRemoved: val=1 active=0 n=0 comp=0 | assign: val=1 active=1 n=1 comp=0 | remove: val=1 active=0 n=0 comp=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getactiveagents_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Device.GetActiveAgents()
        Print("割り当て中: {Agents.Length} 人")
```
