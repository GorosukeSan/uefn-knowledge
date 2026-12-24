# billboard_device

> 要約: 看板にカスタムのテキストメッセージを表示するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to display custom text messages on a billboard.
billboard_device<public> := class<concrete><final>(creative_device_base):
    # Shows the billboard text.
    ShowText<public>():void = external {}

    # Hides the billboard text.
    HideText<public>():void = external {}

    # Updates the device display to show the current *Text*.
    UpdateDisplay<public>():void = external {}

    # Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
    SetShowBorder<public>(Show:logic):void = external {}

    # Returns `true` if the device border is enabled.
    GetShowBorder<public>()<transacts>:logic = external {}

    # Sets the device *Text*.
    SetText<public>(Text:message):void = external {}

    # Sets the *Text Size* of the device *Text*. Clamped to range [8, 24].
    SetTextSize<public>(Size:int):void = external {}

    # Returns the *Text Size* of the device *Text*.
    GetTextSize<public>()<transacts>:int = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ShowText](ShowText.md) | ビルボードのテキストを表示する。 |
| [HideText](HideText.md) | ビルボードのテキストを隠す。 |
| [UpdateDisplay](UpdateDisplay.md) | 現在の *Text* を表示するようデバイスの表示を更新する。 |
| [SetShowBorder](SetShowBorder.md) | デバイスの枠メッシュの表示を設定する。デバイスの衝突を有効にするかどうかも決まる。 |
| [GetShowBorder](GetShowBorder.md) | デバイスの枠が有効なら `true` を返す。 |
| [SetText](SetText.md) | デバイスの *Text* を設定する。 |
| [SetTextSize](SetTextSize.md) | デバイスの *Text* の *Text Size* を設定する。範囲 [8, 24] に丸められる。 |
| [GetTextSize](GetTextSize.md) | デバイスの *Text* の *Text Size* を `int` で返す。 |
