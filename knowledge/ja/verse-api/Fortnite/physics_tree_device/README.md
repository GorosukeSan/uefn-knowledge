# physics_tree_device

> 要約: 切り倒せる木です。倒れた丸太が、人・乗り物・クリーチャー・建物にダメージを与えます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
倒して橋や障害物にする木、敵の上に落とす罠に使います。坂を転がる岩なら[physics_boulder_device](../physics_boulder_device/README.md)です。

## 使い方
木は、倒れると「丸太」と「切り株」に分かれ、それぞれ別に壊れます。次の例は、切り倒されてから30秒後に残りを片付け、木を元に戻します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

regrowing_tree_device := class(creative_device):

    @editable
    Tree:physics_tree_device = physics_tree_device{}

    @editable
    RegrowSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        loop:
            Tree.TreeKnockedDownEvent.Await()
            Sleep(RegrowSeconds)
            Tree.DestroyLog()
            Tree.DestroyStump()
            Tree.SpawnObject()
```

丸太を消しても、切り株は一緒に消えません。両方を片付けてから`SpawnObject`を呼びます。

プレイヤーに切らせず、合図で倒すこともできます。`ReleaseLog`を呼ぶと、立っている木から丸太を切り離します。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TreeSpawnedEvent` | `listenable(tuple())` | 木が出たときに届く。 |
| `LogDestroyedEvent` | `listenable(tuple())` | 丸太が壊れたときに届く。 |
| `StumpDestroyedEvent` | `listenable(tuple())` | 切り株が壊れたときに届く。 |
| `TreeKnockedDownEvent` | `listenable(tuple())` | ダメージがたまって木が倒れたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `ReleaseLog` | 木から丸太を切り離す。 |
| `DestroyLog` | 今ある丸太を壊す。 |
| `DestroyStump` | 今ある切り株を壊す。 |
