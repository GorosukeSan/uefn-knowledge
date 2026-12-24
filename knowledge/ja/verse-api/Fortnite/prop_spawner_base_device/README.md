# prop_spawner_base_device

> 要約: プロップオブジェクトをスポーンするデバイスの基底クラス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Base class for devices that spawn a prop object.
prop_spawner_base_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns the prop associated with this device.
    SpawnObject<public>():void = external {}

    # Destroys all props spawned from this device.
    DestroyAllSpawnedObjects<public>():void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `SpawnObject` | このデバイスに関連付けられたプロップをスポーンする。 |
| `DestroyAllSpawnedObjects` | このデバイスからスポーンしたすべてのプロップを破棄する。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
