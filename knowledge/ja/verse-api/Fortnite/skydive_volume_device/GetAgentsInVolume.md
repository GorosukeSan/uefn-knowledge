# skydive_volume_device.GetAgentsInVolume

> 要約: 現在ボリューム内にいるエージェントの配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently occupying the volume.
GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `外で IsInVolume・GetAgentsInVolume → 中へ TeleportTo → 0.5 秒 → 同じもの・イベント → 元へ戻す → 0.5 秒 → 同じもの・イベント → EnableVolumeLocking → DisableVolumeLocking` → `outside in=0 n=0 | inside in=1 n=1 ev=enter,occupied | back in=0 n=0 ev=exit,emptied`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getagentsinvolume_example := class(creative_device):
    @editable
    Device:skydive_volume_device = skydive_volume_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Device.GetAgentsInVolume()
        Print("ボリューム内: {Agents.Length} 人")
```
