# movement_modulator_device

> 要約: `agent` と乗り物の速度を一時的に変えるデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to temporarily modify the speed of `agent`s and vehicles.
movement_modulator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivationEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device's movement effect on `Agent`.
    Activate<public>(Agent:agent):void = external {}

    # Removes the movement effect from `Agent`.
    Deactivate<public>(Agent:agent)<transacts>:void = external {}

    # Removes the movement effect from all Agents.
    DeactivateForAll<public>()<transacts>:void = external {}

    # The speed multiplier and duration effect that is applied to the agent or piloted vehicle when the device is stepped on.
    # If false, no speed effect is applied.
    var Speed<public>:?movement_modulator_speed = external {}

    # The impulse effect that is applied to an agent who steps on the device.
    # If a value is not specified, no impulse is applied.
    var Impulse<public>:?movement_modulator_impulse = external {}

    # The time, in seconds, after the device is activated before it can be activated again.
    # A negative value means that the device never resets.
    var ResetDelay<public>:float = external {}

    # Determines if players who step on the device`s base can activate the device.
    var ShouldAffectPlayers<public>:logic = external {}

    # Determines if non-player agents who step on the device`s base can activate the device.
    var ShouldAffectNPCs<public>:logic = external {}

    # Determines if the base is visible.
    var ShouldShowBase<public>:logic = external {}

    # Determines if the VFX are visible.
    var ShouldPlayBaseVisualEffects<public>:logic = external {}

    # Determines if the device`s base has collision. Only affects collision if visible.
    var DoesBaseCollide<public>:logic = external {}

    # Determines if audio and visual effects are applied to agents when the device is activated.
    var ShouldPlayActivateEffects<public>:logic = external {}

    # Changes the color of the device`s base. A color with a `NaN`, `Inf` or `-Inf` channel is ignored.
    var BaseColor<public>:color = external {}

    # Clears movement speed effects from the provided `Agent` applied by this device.
    # This does not affect velocity or impulses.
    ClearMovementSpeed<public>(Agent:agent):void = external {}

    # Applies the provided `SpeedEffect` to the `Agent`.
    ApplyMovementSpeed<public>(Agent:agent, MovementSpeed:movement_modulator_speed):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivationEvent` | `ActivationEvent<public>:listenable(agent) = external {}` | このdeviceが`agent`によって起動されたときに通知する。このdeviceを起動した`agent`を送る。 |
| `Speed` | `var Speed<public>:?movement_modulator_speed = external {}` | deviceを踏んだときに、agentや操縦中の乗り物に適用する、速度の倍率と持続時間の効果。falseなら速度の効果は適用されない。 |
| `Impulse` | `var Impulse<public>:?movement_modulator_impulse = external {}` | deviceを踏んだagentに適用するimpulse（衝撃）の効果。値を指定しなければ、impulseは適用されない。 |
| `ResetDelay` | `var ResetDelay<public>:float = external {}` | deviceが起動してから、再び起動できるようになるまでの時間（秒）。負の値にすると、deviceはリセットされない。 |
| `ShouldAffectPlayers` | `var ShouldAffectPlayers<public>:logic = external {}` | deviceの土台を踏んだプレイヤーがdeviceを起動できるかどうかを決める。 |
| `ShouldAffectNPCs` | `var ShouldAffectNPCs<public>:logic = external {}` | deviceの土台を踏んだ、プレイヤーではないagentがdeviceを起動できるかどうかを決める。 |
| `ShouldShowBase` | `var ShouldShowBase<public>:logic = external {}` | 土台を表示するかどうかを決める。 |
| `ShouldPlayBaseVisualEffects` | `var ShouldPlayBaseVisualEffects<public>:logic = external {}` | VFXを表示するかどうかを決める。 |
| `DoesBaseCollide` | `var DoesBaseCollide<public>:logic = external {}` | deviceの土台に当たり判定があるかどうかを決める。表示されている場合にだけ当たり判定に影響する。 |
| `ShouldPlayActivateEffects` | `var ShouldPlayActivateEffects<public>:logic = external {}` | deviceが起動したときに、音と視覚のエフェクトをagentに適用するかどうかを決める。 |
| `BaseColor` | `var BaseColor<public>:color = external {}` | deviceの土台の色を変える。`NaN`、`Inf`、`-Inf`のチャンネルを持つ色は無視される。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [Activate](Activate.md) | このデバイスの移動効果を`Agent`に適用する。 |
| [Deactivate](Deactivate.md) | `Agent`から移動効果を取り除く。 |
| [DeactivateForAll](DeactivateForAll.md) | すべての`agent`から移動効果を取り除く。 |
| `ClearMovementSpeed` | 指定した`Agent`から、このdeviceが適用した移動速度の効果を消す。速度やimpulseには影響しない。 |
| `ApplyMovementSpeed` | 指定した`SpeedEffect`を`Agent`に適用する。 |
