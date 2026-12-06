# audio_player_device

> 要約: デバイスの位置、または登録した `agent` の位置から音声を設定・再生するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to configure and play audio from the device location or from registered `agent`s.
audio_player_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. Allows this device to be triggered from other linked devices (i.e. triggers) and allow calls to `Pl |
| [Disable](Disable.md) | Disables this device. No longer allows this device to be triggered from other linked devices (i.e. triggers) and will st |
| [Play](Play.md) | Starts playing audio from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigat |
| [Stop](Stop.md) | Stops any audio playing from this device for `Agent`. This can only be used when the device is set to be *Heard by Insti |
| [Register](Register.md) | Adds `Agent` as a target to play audio from when activated. |
| [Unregister](Unregister.md) | Removes `Agent` as a target to play audio from when activated. |
| [UnregisterAll](UnregisterAll.md) | Removes all previously registered `agent`s as valid targets to play audio from when activated. |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |
