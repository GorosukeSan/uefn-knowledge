# hud_message_device.Hide

> 要約: HUDメッセージを非表示にする。`Agent`を渡すと、そのプレイヤーに対してだけ隠す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Hides the HUD message.
Hide<public>():void = external {}

@available {MinUploadedAtFNVersion := 3100}
# Hides the currently set HUD *Message* on `Agent`s screen.
# Use this when the device is setup to target specific `agent`s.
Hide<public>(Agent:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 3100}`（v31.00 以降にアップロードしたプロジェクトで使える）
