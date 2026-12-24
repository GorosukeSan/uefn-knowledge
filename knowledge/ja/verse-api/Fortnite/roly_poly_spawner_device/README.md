# roly_poly_spawner_device

> 要約: 乗って転がれる生き物、ローリーポリーを出すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
生き物に乗って走るレースや、怯えた相手をなだめて仲間にする場面に使います。ふつうの乗り物なら[vehicle_spawner_device](../vehicle_spawner_device/README.md)、敵や動物なら[敵を出すデバイスの選び方](../creature_spawner_device/README.md)を見てください。

1台が同時に出すのは1体だけです。何匹も走らせたいときは、その数だけ置きます。

## 使い方
次の例は、ボタンを押した人をローリーポリーに乗せます。いなければ、先に出してから乗せます。逃げてしまったら5秒後に新しく出ます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

roly_poly_ride_device := class(creative_device):

    @editable
    CallButton:button_device = button_device{}

    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        set Spawner.UnlimitedEnergy = true
        set Spawner.CanBeFrightened = false
        set Spawner.AutomaticRespawn = true
        set Spawner.RespawnDelay = 5.0
        Spawner.Enable()
        loop:
            Rider := CallButton.InteractedWithEvent.Await()
            if (not Spawner.GetActiveRolyPoly[]?):
                SpawnAndWait()
            Spawner.Ride(Rider)

    SpawnAndWait()<suspends>:void =
        # 待ち始めてから出すので、合図を取りこぼさない
        race:
            Spawner.SpawnEvent.Await()
            block:
                Spawner.Spawn()
                # 出なかったときに、いつまでも待たない
                Sleep(3.0)
```

ふるまいは、設定ではなくVerseのフィールドでも変えられます。例で決めているのは次の3つです。

- `UnlimitedEnergy`: 転がり続けても疲れて去らない
- `CanBeFrightened`: 攻撃されても丸まらない
- `AutomaticRespawn`と`RespawnDelay`: 逃げた後に、自動で次を出す

`Spawn`を呼ぶのは、1体もいないときだけです。`Spawn`は今いる1体を去らせるので、毎回呼ぶと、ほかの人が乗っている最中でも消えてしまいます。出たことは`SpawnEvent`で確かめてから`Ride`を呼びます。

`Ride`は乗せようと試みる関数で、結果を返しません。実際に乗ったことは`RideEvent`で受けます。

### 今いる1体を操作する
体力やエネルギーを変えるには、`GetActiveRolyPoly`で[roly_poly](../roly_poly/README.md)を受け取ります。`<decides>`で、しかも`?roly_poly`を返すので、`[]`と`?`の両方を付けます。

```verse
# 乗っている間に、エネルギーを満タンに戻す
if (RolyPoly := Spawner.GetActiveRolyPoly[]?):
    set RolyPoly.Energy = 100.0
