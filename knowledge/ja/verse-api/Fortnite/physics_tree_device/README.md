# physics_tree_device

> 要約: 切り倒せて、プレイヤー・乗り物・クリーチャー・構造物にダメージを与える物理ツリーのデバイス。`physics_object_base_device` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| `TreeSpawnedEvent` | `TreeSpawnedEvent<public>:listenable(tuple()) = external {}` | 木が出現したときに通知する。 |
| `LogDestroyedEvent` | `LogDestroyedEvent<public>:listenable(tuple()) = external {}` | 木からできた丸太が破壊されたときに通知する。 |
| `StumpDestroyedEvent` | `StumpDestroyedEvent<public>:listenable(tuple()) = external {}` | 木からできた切り株が破壊されたときに通知する。 |
| `TreeKnockedDownEvent` | `TreeKnockedDownEvent<public>:listenable(tuple()) = external {}` | 木が倒れるのに十分なダメージを受けたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `ReleaseLog` | 木から丸太を切り離す（丸太がある場合）。 |
| `DestroyLog` | 現在の丸太を破壊する。 |
| `DestroyStump` | 現在の切り株を破壊する。 |
