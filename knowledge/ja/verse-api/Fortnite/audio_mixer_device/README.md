# audio_mixer_device

> 要約: オーディオミキサーデバイスに設定したコントロールバスミックスで、サウンドバスを管理するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to manage sound buses via control bus mixes set on the Audio Mixer Device.
audio_mixer_device<public> := class<concrete><final>(creative_device_base):
    # Activates the mix set on the audio mixer.
    ActivateMix<public>():void = external {}

    # Deactivates the mix set on the audio mixer.
    DeactivateMix<public>():void = external {}

    # Adds `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    Register<public>(Agent:agent):void = external {}

    # Removes `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered `agent`s when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    UnregisterAll<public>():void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `ActivateMix` | オーディオミキサーに設定されたミックスを有効にする。 |
| `DeactivateMix` | オーディオミキサーに設定されたミックスを無効にする。 |
| `Register` | *CanBeHeardBy* が Registered Players または NonRegisteredPlayers のとき、`Agent` を対象として登録する。 |
| `Unregister` | *CanBeHeardBy* が Registered Players または NonRegisteredPlayers のとき、`Agent` を対象から外す。 |
| `UnregisterAll` | 登録済みの `agent` をすべて対象から外す（*CanBeHeardBy* が Registered Players または NonRegisteredPlayers のとき）。 |
