# timer_device.ResumeForAll

> 要約: 全員のタイマーを再開する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resumes the timer for all `agent`s.
ResumeForAll<public>(Agent:agent):void = external {}

# Resumes the timer for all `agent`s.
ResumeForAll<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → Pause → ResumeForAll → 0.5 秒後` → `atPause=9.699455 0.5sAfterResume=9.198566`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resumeforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
        Sleep(1.0)
        Device.PauseForAll()
        Sleep(1.0)
        Device.ResumeForAll()
```
