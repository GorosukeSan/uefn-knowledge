# rift_point_volume_device.GetAgentsInVolume

> 要約: 現在ボリューム内にいるエージェントの配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently occupying the volume.
GetAgentsInVolume<public>()<reads>:[]agent = external {}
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

getagentsinvolume_example := class(creative_device):
    @editable
    Device:rift_point_volume_device = rift_point_volume_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Device.GetAgentsInVolume()
        Print("ボリューム内: {Agents.Length} 人")
```
