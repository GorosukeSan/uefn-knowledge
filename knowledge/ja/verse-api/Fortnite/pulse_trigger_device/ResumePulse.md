# pulse_trigger_device.ResumePulse

> 要約: 停止した位置からダメージパルスを再開する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resumes the damage pulse from the last position where it was stopped.
ResumePulse<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → End → ResumePulse → End` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resumepulse_example := class(creative_device):
    @editable
    Device:pulse_trigger_device = pulse_trigger_device{}

    OnBegin<override>()<suspends>:void =
        # 止めた位置からパルスを再開する。
        Device.End()
        Sleep(1.0)
        Device.ResumePulse()
```
