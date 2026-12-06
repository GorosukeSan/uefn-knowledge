# tracker_device.SetTitleText

> 要約: HUD に出す題名を変える。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the title for the `tracker_device`, which is displayed if *Show on HUD* is enabled.
# `Text` has a 32 character limit.
SetTitleText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTitleText(文)` → `no error`
