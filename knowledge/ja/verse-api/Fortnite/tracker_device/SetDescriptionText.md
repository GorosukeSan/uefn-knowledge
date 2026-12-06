# tracker_device.SetDescriptionText

> 要約: HUD に出す説明を変える。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets a description for the `tracker_device`, which is displayed if *Show on HUD* is enabled.
# `Text` has a 64 character limit.
SetDescriptionText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetDescriptionText(文)` → `no error`
