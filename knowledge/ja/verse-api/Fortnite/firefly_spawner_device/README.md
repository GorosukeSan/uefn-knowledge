# firefly_spawner_device

> 要約: 捕まえられるホタルを出すデバイスです。捕まえた人をVerseで受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
森で集める収集物や、夜だけ現れるごほうびに使います。コインのような普通のアイテムを集めさせるなら[item_spawner_device](../item_spawner_device/README.md)が合います。

## 使い方
次の例は、各地に置いたホタルを合計5回捕まえた人に、ランタンを渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

firefly_collection_device := class(creative_device):

    @editable
    FireflySpawners:[]firefly_spawner_device = array{}

    @editable
    LanternGranter:item_granter_device = item_granter_device{}

    @editable
    GoalCount:int = 5

    var CollectedCounts:[agent]int = map{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = for (Spawner : FireflySpawners):
            Spawner.OnFirefliesCollected.Subscribe(OnCollected)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnCollected(Agent:agent):void =
        Count := (CollectedCounts[Agent] or 0) + 1
        if (set CollectedCounts[Agent] = Count) {}
        if (Count = GoalCount):
            LanternGranter.GrantItem(Agent)
```

どの場所で捕まえても同じ数え方なので、すべてのデバイスを同じ関数で受けています。

### 夜に合わせて出し直す
`Respawn`を呼ぶと、今いるホタルを消してから新しく出します。出る回数に上限（「合計スポーン上限」（*Total Spawn Limit*））を付けている場合は、`ResetRespawnCount`で数え直すと、また出るようになります。

## 宣言
```verse
# Used to spawn fireflies that can be collected by `agent`s.
firefly_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a firefly is collected.
    # Sends the `agent` collected the firefly.
    OnFirefliesCollected<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn.
    (/Fortnite.com/Devices/firefly_spawner_device:)Respawn<public>():void = external {}

    # Resets respawn count.
    ResetRespawnCount<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `OnFirefliesCollected` | `listenable(agent)` | ホタルを捕まえた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Respawn` | 今いるホタルを消してから、新しく出す。 |
| `ResetRespawnCount` | 出した回数を数え直す。 |
