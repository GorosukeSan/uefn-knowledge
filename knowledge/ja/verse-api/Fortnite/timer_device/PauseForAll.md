# timer_device.PauseForAll

> 要約: 全員のタイマーを止める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Pauses the timer for all `agent`s.
PauseForAll<public>(Agent:agent):void = external {}

# Pauses the timer for all `agent`s.
PauseForAll<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → PauseForAll → 0.5 秒後` → `atPause=9.699456 0.5sLater=9.699456`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pauseforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
        Sleep(2.0)
        Device.PauseForAll()
```
