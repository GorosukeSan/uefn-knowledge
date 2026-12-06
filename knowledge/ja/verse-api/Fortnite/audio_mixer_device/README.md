# audio_mixer_device

> 要約: オーディオミキサーデバイスに設定したコントロールバスミックスで、サウンドバスを管理するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to manage sound buses via control bus mixes set on the Audio Mixer Device.
audio_mixer_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ActivateMix](ActivateMix.md) | Activates the mix set on the audio mixer. |
| [DeactivateMix](DeactivateMix.md) | Deactivates the mix set on the audio mixer. |
| [Register](Register.md) | Adds `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options. |
| [Unregister](Unregister.md) | Removes `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options. |
| [UnregisterAll](UnregisterAll.md) | Removes all previously registered `agent`s when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers opti |