```

## 動きと注意点
- `Spawn`は、今いる1体を去らせてから新しく出します。無効のときに呼んでも、何も起きません。
- `Dismiss`で去らせたときも、`AutomaticRespawn`が`true`なら次が出ます。完全に終わらせるなら`Disable`を呼びます。
- 怯えて丸まったときの`FrightenEvent`と、また開いたときの`SootheEvent`は、`?agent`を渡します。

## 宣言
```verse
# Device for spawning a Roly Poly
roly_poly_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the spawner. While enabled, the spawner maintains at most one active Roly Poly.
    Enable<override>():void = external {}

    # Disable the spawner: dismiss the active Roly Poly (if 'DismissOnDisabled' is true) and prevent any further spawns.
    # Any pending respawn timers are cancelled.
    Disable<override>():void = external {}

    # Succeeds if the Spawner is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # If true, when a Roly Poly flees while the spawner is enabled, a new one will spawn after RespawnDelay.
    var AutomaticRespawn<public>:logic = external {}

    # Seconds to wait before respawning after a flee when AutomaticRespawn is true.
    var RespawnDelay<public>:float = external {}

    # If not Never, enabling the spawner immediately spawns a Roly Poly, IfNone will only spawn there is no active Roly Poly.
    var SpawnOnEnabled<public>:spawn_on_enable_behavior = external {}

    # If true, disabling the spawner immediately dismisses the active roly poly.
    var DismissOnDisabled<public>:logic = external {}

    # Determines if Roly Poly will take damage when hit.
    var Invulnerable<public>:logic = external {}

    # Determines how much damage the Roly Poly will take before fleeing.
    var MaxHealth<public>:float = external {}

    # Determines if the Roly Poly will get tired and leave after rolling around.
    var UnlimitedEnergy<public>:logic = external {}

    # Determines the amount of energy the Roly Poly will spawn with.
    var StartingEnergy<public>:float = external {}

    # Determines if the Roly Poly will curl up and hide when attacked.
    var CanBeFrightened<public>:logic = external {}

    # Determines if the Roly Poly will spawn in curled up.
    var StartFrightened<public>:logic = external {}

    # Determines if frightened Roly Poly will open up on its own.
    var SelfSootheEnabled<public>:logic = external {}

    # Determines the time in seconds that the Roly Poly will stay curled up and hide before opening up on its own.
    var SelfSootheTime<public>:float = external {}

    # Determines the time in seconds that the player needs to soothe the Roly Poly before it opens up.
    var SootheTime<public>:float = external {}

    # Determines if the Roly Poly will remove the player when it takes damage.
    var BuckPlayerWhenDamaged<public>:logic = external {}

    # Spawn a Roly Poly now. If one is active, dismiss it first, then spawn.
    # If the spawner is disabled, this call does nothing.
    Spawn<public>():void = external {}

    # Dismiss the active Roly Poly if present.
    # If 'AutomaticRespawn' is true, a respawn timer for 'RespawnDelay' seconds will be created.
    Dismiss<public>():void = external {}

    # Attempt to set 'agent' as the spawned Roly Poly's rider.
    Ride<public>(Agent:agent):void = external {}

    # Signaled when a Roly Poly is spawned or respawned by this device.
    SpawnEvent<public>:listenable(tuple()) = external {}

    # Signaled when a spawned Roly Poly flees.
    FleeEvent<public>:listenable(tuple()) = external {}

    # Signaled when an 'agent' enters a spawned Roly Poly.
    # Sends the 'agent' that entered the Roly Poly.
    RideEvent<public>:listenable(agent) = external {}

    # Signaled when an 'agent' exits a spawned Roly Poly.
    # Sends the 'agent' that exited the Roly Poly.
    DismountEvent<public>:listenable(agent) = external {}

    # Signaled when an 'agent' causes the spawned Roly Poly to curl up and hide.
    FrightenEvent<public>:listenable(?agent) = external {}

    # Signaled when an 'agent' causes the spawned Roly Poly to open up after being scared.
    SootheEvent<public>:listenable(?agent) = external {}

    GetActiveRolyPoly<public>()<transacts><decides>:?roly_poly = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AutomaticRespawn` | `logic` | 逃げた後に、`RespawnDelay`秒たつと次を出すか。 |
| `RespawnDelay` | `float` | 次を出すまでの秒数。 |
| `SpawnOnEnabled` | `spawn_on_enable_behavior` | 有効にしたときにすぐ出すか。`IfNone`は、いないときだけ出す。 |
| `DismissOnDisabled` | `logic` | 無効にしたときに、今いる1体を去らせるか。 |
| `Invulnerable` | `logic` | 攻撃を受けてもダメージを受けないようにするか。 |
| `MaxHealth` | `float` | どれだけダメージを受けると逃げ出すか。 |
| `UnlimitedEnergy` | `logic` | 転がっても疲れないようにするか。 |
| `StartingEnergy` | `float` | 出たときのエネルギー。 |
| `CanBeFrightened` | `logic` | 攻撃されると丸まって隠れるか。 |
| `StartFrightened` | `logic` | 丸まった状態で出すか。 |
| `SelfSootheEnabled` | `logic` | 丸まった後、自分で開くか。 |
| `SelfSootheTime` | `float` | 自分で開くまでの秒数。 |
| `SootheTime` | `float` | プレイヤーがなだめて開くまでの秒数。 |
| `BuckPlayerWhenDamaged` | `logic` | ダメージを受けたときに、乗っている人を降ろすか。 |
| `SpawnEvent` | `listenable(tuple())` | 出たときに届く。 |
| `FleeEvent` | `listenable(tuple())` | 逃げたときに届く。 |
| `RideEvent` | `listenable(agent)` | 乗った人を渡す。 |
| `DismountEvent` | `listenable(agent)` | 降りた人を渡す。 |
| `FrightenEvent` | `listenable(?agent)` | 怯えて丸まったときに届く。原因の人がいれば渡す。 |
| `SootheEvent` | `listenable(?agent)` | なだめられて開いたときに届く。なだめた人がいれば渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。待っていた次の1体も出なくなる。 |
| `IsEnabled` | 有効なら成功する。 |
| `Spawn` | 今いる1体を去らせて、新しく出す。 |
| `Dismiss` | 今いる1体を去らせる。 |
| `Ride` | 渡した人を乗せようとする。 |
| `GetActiveRolyPoly` | 今いる1体を`?roly_poly`で返す。 |
