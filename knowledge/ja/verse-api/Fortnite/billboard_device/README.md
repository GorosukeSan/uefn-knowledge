# billboard_device

> 要約: 看板にカスタムのテキストメッセージを表示するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to display custom text messages on a billboard.
billboard_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ShowText](ShowText.md) | Shows the billboard text. |
| [HideText](HideText.md) | Hides the billboard text. |
| [UpdateDisplay](UpdateDisplay.md) | Updates the device display to show the current *Text*. |
| [SetShowBorder](SetShowBorder.md) | Sets the visibility of the device border mesh. This also determines whether the device collision is enabled. |
| [GetShowBorder](GetShowBorder.md) | Returns `true` if the device border is enabled. |
| [SetText](SetText.md) | Sets the device *Text*. |
| [SetTextSize](SetTextSize.md) | Sets the *Text Size* of the device *Text*. Clamped to range [8, 24]. |
| [GetTextSize](GetTextSize.md) | Returns the *Text Size* of the device *Text*. |
