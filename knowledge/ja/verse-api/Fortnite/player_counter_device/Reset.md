# player_counter_device.Reset

> 要約: Reset を呼んでも、数えている人数と IsCounted は変わらない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets *Target Player Count* to the default value defined in the device settings. If *Target Player Count* was previously incremented or decremented, this reset immediately triggers a new comparison.
(/Fortnite.com/Devices/player_counter_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Register(P) → Reset → GetCount / IsCounted[P]` → `count=1->1 isCounted=true`
- 片側だけ確認（v44.00 実機）: `目標人数を変えてから Reset し、目標が戻るか見る（数ではなく目標側）` → `target=2->3->2 count=1`
<!-- CHK:BEGIN -->

## 注意点
- 目標人数を変えてから Reset すると、目標は元の値に戻った（2 → 3 → 2）。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        # 目標人数を元の値に戻す。数えている人は変わらない。
        Device.Reset()
```
