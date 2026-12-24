# nitro_hoop_device

> 要約: プレイヤーや乗り物を加速させ、ニトロを与える炎のフープを作るデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Use to create a flaming hoop that accelerates and applies nitro to players and vehicles.
nitro_hoop_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when a player triggers the device.
    # Sends the triggering `agent`.
    PlayerTriggeredEvent<public>:listenable(agent) = external {}

    # Triggers when a vehicle triggers the device.
    # Sends the driver as the triggering `agent`. If the vehicle has no driver then `false` is returned.
    VehicleTriggeredEvent<public>:listenable(?agent) = external {}

    # Triggers when the device enters the cooldown state, becoming disabled.
    # This is not triggered by manually calling `Disable`.
    CooldownStartEvent<public>:listenable(tuple()) = external {}

    # Triggers when the device becomes enabled after being disabled, potentially through the cooldown state.
    EnabledEvent<public>:listenable(tuple()) = external {}

    # Enable the device. If the device is currently in the cooldown state, this also ends the cooldown state.
    Enable<public>():void = external {}

    # Disable the device. This causes the device to enter the cooldown state until the device is re-enabled by `Enable`, `DisallowCooldown`, or `Enable on Phase`.
    Disable<public>():void = external {}

    # Allow the device to enter the cooldown state after a player or vehicle triggers it.
    AllowCooldown<public>():void = external {}

    # Prevent the device from entering the cooldown state after use. Until `AllowCooldown` is called, triggering the device will not begin cooldown.
    # If the device is currently in the cooldown state, this ends the cooldown state and re-enables the device.
    DisallowCooldown<public>():void = external {}

    # Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seconds` seconds.
    # `Seconds` is clamped to a minimum of `1.0`.
    StartCooldown<public>(Seconds:float):void = external {}

    # Succeeds if the device is currently enabled.
    # The device is not enabled if it is in the cooldown state, or has otherwise been manually disabled.
    IsEnabled<public>()<transacts><decides>:void = external {}

    # Return the default duration of the cooldown state in seconds.
    GetDefaultCooldownDuration<public>():float = external {}

    # Set the default duration of the cooldown state to `Seconds`.
    #  * `Seconds` is clamped between `1.0` and `60.0`.
    SetDefaultCooldownDuration<public>(Seconds:float):void = external {}

    # Return the duration of the cooldown delay in seconds. This is the delay between triggering a cooldown and entering the cooldown phase.
    GetCooldownDelay<public>():float = external {}

    # Set the duration of the cooldown delay to `Seconds`. This is the delay between triggering a cooldown and entering the cooldown phase.
    #  * The cooldown delay does not apply to cooldowns triggered by *StartCooldown* or *Disable*.
    #  * `Seconds` is clamped between `0.0` and `5.0`.
    SetCooldownDelay<public>(Seconds:float):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PlayerTriggeredEvent` | `PlayerTriggeredEvent<public>:listenable(agent) = external {}` | プレイヤーがdeviceを作動させたときに発生する。作動させた`agent`を送る。 |
| `VehicleTriggeredEvent` | `VehicleTriggeredEvent<public>:listenable(?agent) = external {}` | 乗り物がdeviceを作動させたときに発生する。作動させた`agent`として運転手を送る。乗り物に運転手がいない場合は`false`が返る。 |
| `CooldownStartEvent` | `CooldownStartEvent<public>:listenable(tuple()) = external {}` | deviceがクールダウン状態に入り、無効になったときに発生する。`Disable`を手動で呼んだ場合は発生しない。 |
| `EnabledEvent` | `EnabledEvent<public>:listenable(tuple()) = external {}` | 無効だったdeviceが有効になったときに発生する。クールダウン状態を経る場合もある。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | デバイスを有効にする。クールダウン状態の場合は、それも終了させる。 |
| `Disable` | デバイスを無効にする。`Enable`、`DisallowCooldown`、`Enable on Phase`のいずれかで再び有効になるまで、クールダウン状態になる。 |
| `AllowCooldown` | プレイヤーまたは乗り物が作動させた後、デバイスがクールダウン状態に入ることを許可する。 |
| `DisallowCooldown` | 使用後にデバイスがクールダウン状態に入らないようにする。`AllowCooldown`を呼ぶまで、作動させてもクールダウンは始まらない。すでにクールダウン中なら、それを終わらせてデバイスを再び有効にする。 |
| [StartCooldown](StartCooldown.md) | `Seconds`秒間クールダウン状態に入る。すでにクールダウン中なら、`Seconds`秒後に再び有効にする。 |
| `IsEnabled` | デバイスが現在有効なら成功する（`<decides>`）。クールダウン中や手動で無効にされている場合は有効ではない。 |
| `GetDefaultCooldownDuration` | クールダウン状態の既定の長さを秒で返す。 |
| [SetDefaultCooldownDuration](SetDefaultCooldownDuration.md) | クールダウン状態の既定の長さを`Seconds`秒に設定する。 |
| `GetCooldownDelay` | クールダウンの遅延時間を秒で返す。クールダウンの発動からクールダウンフェーズに入るまでの遅延。 |
| [SetCooldownDelay](SetCooldownDelay.md) | クールダウンの遅延時間を`Seconds`秒に設定する。クールダウンの発動からクールダウンフェーズに入るまでの遅延。 |
