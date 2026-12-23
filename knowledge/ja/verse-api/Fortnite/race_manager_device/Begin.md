# race_manager_device.Begin

> 要約: レースを開始する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Begins the race.
Begin<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

begin_example := class(creative_device):
    @editable
    Device:race_manager_device = race_manager_device{}

    OnBegin<override>()<suspends>:void =
        Device.Begin()
```
