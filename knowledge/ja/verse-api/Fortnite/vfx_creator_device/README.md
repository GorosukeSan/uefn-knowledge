# vfx_creator_device

> 要約: 独自のビジュアルエフェクトを作ってカスタマイズするデバイス。`vfx_spawner_device` が用意済みエフェクトから選ぶのに対し、より自由度が高い。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create and customize your own visual effects. This is more flexible than the `vfx_spawner_device`, which gives you a selection of pre-made visual effects to choose from but limits how much you can customize or change those effects.
vfx_creator_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Toggles between `Enable` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Starts playing the effect.
    Begin<public>():void = external {}

    # Starts the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    Begin<public>(Agent:agent):void = external {}

    # Starts the effect at every `agent`'s location. This option is only valid if *Stick to Player* is enabled.
    BeginForAll<public>():void = external {}

    # Ends playing the effect.
    End<public>():void = external {}

    # Ends the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    End<public>(Agent:agent):void = external {}

    # Ends the effect at every `agent`'s locations. This option is only valid if *Stick to Player* is enabled.
    EndForAll<public>():void = external {}

    # Toggles between `Begin` and `End`.
    Toggle<public>():void = external {}

    # Toggles between `Begin` and `End`.
    Toggle<public>(Agent:agent):void = external {}

    # Toggles between `BeginForAll` and `EndForAll`.
    ToggleForAll<public>():void = external {}

    # Pauses the effect if the effect is running. If the effect is paused, unpauses the effect. Pausing an effect causes the effect to freeze in place.
    TogglePause<public>():void = external {}

    # Pauses the effect at `Agent`'s locations if it is playing, or resumes the effect if it is paused.
    # When paused the effect freezes in place.
    TogglePause<public>(Agent:agent):void = external {}

    # Pauses the effect at every `agent`'s locations if it is playing, or resumes the effect if it is paused.
    # When paused the effect freezes in place.
    TogglePauseForAll<public>():void = external {}

    # Removes the effect from `Agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
    Remove<public>(Agent:agent):void = external {}

    # Removes the effect for every `agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
    RemoveFromAll<public>():void = external {}

    # Spawns the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    SpawnAt<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `ToggleEnabled` | `Enable` と `Disable` を切り替える。 |
| `Begin` | エフェクトの再生を開始する。`Agent` を取るオーバーロードもある。 |
| [BeginForAll](BeginForAll.md) | すべての `agent` の位置でエフェクトを開始する。 |
| `End` | エフェクトの再生を終了する。`Agent` を取るオーバーロードもある。 |
| [EndForAll](EndForAll.md) | すべての `agent` の位置でエフェクトを終了する。 |
| `Toggle` | `Begin` と `End` を切り替える。`Agent` を取るオーバーロードもある。 |
| `ToggleForAll` | `BeginForAll` と `EndForAll` を切り替える。 |
| `TogglePause` | エフェクトが再生中なら一時停止し、一時停止中なら再開する。一時停止するとエフェクトはその場で静止する。`Agent` を取るオーバーロードもある。 |
| `TogglePauseForAll` | すべての `agent` の位置で、エフェクトが再生中なら一時停止し、一時停止中なら再開する。一時停止するとエフェクトはその場で静止する。 |
| [Remove](Remove.md) | `Agent` からエフェクトを切り離し、デバイスの位置で再生を続ける。 |
| [RemoveFromAll](RemoveFromAll.md) | すべての `agent` からエフェクトを切り離し、デバイスの位置で再生を続ける。 |
| [SpawnAt](SpawnAt.md) | `Agent` の位置にエフェクトをスポーンする。 |

## 実機での挙動
- v44.00: `Enable（置いたまま呼べるか）` → `no error`
<!-- CHK:BEGIN -->
