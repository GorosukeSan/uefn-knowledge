# perception_trigger_device.GetPerceivedAgents

> 要約: このデバイスが知覚している`agent`を配列で返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently of the class defined by this device.
GetPerceivedAgents<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getperceivedagents_example := class(creative_device):
    @editable
    Device:perception_trigger_device = perception_trigger_device{}

    OnBegin<override>()<suspends>:void =
        Perceived := Device.GetPerceivedAgents()
        Print("知覚している人: {Perceived.Length}")
```
