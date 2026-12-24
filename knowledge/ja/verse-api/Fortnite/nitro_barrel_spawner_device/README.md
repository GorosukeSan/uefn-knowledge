# nitro_barrel_spawner_device

> 要約: 破壊されると周囲にニトロを与える環境プロップを作るデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create an environmental prop that applies Nitro to those around it when it is destroyed.
nitro_barrel_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when an `agent` launches the barrel. Sends the launching `agent`.If the launcher is a non-agent, sends `false`.
    LaunchedEvent<public>:listenable(?agent) = external {}

    # Triggers when the barrel explodes after being launched. Sends the launching `agent`.If the launcher is a non-agent, sends `false`.
    ExplodedEvent<public>:listenable(?agent) = external {}

    # Enables and shows the barrel.Enabling the device when it's disabled will spawn a new barrel.
    Enable<public>():void = external {}

    # Disables and hides the barrel.Disabling the device will remove an existing barrel and reset the respawn delay.
    Disable<public>():void = external {}

    # Succeeds if the barrel is enabled and visible.
    IsEnabled<public>()<transacts><decides>:void = external {}

    # Sets the multiplier applied to the force used when launching.This is clamped between `0.25` and `2.0`.
    SetLaunchForceMultiplier<public>(LaunchForceMultiplier:float):void = external {}

    # Returns the force multiplier to launch the barrel.
    GetLaunchForceMultiplier<public>():float = external {}

    # Allows the barrel to respawn after it explodes, waiting *RespawnDelay* seconds.
    AllowRespawn<public>():void = external {}

    # Prevents the barrel from respawning.The *RespawnDelay* countdown will not start. If the countdown has already started, the barrel will not respawn when it ends.
    DisallowRespawn<public>():void = external {}

    # Succeeds if the barrel has respawn allowed.
    IsRespawnAllowed<public>()<transacts><decides>:void = external {}

    # Sets the delay time to respawn the barrel, clamped between `0.0` and `1000.0` seconds.This will override the delay timer if set during the delay countdown.
    SetRespawnDelay<public>(RespawnDelay:float):void = external {}

    # Returns the delay between exploding and respawning (if allowed), in seconds.
    GetRespawnDelay<public>():float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `LaunchedEvent` | `LaunchedEvent<public>:listenable(?agent) = external {}` | `agent`が樽を打ち出したときに発生する。打ち出した`agent`を送る。打ち出したのがagentでない場合は`false`を送る。 |
| `ExplodedEvent` | `ExplodedEvent<public>:listenable(?agent) = external {}` | 打ち出された樽が爆発したときに発生する。打ち出した`agent`を送る。打ち出したのがagentでない場合は`false`を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | デバイスを有効にしバレルを表示する。無効だった場合は、有効にすると新しいバレルがスポーンする。 |
| `Disable` | デバイスを無効にしバレルを隠す。既存のバレルは取り除かれ、リスポーンの遅延もリセットされる。 |
| `IsEnabled` | バレルが有効で表示されていれば成功する（`<decides>`）。 |
| [SetLaunchForceMultiplier](SetLaunchForceMultiplier.md) | バレルを打ち上げる力にかける倍率を設定する。 |
| `GetLaunchForceMultiplier` | バレルを打ち上げる力の倍率を返す。 |
| `AllowRespawn` | バレルが爆発したあと、*RespawnDelay*秒待ってリスポーンすることを許可する。 |
| `DisallowRespawn` | バレルがリスポーンしないようにする。*RespawnDelay*のカウントダウンは始まらず、すでに始まっていても終了時にリスポーンしない。 |
| `IsRespawnAllowed` | バレルのリスポーンが許可されていれば成功する（`<decides>`）。 |
| [SetRespawnDelay](SetRespawnDelay.md) | バレルがリスポーンするまでの遅延を秒で設定する。遅延のカウントダウン中に設定すると、そのタイマーを上書きする。 |
| `GetRespawnDelay` | 爆発してからリスポーンする（許可されている場合）までの遅延を秒で返す。 |
