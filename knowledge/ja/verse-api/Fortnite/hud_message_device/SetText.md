# hud_message_device.SetText

> 要約: HUDメッセージが起動されたときに表示する*Message*を`message`で設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters.
SetText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `Text`は150文字に切り詰められる。
