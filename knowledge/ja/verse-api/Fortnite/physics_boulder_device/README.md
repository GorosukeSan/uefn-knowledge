# physics_boulder_device

> 要約: 外れ落ちて `agent`・乗り物・クリーチャー・構造物にダメージを与える物理ボルダーのデバイス。`physics_object_base_device` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Physics boulder that can be dislodged and damage `agent`s, vehicles, creatures, and structures.
physics_boulder_device<public> := class<concrete><final>(physics_object_base_device):
    # Signaled when the balanced boulder is spawned on the base.
    BalancedBoulderSpawnedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the balanced boulder is destroyed.
    BalancedBoulderDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the base of the boulder is destroyed.
    BaseDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the rolling boulder is destroyed.
    RollingBoulderDestroyedEvent<public>:listenable(tuple()) = external {}

    # Destroys the boulder's base.
    DestroyBase<public>():void = external {}

    # Releases the boulder sitting on the base, if there is one.
    ReleaseRollingBoulder<public>():void = external {}

    # Destroys the current rolling boulder.
    DestroyRollingBoulder<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BalancedBoulderSpawnedEvent` | `BalancedBoulderSpawnedEvent<public>:listenable(tuple()) = external {}` | バランスを保った岩が土台の上に出現したときに通知する。 |
| `BalancedBoulderDestroyedEvent` | `BalancedBoulderDestroyedEvent<public>:listenable(tuple()) = external {}` | バランスを保った岩が破壊されたときに通知する。 |
| `BaseDestroyedEvent` | `BaseDestroyedEvent<public>:listenable(tuple()) = external {}` | 岩の土台が破壊されたときに通知する。 |
| `RollingBoulderDestroyedEvent` | `RollingBoulderDestroyedEvent<public>:listenable(tuple()) = external {}` | 転がる岩が破壊されたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `DestroyBase` | ボルダーの土台を破壊する。 |
| `ReleaseRollingBoulder` | 土台の上にボルダーがあれば転がし始める。 |
| `DestroyRollingBoulder` | 現在転がっているボルダーを破壊する。 |
