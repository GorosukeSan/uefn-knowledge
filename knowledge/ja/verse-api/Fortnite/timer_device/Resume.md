# timer_device.Resume

> 要約: 止めたタイマーを再開する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resumes the timer for `Agent`.
Resume<public>(Agent:agent):void = external {}

# Resumes the timer.
Resume<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → Pause → Resume → 0.5 秒後` → `atPause=9.699452 0.5sAfterResume=9.198540`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resume_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Sleep(1.0)
        Device.Pause()
        Sleep(1.0)
        Device.Resume()
```
