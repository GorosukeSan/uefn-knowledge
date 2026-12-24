# physics_boulder_device

> 要約: 台座に載った岩を、転がしてぶつける仕掛けです。人・乗り物・クリーチャー・建物にダメージを与えます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
坂道の上に置いて、追いかけてくる岩や、敵の拠点をつぶす攻城の仕掛けに使います。切り倒して道をふさぐ物なら[physics_tree_device](../physics_tree_device/README.md)です。

## 使い方
岩には、台座に載っている間（balanced）と、転がり出した後（rolling）の2つの段階があり、関数もイベントも別々です。次の例は、トリガーで岩を落とし、壊れるか20秒たったら、次の岩を用意します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boulder_trap_device := class(creative_device):

    @editable
    TrapTrigger:trigger_device = trigger_device{}

    @editable
    Boulder:physics_boulder_device = physics_boulder_device{}

    # これだけ待っても壊れなければ片付ける
    @editable
    MaxRollSeconds:float = 20.0

    @editable
    ReloadSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            TrapTrigger.TriggeredEvent.Await()
            Boulder.ReleaseRollingBoulder()
            race:
                Boulder.RollingBoulderDestroyedEvent.Await()
                Sleep(MaxRollSeconds)
            # 壊れずに止まった岩を消す
            Boulder.DestroyRollingBoulder()
            Sleep(ReloadSeconds)
            # 台座に次の岩を載せる
            Boulder.SpawnObject()
```

壊れるのを待つだけだと、岩が壊れずに止まったときや、台座の岩が先に壊されていて転がらなかったときに、次の岩がいつまでも出ません。`race`で待つ時間に上限を付け、残った岩は`DestroyRollingBoulder`で消しています。

`SpawnObject`は親の[prop_spawner_base_device](../prop_spawner_base_device/README.md)の関数です。

台座は`DestroyBase`で壊せます。壊れたことは`BaseDestroyedEvent`で分かります。岩も転がしたいときは、台座を壊す前に`ReleaseRollingBoulder`を呼びます。

## 動きと注意点
- `ReleaseRollingBoulder`は、台座に岩が載っているときだけ働きます。
- デフォルトでは、15分たつと自動でも元に戻ります（「バランス岩がタイマーでリスポーン」）。台座がなくなっていると戻りません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BalancedBoulderSpawnedEvent` | `listenable(tuple())` | 台座の上に岩が出たときに届く。 |
| `BalancedBoulderDestroyedEvent` | `listenable(tuple())` | 台座に載っている岩が壊れたときに届く。 |
| `BaseDestroyedEvent` | `listenable(tuple())` | 台座が壊れたときに届く。 |
| `RollingBoulderDestroyedEvent` | `listenable(tuple())` | 転がっている岩が壊れたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `DestroyBase` | 台座を壊す。 |
| `ReleaseRollingBoulder` | 台座に岩があれば、転がし始める。 |
| `DestroyRollingBoulder` | 転がっている岩を壊す。 |
