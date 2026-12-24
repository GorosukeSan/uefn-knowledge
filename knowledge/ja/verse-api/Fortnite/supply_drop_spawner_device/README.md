# supply_drop_spawner_device

> 要約: 気球につるした補給箱を空から落とすデバイスです。開けた人や着地、気球が割れたことを知らせ、鍵をかけることもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
試合の途中に全員で奪い合う物資を降らせたいときに使います。降りてくる間に人が集まるので、場所を知らせる目印にもなります。決まった人にすぐ渡すだけなら、[item_granter_device](../item_granter_device/README.md)で足ります。

## 使い方
2分ごとに補給箱を降らせ、着地してから10秒は開けられないようにします。開けられるのは60秒間で、その後は片付けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

timed_supply_device := class(creative_device):

    @editable
    SupplyDrop:supply_drop_spawner_device = supply_drop_spawner_device{}

    @editable
    IntervalSeconds:float = 120.0

    @editable
    LockedSeconds:float = 10.0

    @editable
    OpenSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        loop:
            Sleep(IntervalSeconds)
            SupplyDrop.Spawn()
            SupplyDrop.Lock()
            SupplyDrop.LandingEvent.Await()
            Sleep(LockedSeconds)
            SupplyDrop.Unlock()
            Sleep(OpenSeconds)
            # 残っていると、次の Spawn は何もしない
            SupplyDrop.DestroySpawnedDrops()
```

詳細パネルの「スポーン遅延」（*Spawn Delay*）は、デフォルトでは*Game Start*です。このままだとゲームの開始時に箱が1つ降ってきます。それが残っていると、例の最初の`Spawn`では何も出ず、`LandingEvent`を待ったまま止まります。例のように使うときは*Off*にしておきます。

`Spawn`は、前の箱が残っていると新しい箱を出しません。毎回新しく降らせたいので、最後に`DestroySpawnedDrops`で片付けています。`Spawn(Agent)`を使うと、その人のチームの箱になります（詳細パネルの「所有チーム」（*Owning Team*）がそのチームになる）。

着地には時間がかかります。v44.00で試したときは、出してから8秒たってもまだ空中でした。`Sleep`の秒数で合わせず、`LandingEvent`を待ちます。急いで落としたいときは、`DestroyBalloon`で気球を割れば自由落下になります。

`Lock`は`Spawn`の直後に呼んでも、着地した後まで効きます（v44.10）。着地を待ってから鍵をかけると、その一瞬の間に開けられることがあるので、先にかけています。

`Lock`で止められるのは、プレイヤーが開ける操作です。`Open(Agent)`は、鍵がかかっていても開けます。

## 動きと注意点
- 空中にある間に`Open`を呼んでも、`OpenedEvent`は届きませんでした（v44.00）。コードから開けるのは、`LandingEvent`の後にします。
- `DestroyCrateEvent`は、箱を開けたとき（v44.10）や、`DestroySpawnedDrops`で片付けたとき（v44.00）にも、中身が空の`?agent`で届きます。「誰かが壊した」だけを拾うなら、`?agent`に中身があるかを見ます。
- 例のように`LandingEvent.Await()`を`Spawn`の直後に書けるのは、呼んだその場では着地しないからです。箱を片付けて着地しなくなる場面では、待ち続けないよう`race`で時間切れを付けます。

## 宣言
```verse
# Used to spawn and configure an aerial supply drop that can provide players with customized weapons/supplies.
supply_drop_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the balloon on the supply crate is popped.
    # Sends the `?agent` that popped the balloon. If no `agent` popped the balloon returns `false`.
    BalloonPoppedEvent<public>:listenable(?agent) = external {}

    # Signaled when the supply crate is opened.
    # Sends the `agent` that opened the crate.
    OpenedEvent<public>:listenable(agent) = external {}

    # Signaled when the supply crate lands for the first time.
    LandingEvent<public>:listenable(tuple()) = external {}

    # Signaled when the supply crate is destroyed.
    # Sends the destroying `agent`. If no `agent` destroyed the crate then `false` is returned.
    DestroyCrateEvent<public>:listenable(?agent) = external {}

    # Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
    Spawn<public>(Agent:agent):void = external {}

    # Spawns a supply drop provided one hasn't already spawned.
    Spawn<public>():void = external {}

    # Destroys the balloon and causes the supply crate to freefall.
    DestroyBalloon<public>():void = external {}

    # Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action.
    Open<public>(Agent:agent):void = external {}

    # Locks the supply crate so `agent`s cannot open it.
    Lock<public>():void = external {}

    # Unlocks the supply crate so `agent`s can open it.
    Unlock<public>():void = external {}

    # Destroys supply drops spawned by this device.
    DestroySpawnedDrops<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BalloonPoppedEvent` | `listenable(?agent)` | 気球が割れたときに届く。割った人を渡し、いなければ空。 |
| `OpenedEvent` | `listenable(agent)` | 箱が開いたときに届く。開けた人を渡す。 |
| `LandingEvent` | `listenable(tuple())` | 箱が初めて着地したときに届く。 |
| `DestroyCrateEvent` | `listenable(?agent)` | 箱が壊れたときに届く。壊した人を渡し、いなければ空。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Spawn` | 補給箱を降らせる。前の箱があれば何もしない。`Agent`を渡すと、その人のチームの箱になる。 |
| `DestroyBalloon` | 気球を割って、箱を自由落下させる。 |
| `Open` | 鍵に関係なく箱を開ける。渡した人が開けたことになる。 |
| `Lock` | プレイヤーが箱を開けられないようにする。 |
| `Unlock` | プレイヤーが箱を開けられるようにする。 |
| `DestroySpawnedDrops` | このデバイスが出した箱をすべて壊す。 |
