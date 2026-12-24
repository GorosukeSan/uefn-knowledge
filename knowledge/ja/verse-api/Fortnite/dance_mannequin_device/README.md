# dance_mannequin_device

> 要約: ダンスエモートを行うキャラクターのホログラムを投影するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `ActivateDefaultPreset` | *Default Preset* の設定でホログラムを有効にする。 |
| `ActivatePreset2` | *Preset 2* の設定でホログラムを有効にする。 |
| `ActivatePreset3` | *Preset 3* の設定でホログラムを有効にする。 |
| `ActivateSkinAndEmoteCapture` | `Agent` のスキンとエモートでホログラムを有効にする。 |
| `DeactivateSkinAndEmoteCapture` | ホログラムを無効にする。 |
