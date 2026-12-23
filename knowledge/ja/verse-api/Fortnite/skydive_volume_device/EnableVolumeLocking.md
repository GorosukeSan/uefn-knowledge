# skydive_volume_device.EnableVolumeLocking

> 要約: ボリューム内ロックを有効にして、いったん入ったユーザーがボリュームから出られないようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enables volume locking which prevents users from leaving the volume once they've entered.
EnableVolumeLocking<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `外で IsInVolume・GetAgentsInVolume → 中へ TeleportTo → 0.5 秒 → 同じもの・イベント → 元へ戻す → 0.5 秒 → 同じもの・イベント → EnableVolumeLocking → DisableVolumeLocking` → `outside in=0 n=0 | inside in=1 n=1 ev=enter,occupied | back in=0 n=0 ev=exit,emptied`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enablevolumelocking_example := class(creative_device):
    @editable
    Device:skydive_volume_device = skydive_volume_device{}

    OnBegin<override>()<suspends>:void =
        Device.EnableVolumeLocking()
```
