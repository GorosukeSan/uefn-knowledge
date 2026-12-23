# tracker_device.GetValue

> 要約: 今の値を返す（全体・チーム番号・agent）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the current total tracked value for all players.
GetValue<public>()<transacts>:int = external {}

# Returns the current total tracked value for the team at `TeamIndex`.
GetValue<public>(TeamIndex:int)<transacts>:int = external {}

# Returns the current tracked value for `Agent`.
GetValue<public>(Agent:agent)<transacts>:int = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `割り当て前と、Assign → Increment(P) 後の GetValue 各種` → `unassigned: v=0 p=0 t0=0 t1=0 t2=0 | assigned+1: v=1 p=1 t1=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getvalue_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 全体の値と押した人の値を読む。
        Print("全体 {Device.GetValue()} / 自分 {Device.GetValue(Agent)}")
```
