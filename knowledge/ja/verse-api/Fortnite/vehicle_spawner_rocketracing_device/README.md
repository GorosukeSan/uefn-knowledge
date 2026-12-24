# vehicle_spawner_rocketracing_device

> 要約: Rocket Racingの車を出すデバイスです。出し直しや乗り降りのイベントは[vehicle_spawner_device](../vehicle_spawner_device/README.md)と同じです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使い方
この型だけの設定が`AllowVehicleExitInput`です。`false`にすると、降りるボタンを押しても車から降りられません。レースの途中で車を捨てて走られると困るときに使います。

```verse
# スタートのとき
set RaceCar.AllowVehicleExitInput = false

# ゴールしたとき
set RaceCar.AllowVehicleExitInput = true
```

止められるのは、プレイヤーが自分で降りる操作だけです。元の値は`true`です。

## 宣言
```verse
# Specialized `vehicle_spawner_device` that allows a Rocket Racing Vehicle to be configured and spawned.
vehicle_spawner_rocketracing_device<public> := class<concrete><final>(vehicle_spawner_device):
    # Whether players can manually exit the vehicle. If `false`, the normal exit input will not remove a player from the vehicle. `true` by default.
    var AllowVehicleExitInput<public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AllowVehicleExitInput` | `var logic` | プレイヤーが自分の操作で降りられるかどうか。デフォルトは`true`。 |
