# pulse_trigger_device.ResumeSequence

> 要約: 最後に停止した位置からダメージシーケンスを再開する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@deprecated {Message := "Use `ResumePulse` instead."}
# This function is deprecated. Use `ResumePulse` instead of this.
# Resumes the damage sequence from the last position where it was stopped.
ResumeSequence<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `ResumePulse` instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → End → ResumeSequence → End` → `no error`
<!-- CHK:BEGIN -->

## 注意点
- 非推奨。代わりに `ResumePulse` を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resumesequence_example := class(creative_device):
    @editable
    Device:pulse_trigger_device = pulse_trigger_device{}

    OnBegin<override>()<suspends>:void =
        # 非推奨の ResumeSequence の代わりに ResumePulse を使う。
        Device.ResumePulse()
```
