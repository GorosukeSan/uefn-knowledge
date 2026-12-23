# round_settings_device.DisableEndRoundConditions

> 要約: すべてのラウンド終了条件を無効にする。以降、ラウンドは `EndRound` かクリエイティブイベントで終了させる必要がある。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
DisableEndRoundConditions<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disableendroundconditions_example := class(creative_device):
    @editable
    Device:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        # 終了条件を無効にして、EndRound で手動終了にする。
        Device.DisableEndRoundConditions()
```
