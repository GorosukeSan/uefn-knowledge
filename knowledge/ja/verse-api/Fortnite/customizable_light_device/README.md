# customizable_light_device

> 要約: ゲーム内イベントに応じて色や明るさを操作できる照明を作るデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to create a light which can have its color and brightness manipulated in response to in-game events.
customizable_light_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the light to its initial state. |
| [TurnOn](TurnOn.md) | Turns on the light. |
| [TurnOff](TurnOff.md) | Turns off the light. |
| [Toggle](Toggle.md) | Toggles between `TurnOn` and `TurnOff`. |
| [DimLight](DimLight.md) | Dims the light by *Dimming Amount*. |
| [UndimLight](UndimLight.md) | Brightens the light by *Dimming Amount*. |
