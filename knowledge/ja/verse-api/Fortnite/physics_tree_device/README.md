# physics_tree_device

> 要約: 切り倒せて、プレイヤー・乗り物・クリーチャー・構造物にダメージを与える物理ツリーのデバイス。`physics_object_base_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Physics tree that can be chopped down, and damage players, vehicles, creatures, and structures.
physics_tree_device<public> := class<concrete><final>(physics_object_base_device):
    # Signaled when a tree is spawned.
    TreeSpawnedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the log created by a tree is destroyed.
    LogDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the stump created by a tree is destroyed.
    StumpDestroyedEvent<public>:listenable(tuple()) = external {}

    # Signaled when a tree has taken enough damage to be knocked down.
    TreeKnockedDownEvent<public>:listenable(tuple()) = external {}

    # Releases the log from the tree, if there is one.
    ReleaseLog<public>():void = external {}

    # Destroys the current log.
    DestroyLog<public>():void = external {}

    # Destroys the current stump.
    DestroyStump<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TreeSpawnedEvent` | `TreeSpawnedEvent<public>:listenable(tuple()) = external {}` | Signaled when a tree is spawned. |
| `LogDestroyedEvent` | `LogDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the log created by a tree is destroyed. |
| `StumpDestroyedEvent` | `StumpDestroyedEvent<public>:listenable(tuple()) = external {}` | Signaled when the stump created by a tree is destroyed. |
| `TreeKnockedDownEvent` | `TreeKnockedDownEvent<public>:listenable(tuple()) = external {}` | Signaled when a tree has taken enough damage to be knocked down. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ReleaseLog](ReleaseLog.md) | Releases the log from the tree, if there is one. |
| [DestroyLog](DestroyLog.md) | Destroys the current log. |
| [DestroyStump](DestroyStump.md) | Destroys the current stump. |

## 実機での挙動
<!-- CHK:BEGIN -->
