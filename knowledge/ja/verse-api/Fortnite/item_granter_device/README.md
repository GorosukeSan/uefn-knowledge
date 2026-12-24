# item_granter_device

> 要約: 登録しておいたアイテムを、Verseから選んだプレイヤーに渡すデバイスです。渡す物を1台に複数入れておいて、番号で選ぶこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
お店の商品、ゴールの報酬、開始時の装備のように、「この人に、この品を」と相手が決まっている渡し方に使います。落ちている物を拾わせたい場合は[item_spawner_device](../item_spawner_device/README.md)です。

渡す品はVerseのコードではなく、デバイスの詳細パネルに登録します。品を替えるときもコードはそのままです。

## 使い方
一番簡単な形は、1台に1品を登録して`GrantItem(Agent)`を呼ぶだけです。複数の品から選ぶなら、番号を渡す`GrantItemIndex`を使います。

次の例は、ゴールした順に違う報酬を渡します。デバイスには、1位・2位・3位の順に品を登録しておきます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

finish_reward_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    # 1 位・2 位・3 位の順に品を登録しておく
    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    RewardCount:int = 3

    var Finishers:[]agent = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{GoalTrigger.TriggeredEvent.Subscribe(OnGoalReached)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnGoalReached(MaybeAgent:?agent):void =
        if:
            Agent := MaybeAgent?
            Finishers.Length < RewardCount
            not Finishers.Find[Agent]
        then:
            RewardIndex := Finishers.Length
            set Finishers += array{Agent}
            Granter.GrantItemIndex(Agent, RewardIndex)
```

番号は0から始まるので、「すでにゴールした人数」がそのまま報酬の番号になります。先に人数を調べているのは、登録した数を超える番号を渡さないためです。範囲を外れた番号で何が渡るかは、*Cycle Behavior*の設定で決まります。

渡す行を条件の中ではなく`then`に書いているのは、`GrantItem`や`GrantItemIndex`が失敗コンテキストの中では呼べないからです。「代金を引けたら渡す」のような処理も同じで、引けたかを`if`で判定し、その後で渡します（[コインを払ってアイテムを買う](../../../uefn/06_Samples/ItemShop.md)）。

### 個数を変える
`SetItemGrantCountAtIndex(番号, 個数)`で変えられます。変えた個数はデバイスに残り、次の人にも同じ数が渡ります。人によって個数を変える場合は、渡す直前に毎回設定してください。個数は1以上にします。

### 渡す品を切り替えていく
`CycleToNextItem(Agent)`などは、「次に渡す品」の番号を動かします。*Grant on Cycle*がオンなら、切り替えと同時に渡します。どの番号を渡すかをコードで決められるなら、`GrantItemIndex`の方が、今の番号を気にせずに済みます。

## 動きと注意点
- 品を1つも登録していないデバイスで`GrantItem`・`GrantItemIndex`・`GrantItemToAll`を呼ぶと、持ち物は変わらず、`ItemGrantedEvent`も届きませんでした（v44.00）。エラーも出ないので、渡らないときはまず登録を見てください。
- `GrantItemToAll`と、`Agent`を渡さない`GrantItemIndex`は、*Receiving Players*が*All*か*Team Index*のときだけ動きます。
- 渡った個数まで知りたい場合は、`GrantItemWithCountEvent`を使います。人と個数が組で届きます。
- `SetNextItem`に無い番号を渡しても、何も起きません。

## 宣言
```verse
# Used to grant items to `agent`s. Items can either be dropped at the `agent`'s location or added directly to their inventory.
item_granter_device<public> := class<concrete><final>(creative_device_base):
    # Gets or sets the default number of items that will be awarded for all items in the Item Granter that have not been overwritten.
    # `Count` must be greater than 0.
    var DefaultItemCount<public>:int = external {}

    # Signaled when an item is granted to an `agent`.
    # Sends the `agent` that was granted the item.
    ItemGrantedEvent<public>:listenable(agent) = external {}

    # Signaled when an item is granted to an `agent`.
    # Sends the `agent` that was granted the item, as well as the number of items granted.
    GrantItemWithCountEvent<public>:listenable(tuple(agent, int)) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Clears saved data for `Agent`, preventing them from receiving items while offline. This only works when *Grant While Offline* is set to *Yes*.
    ClearSaveData<public>(Agent:agent):void = external {}

    # Cycles to the next item. If *Grant on Cycle* is set `Agent` will be granted the item.
    CycleToNextItem<public>(Agent:agent):void = external {}

    # Cycles to the previous item. If *Grant on Cycle* is set `Agent` will be granted the item.
    CycleToPreviousItem<public>(Agent:agent):void = external {}

    # Cycles to a random item. If *Grant on Cycle* is set `Agent` will be granted the item.
    CycleToRandomItem<public>(Agent:agent):void = external {}

    # Grants an item to `Agent`.
    GrantItem<public>(Agent:agent):void = external {}

    # Grants an item without requiring an agent reference.
    #  This only works when *Receiving Players* is set to *All* or *Team Index*.
    GrantItemToAll<public>():void = external {}

    @available {MinUploadedAtFNVersion := 3100}
    # Grants an item at a specific `ItemIndex` to an `Agent`.
    #  `Index` should be between `0` and the available item count - 1.
    #  If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
    GrantItemIndex<public>(Agent:agent, ItemIndex:int):void = external {}

    @available {MinUploadedAtFNVersion := 3100}
    # Grants an item at a specific `ItemIndex` to all players.
    #  Only functions when *Receiving Players* is set to *All* or *Team Index*.
    #  `Index` should be between `0` and the available item count - 1.
    #  If Value is out of bounds, which item is granted is determined by *Cycle Behavior*.
    GrantItemIndex<public>(ItemIndex:int):void = external {}

    # Returns the current Item Index that this device will grant when activated.
    GetItemIndex<public>()<transacts>:int = external {}

    # Returns the number of items this Item Granter will award for the item at the specified `Index`.
    # This will return 0 if `Index` is invalid.
    # If *Cycle Behavior* is *Stop*, `Index` is clamped to the number of items in the Item Granter.
    #  If *Cycle Behavior* is *Wrap*, `Index` is modulo'd to the number of items in the Item Granter.
    GetItemGrantCountAtIndex<public>(Index:int)<transacts>:int = external {}

    # Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`.
    # `Count` must be greater than 0.
    # If *Cycle Behavior* is *Stop*, `ItemIndex` is clamped to the number of items in the Item Granter.
    #  If *Cycle Behavior* is *Wrap*, `ItemIndex` is modulo'd to the number of items in the Item Granter.
    SetItemGrantCountAtIndex<public>(ItemIndex:int, Count:int):void = external {}

    # Restocks this device back to its starting inventory count.
    RestockItems<public>():void = external {}

    # Sets the next item to be granted.
    #  * `Index` should be between `0` and the available item count - 1.
    #  * Calling `SetNextItem` with an invalid index will do nothing.
    SetNextItem<public>(Index:int):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DefaultItemCount` | `int` | 個別に決めていない品を渡すときの個数。1以上にする。 |
| `ItemGrantedEvent` | `listenable(agent)` | 品を渡したときに届く。受け取った人を渡す。 |
| `GrantItemWithCountEvent` | `listenable(tuple(agent, int))` | 品を渡したときに届く。受け取った人と個数を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 渡せるようにする。 |
| `Disable` | 渡せないようにする。 |
| `ClearSaveData` | `Agent`の保存データを消し、オフラインの間に受け取らないようにする。*Grant While Offline*が*Yes*のときだけ働く。 |
| `CycleToNextItem` | 次の品へ切り替える。 |
| `CycleToPreviousItem` | 前の品へ切り替える。 |
| `CycleToRandomItem` | ランダムな品へ切り替える。 |
| `GrantItem` | 今の番号の品を`Agent`に渡す。 |
| `GrantItemToAll` | 対象のプレイヤー全員に渡す。 |
| `GrantItemIndex` | 番号で選んだ品を渡す。 |
| `GetItemIndex` | 次に渡す品の番号を返す。 |
| `GetItemGrantCountAtIndex` | 指定した番号の品を渡す個数を返す。 |
| `SetItemGrantCountAtIndex` | 指定した番号の品を渡す個数を設定する。 |
| `RestockItems` | 在庫を最初の数に戻す。 |
| `SetNextItem` | 次に渡す品の番号を設定する。 |

## 関連
- [重みを付けてアイテムを抽選する](../../../uefn/06_Samples/WeightedLoot.md)
- [アイテム付与・インベントリ・クラス設定](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
- [渡すアイテムを選ぶ（learn.gorosuke.net）](https://learn.gorosuke.net/device/reward/item-granter/)
