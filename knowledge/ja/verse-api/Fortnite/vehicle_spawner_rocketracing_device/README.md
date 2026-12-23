# vehicle_spawner_rocketracing_device

> 要約: `vehicle_spawner_device` を継承し、ロケットレーシング用車両を設定してスポーンさせるデバイス。車両から降りる入力を許可するかを決める `AllowVehicleExitInput` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Specialized `vehicle_spawner_device` that allows a Rocket Racing Vehicle to be configured and spawned.
vehicle_spawner_rocketracing_device<public> := class<concrete><final>(vehicle_spawner_device):
    # Whether players can manually exit the vehicle. If `false`, the normal exit input will not remove a player from the vehicle. `true` by default.
    var AllowVehicleExitInput<public>:logic = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AllowVehicleExitInput` | `var AllowVehicleExitInput<public>:logic = external {}` | Whether players can manually exit the vehicle. If `false`, the normal exit input will not remove a player from the vehicle. `true` by default. |

## 実機での挙動
<!-- CHK:BEGIN -->
