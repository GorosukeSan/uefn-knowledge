# physics_boulder_device

> 要約: 外れ落ちて `agent`・乗り物・クリーチャー・構造物にダメージを与える物理ボルダーのデバイス。`physics_object_base_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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
| `BalancedBoulderSpawnedEvent` | `BalancedBoulderSpawnedEvent<public>:listenable(tuple()) = external {}` | Signaled when the balanced boulder is spawned on the base. |
| `BalancedBoulderDestroyedEvent` | `BalancedBoulderDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the balanced boulder is destroyed. |
| `BaseDestroyedEvent` | `BaseDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the base of the boulder is destroyed. |
| `RollingBoulderDestroyedEvent` | `RollingBoulderDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the rolling boulder is destroyed. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [DestroyBase](DestroyBase.md) | Destroys the boulder's base. |
| [ReleaseRollingBoulder](ReleaseRollingBoulder.md) | Releases the boulder sitting on the base, if there is one. |
| [DestroyRollingBoulder](DestroyRollingBoulder.md) | Destroys the current rolling boulder. |

## 実機での挙動
<!-- CHK:BEGIN -->
