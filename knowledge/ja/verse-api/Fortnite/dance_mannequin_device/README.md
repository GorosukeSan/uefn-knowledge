# dance_mannequin_device

> 要約: ダンスエモートを行うキャラクターのホログラムを投影するデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to project a hologram of a character performing dance emotes.
dance_mannequin_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates the hologram using *Default Preset* options.
    ActivateDefaultPreset<public>():void = external {}

    # Activates the hologram using *Preset 2* options.
    ActivatePreset2<public>():void = external {}

    # Activates the hologram using *Preset 3* options.
    ActivatePreset3<public>():void = external {}

    # Activates the hologram using `Agent`'s skin and emotes.
    ActivateSkinAndEmoteCapture<public>(Agent:agent):void = external {}

    # Deactivates the hologram.
    DeactivateSkinAndEmoteCapture<public>():void = external {}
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

## 実機での挙動
<!-- CHK:BEGIN -->
