# round_settings_device.DisableEndRoundConditions

> 要約: すべてのラウンド終了条件を無効にする。以降、ラウンドは `EndRound` かクリエイティブイベントで終了させる必要がある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
DisableEndRoundConditions<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
