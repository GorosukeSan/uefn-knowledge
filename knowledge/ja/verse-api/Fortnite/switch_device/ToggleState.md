# switch_device.ToggleState

> 要約: オン・オフを入れ替える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Toggles between `TurnOn` and `TurnOff` with `Agent` acting as the instigator of the action.
ToggleState<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `オフから ToggleState(P) ×2 → 状態とイベント数` → `toggle1=on toggle2=off onEvents=1 offEvents=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

togglestate_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.ToggleState(Agent)
```
