# tracker_device.SetValue

> 要約: 今の値を設定する（全体・チーム番号・agent ごとの 3 種類）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the current tracked value for the device for all active players.
SetValue<public>(Value:int):void = external {}

# Sets the current tracked value for the device for the Team at the `TeamIndex`.
# If *Sharing* is set to *Individual*, this will set the value for all team members.
# If *Sharing* is set to *All*, this will set the value for all players.
SetValue<public>(TeamIndex:int, Value:int):void = external {}

# Sets the current tracked value for the device for a specific 'Agent'.
# If *Sharing* is set to *Team*, this will set the value for their team.
# If *Sharing* is set to *All*, this will set the value for everyone.
SetValue<public>(Agent:agent, Value:int):void = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Assign(P) → SetValue(3) / SetValue(P, 2) / SetValue(1, 4) ごとに GetValue() / (P) / (チーム)` → `all3: v=3 p=3 t0=0 t1=3 | agent2: v=2 p=2 t1=2 | team1=4: v=4 p=4 t1=4`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setvalue_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人の値を 3 にする。
        Device.SetValue(Agent, 3)
```
