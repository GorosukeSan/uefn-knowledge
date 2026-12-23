# timer_device.SetLapTimeForAll

> 要約: 全員のラップタイムを記録する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the lap time indicator for all `agent`s.
SetLapTimeForAll<public>(Agent:agent):void = external {}

# Sets the lap time indicator for all `agent`s.
SetLapTimeForAll<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → SetLapTimeForAll()` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setlaptimeforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
        Sleep(1.0)
        Device.SetLapTimeForAll()
```
