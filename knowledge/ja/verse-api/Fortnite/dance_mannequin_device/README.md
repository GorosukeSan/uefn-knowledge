# dance_mannequin_device

> 要約: ダンスエモートを行うキャラクターのホログラムを投影するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to project a hologram of a character performing dance emotes.
dance_mannequin_device<public> := class<concrete><final>(creative_device_base):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ActivateDefaultPreset](ActivateDefaultPreset.md) | Activates the hologram using *Default Preset* options. |
| [ActivatePreset2](ActivatePreset2.md) | Activates the hologram using *Preset 2* options. |
| [ActivatePreset3](ActivatePreset3.md) | Activates the hologram using *Preset 3* options. |
| [ActivateSkinAndEmoteCapture](ActivateSkinAndEmoteCapture.md) | Activates the hologram using `Agent`'s skin and emotes. |
| [DeactivateSkinAndEmoteCapture](DeactivateSkinAndEmoteCapture.md) | Deactivates the hologram. |
