# vfx_spawner_device

> 要約: 島のあちこちにビジュアルエフェクトを配置するデバイス。エフェクトの有効化・無効化のイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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
| `EffectEnabledEvent` | `EffectEnabledEvent<public>:listenable(tuple()) = external {}` | Signaled when the effect is enabled. |
| `EffectDisabledEvent` | `EffectDisabledEvent<public>:listenable(tuple()) = external {}` | Signaled when the effect is disabled. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Restart](Restart.md) | Restarts the VFX. Triggers the VFX if it's Burst VFX. |

## 実機での挙動
<!-- CHK:BEGIN -->
