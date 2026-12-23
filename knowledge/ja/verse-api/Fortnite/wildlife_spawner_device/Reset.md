# wildlife_spawner_device.Reset

> 要約: 総出現数の数え（Total Spawn Count）を戻す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the count on the *Total Spawn Count* option.
(/Fortnite.com/Devices/wildlife_spawner_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Reset → GetAgents の数` → `agents=0 (no error)`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

reset_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 総出現数の数えを戻す。
        Device.Reset()
```
