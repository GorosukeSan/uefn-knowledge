# collectible_object_device

> 要約: コインや宝石のような、触れると取れる物を島に置き、取った人を知らせるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
集めた数で進むゲームに使います。点や扉のように「取ったら何が起きるか」は、エディタでつなぐかVerseで書きます。武器や弾のように持ち物へ入れたい物は[item_spawner_device](../item_spawner_device/README.md)です。

見た目や動きから自分で作りたいときは、Scene Graphで作る[コインのサンプル](../../../uefn/06_Samples/CoinPickup.md)があります。

## 使い方
`CollectedEvent`で取った人が届きます。次の例は、コインを取るたびに点を入れ、時間が来たら全部を出し直します。点はコードで入れるので、デバイス側の「スコア」（*Score*、デフォルトは1）は0にしておきます。残しておくと、二重に点が入ります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

coin_field_device := class(creative_device):

    @editable
    Coins:[]collectible_object_device = array{}

    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    @editable
    RespawnSeconds:float = 30.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = for (Coin : Coins):
            Coin.CollectedEvent.Subscribe(OnCollected)
        loop:
            Sleep(RespawnSeconds)
            for (Coin : Coins):
                Coin.RespawnForAll()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnCollected(Agent:agent):void =
        ScoreManager.Activate(Agent)
```

どのコインから届いても同じ処理なので、1つの関数を全部のコインでサブスクライブしています。コインごとに点を変えたい場合は、届くのが取った人だけなので、点を持たせたクラスをコインの数だけ作ってその関数をサブスクライブします。

`RespawnForAll`は全員分、`Respawn(Agent)`はその人の分だけを出し直します。人ごとに集めるコースで1人だけやり直させるときは、後者を使います。人ごとに集めるか、誰かが取ったら全員から消えるかは、エディタの「収集すると消費する」（*Consume If Collected By*）で決まり、デフォルトは人ごとの「自分自身」です。

`Hide`と`Show`は見え方を切り替える関数です。取り終わった物をもう一度取れるようにするのは、`Show`ではなく`Respawn`や`RespawnForAll`です。

## 宣言
```verse
# Used to place a collectible item into the world.
collectible_object_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the collectible item is collected.
    # Sends the `agent` that collected the item.
    CollectedEvent<public>:listenable(agent) = external {}

    # Makes the collectible visible.
    Show<public>():void = external {}

    # Makes the collectible invisible.
    Hide<public>():void = external {}

    # Immediately respawns the object for the instigating agent.
    # This will be affected by the option *Consume If Collected By*.
    (/Fortnite.com/Devices/collectible_object_device:)Respawn<public>(Agent:agent):void = external {}

    # Immediately respawns the object for all agents.
    RespawnForAll<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CollectedEvent` | `listenable(agent)` | 取られたときに届く。取った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Show` | 見えるようにする。 |
| `Hide` | 見えないようにする。 |
| `Respawn` | 1人のために、すぐに出し直す。 |
| `RespawnForAll` | 全員のために、すぐに出し直す。 |

## 関連
- [触れるとコインが増えて、少し後に復活する](../../../uefn/06_Samples/CoinPickup.md)
- [全部集める課題（learn.gorosuke.net）](https://learn.gorosuke.net/gorosuke-juku/array/collect-all/)
