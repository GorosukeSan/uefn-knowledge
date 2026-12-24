# vfx_spawner_device

> 要約: 島のあちこちにビジュアルエフェクトを配置するデバイス。エフェクトの有効化・無効化のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to place visual effects around your island. You can use these effects to enhance the overall theme and experience of your game.
vfx_spawner_device<native><public> := class<concrete><final>(creative_device_base):
    # Signaled when the effect is enabled.
    EffectEnabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when the effect is disabled.
    EffectDisabledEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Restarts the VFX. Triggers the VFX if it's Burst VFX.
    Restart<native><public>():void
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EffectEnabledEvent` | `EffectEnabledEvent<public>:listenable(tuple()) = external {}` | エフェクトが有効化されたときに通知する。 |
| `EffectDisabledEvent` | `EffectDisabledEvent<public>:listenable(tuple()) = external {}` | エフェクトが無効化されたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Restart` | VFX を再起動する。バースト VFX の場合はトリガーする。 |
